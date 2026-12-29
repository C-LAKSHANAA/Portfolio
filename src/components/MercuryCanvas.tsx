import React, { useEffect, useRef } from 'react';

interface MercuryCanvasProps {
  reducedMotion: boolean;
  isVisible: boolean;
}

const VS_SOURCE = `
  attribute vec2 a_position;
  void main() {
    gl_Position = vec4(a_position, 0.0, 1.0);
  }
`;

function createFragmentShader(steps: number): string {
  return `
  precision highp float;
  uniform vec2 u_resolution;
  uniform float u_time;
  uniform vec2 u_mouse;

  mat2 rot(float a) {
    float s = sin(a), c = cos(a);
    return mat2(c, -s, s, c);
  }

  float smin(float a, float b, float k) {
    float h = clamp(0.5 + 0.5 * (b - a) / k, 0.0, 1.0);
    return mix(b, a, h) - k * h * (1.0 - h);
  }

  float sdTorus(vec3 p, vec2 t) {
    vec2 q = vec2(length(p.xz) - t.x, p.y);
    return length(q) - t.y;
  }

  float map(vec3 p) {
    float t = u_time * 0.34;
    vec2 m = (u_mouse - 0.5) * vec2(0.85, -0.75);

    vec3 q = p;
    q.xy *= rot(0.32 + sin(t * 0.45) * 0.14 + m.x * 0.28);
    q.yz *= rot(0.92 + cos(t * 0.38) * 0.18 + m.y * 0.28);

    float twist = sin(q.y * 2.6 + t) * 0.13;
    float dRing = sdTorus(q + vec3(twist, 0.0, 0.0), vec2(0.62, 0.19 + 0.024 * sin(q.x * 4.0 + t)));

    vec3 qCore = p - vec3(m.x * 0.16, m.y * 0.16, 0.0);
    float dCore = length(qCore) - (0.38 + 0.028 * sin(p.y * 5.0 - t * 1.8));

    vec3 qDrop1 = p - vec3(cos(t * 0.9) * 0.78 + m.x * 0.22, sin(t * 0.8) * 0.44 + m.y * 0.18, sin(t * 0.6) * 0.22);
    float dDrop1 = length(qDrop1) - 0.135;

    vec3 qDrop2 = p - vec3(sin(t * 0.7 + 2.4) * 0.70 - m.x * 0.18, cos(t * 1.0 + 1.0) * 0.50, cos(t * 0.5) * 0.25);
    float dDrop2 = length(qDrop2) - 0.105;

    float d = smin(dRing, dCore, 0.34);
    d = smin(d, dDrop1, 0.26);
    d = smin(d, dDrop2, 0.24);
    return d;
  }

  vec3 calcNormal(vec3 p) {
    vec2 e = vec2(0.002, 0.0);
    return normalize(vec3(
      map(p + e.xyy) - map(p - e.xyy),
      map(p + e.yxy) - map(p - e.yxy),
      map(p + e.yyx) - map(p - e.yyx)
    ));
  }

  void main() {
    vec2 uv = (gl_FragCoord.xy - 0.5 * u_resolution.xy) / min(u_resolution.x, u_resolution.y);
    vec3 ro = vec3(0.0, 0.0, 2.5);
    vec3 rd = normalize(vec3(uv, -1.6));

    float t = 0.0;
    bool hit = false;
    for (int i = 0; i < ${steps}; i++) {
      vec3 p = ro + rd * t;
      float d = map(p);
      if (d < 0.0018) { hit = true; break; }
      if (t > 4.6) break;
      t += d * 0.88;
    }

    if (!hit) {
      gl_FragColor = vec4(0.0, 0.0, 0.0, 0.0);
      return;
    }

    vec3 p = ro + rd * t;
    vec3 n = calcNormal(p);
    vec3 v = -rd;
    vec3 r = reflect(-v, n);

    float horizon = smoothstep(-0.18, 0.42, r.y);
    float studioStrip = smoothstep(0.65, 0.92, abs(r.x));
    vec3 env = mix(vec3(0.05, 0.05, 0.07), vec3(0.93, 0.92, 0.90), horizon);
    env = mix(env, vec3(0.14, 0.15, 0.19), studioStrip * 0.55);

    vec3 keyDir = normalize(vec3(0.6 + (u_mouse.x - 0.5) * 1.1, 0.85, 0.82));
    float spec1 = pow(max(dot(r, keyDir), 0.0), 56.0);
    float spec2 = pow(max(dot(r, normalize(vec3(-0.75, 0.25, 0.55))), 0.0), 24.0);
    float fresnel = pow(1.0 - max(dot(n, v), 0.0), 3.6);

    vec3 rimVermilion = vec3(1.0, 0.24, 0.14) * pow(max(dot(n, normalize(vec3(-0.95, -0.35, 0.15))), 0.0), 5.0) * 0.24;

    vec3 col = env * 0.85
             + vec3(0.96, 0.95, 0.92) * spec1 * 1.12
             + vec3(0.84, 0.86, 0.90) * spec2 * 0.36
             + vec3(0.88, 0.90, 0.94) * fresnel * 0.5
             + rimVermilion;

    gl_FragColor = vec4(col, 0.98);
  }
`;
}

export const MercuryCanvas: React.FC<MercuryCanvasProps> = ({ reducedMotion, isVisible }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const visibleRef = useRef(isVisible);
  visibleRef.current = isVisible;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const gl = canvas.getContext('webgl', {
      alpha: true,
      antialias: true,
      powerPreference: 'high-performance',
    });
    if (!gl) return;

    const isMobile = window.innerWidth < 768;
    let mouseX = 0.5;
    let mouseY = 0.5;
    let targetX = 0.5;
    let targetY = 0.5;
    let tabHidden = document.visibilityState === 'hidden';
    let contextLost = false;

    const resize = () => {
      const dpr = window.innerWidth < 768 ? 1 : Math.min(window.devicePixelRatio || 1, 1.35);
      canvas.width = Math.floor(window.innerWidth * dpr);
      canvas.height = Math.floor(window.innerHeight * dpr);
      gl.viewport(0, 0, canvas.width, canvas.height);
    };
    resize();
    window.addEventListener('resize', resize);

    const onVisibility = () => {
      tabHidden = document.visibilityState === 'hidden';
    };
    document.addEventListener('visibilitychange', onVisibility);

    const onContextLost = (e: Event) => {
      e.preventDefault();
      contextLost = true;
    };
    canvas.addEventListener('webglcontextlost', onContextLost);

    const onMove = (e: MouseEvent) => {
      targetX = e.clientX / window.innerWidth;
      targetY = e.clientY / window.innerHeight;
    };
    window.addEventListener('mousemove', onMove, { passive: true });

    const compile = (type: number, src: string) => {
      const s = gl.createShader(type);
      if (!s) return null;
      gl.shaderSource(s, src);
      gl.compileShader(s);
      return s;
    };

    const vs = compile(gl.VERTEX_SHADER, VS_SOURCE);
    const fs = compile(gl.FRAGMENT_SHADER, createFragmentShader(isMobile ? 38 : 56));
    const prog = gl.createProgram();
    if (!prog || !vs || !fs) return;
    gl.attachShader(prog, vs);
    gl.attachShader(prog, fs);
    gl.linkProgram(prog);
    gl.useProgram(prog);

    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]),
      gl.STATIC_DRAW
    );
    const loc = gl.getAttribLocation(prog, 'a_position');
    gl.enableVertexAttribArray(loc);
    gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);

    const uRes = gl.getUniformLocation(prog, 'u_resolution');
    const uTime = gl.getUniformLocation(prog, 'u_time');
    const uMouse = gl.getUniformLocation(prog, 'u_mouse');

    const start = performance.now();
    let rafId = 0;

    const render = (now: number) => {
      if (visibleRef.current && !tabHidden && !contextLost) {
        mouseX += (targetX - mouseX) * 0.055;
        mouseY += (targetY - mouseY) * 0.055;
        gl.clearColor(0, 0, 0, 0);
        gl.clear(gl.COLOR_BUFFER_BIT);
        gl.uniform2f(uRes, canvas.width, canvas.height);
        gl.uniform1f(uTime, reducedMotion ? 1.5 : (now - start) * 0.001);
        gl.uniform2f(uMouse, mouseX, mouseY);
        gl.drawArrays(gl.TRIANGLES, 0, 6);
      }
      if (!reducedMotion) {
        rafId = requestAnimationFrame(render);
      }
    };

    rafId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      document.removeEventListener('visibilitychange', onVisibility);
      canvas.removeEventListener('webglcontextlost', onContextLost);
      window.removeEventListener('mousemove', onMove);
    };
  }, [reducedMotion]);

  return <canvas ref={canvasRef} className="w-full h-full block" aria-hidden="true" />;
};
