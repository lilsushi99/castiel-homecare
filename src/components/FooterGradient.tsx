"use client";
import { useEffect, useRef, useState } from "react";
import { Pause, Play } from "lucide-react";

const vert = "attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}";
// Supplied column/grain shader. Colour ramp and column profile intentionally retained.
const frag = `precision highp float;
uniform vec2 r; uniform float t;
float h(float n){return fract(sin(n*91.3)*43758.5);}
vec3 ramp(float p){
  vec3 c=mix(vec3(.027,.027,.102),vec3(.09,.078,.42),smoothstep(.35,.58,p));
  c=mix(c,vec3(.231,.247,.878),smoothstep(.56,.76,p));
  c=mix(c,vec3(.561,.549,1.),smoothstep(.74,.9,p));
  return mix(c,vec3(.902,.894,1.),smoothstep(.88,1.,p));
}
void main(){
  vec2 uv=gl_FragCoord.xy/r; float y=1.-uv.y;
  float x=uv.x*14., i=floor(x), f=fract(x);
  float a=h(i)+.25*sin(t*.35+i*1.7);
  float b=h(i+1.)+.25*sin(t*.35+(i+1.)*1.7);
  float o=mix(a,b,smoothstep(.65,1.,f));
  float p=y+(o-.5)*.22*smoothstep(.2,.65,y);
  vec3 c=ramp(clamp(p,0.,1.));
  c+=.035*sin(f*3.14159)*smoothstep(.35,.7,y);
  c+=(fract(sin(dot(gl_FragCoord.xy,vec2(12.9898,78.233)))*43758.5453)-.5)*.07;
  gl_FragColor=vec4(c,1.);
}`;

export function FooterGradient() {
  const ref = useRef<HTMLCanvasElement>(null);
  const pausedRef = useRef(false);
  const syncRef = useRef<(() => void) | null>(null);
  const [paused, setPaused] = useState(false);
  const [ready, setReady] = useState(false);
  useEffect(() => {
    pausedRef.current = paused;
    syncRef.current?.();
  }, [paused]);
  useEffect(() => {
    const canvas = ref.current!;
    canvas.dataset.gradientState = "fallback";
    const gl = canvas.getContext("webgl", {
      alpha: false,
      antialias: false,
      preserveDrawingBuffer: true,
    });
    if (!gl) return; // CSS ramp remains visible.
    const program = gl.createProgram();
    if (!program) return;
    const shaders: WebGLShader[] = [];
    let buffer: WebGLBuffer | null = null;
    let disposed = false;
    for (const [type, source] of [
      [gl.VERTEX_SHADER, vert],
      [gl.FRAGMENT_SHADER, frag],
    ] as const) {
      const shader = gl.createShader(type);
      if (!shader) {
        gl.deleteProgram(program);
        return;
      }
      gl.shaderSource(shader, source);
      gl.compileShader(shader);
      shaders.push(shader);
      if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
        shaders.forEach((s) => gl.deleteShader(s));
        gl.deleteProgram(program);
        return;
      }
      gl.attachShader(program, shader);
    }
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
      shaders.forEach((s) => gl.deleteShader(s));
      gl.deleteProgram(program);
      return;
    }
    gl.useProgram(program);
    buffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([-1, -1, 3, -1, -1, 3]),
      gl.STATIC_DRAW,
    );
    const loc = gl.getAttribLocation(program, "p");
    gl.enableVertexAttribArray(loc);
    gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
    const resolution = gl.getUniformLocation(program, "r"),
      time = gl.getUniformLocation(program, "t");
    const media = matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0,
      inView = false,
      lastFrame = -1000,
      elapsed = 0,
      previous = 0;
    function draw(ms: number) {
      frame = 0;
      if (disposed || gl!.isContextLost()) return;
      const still = media.matches || pausedRef.current;
      if (ms - lastFrame >= 1000 / 24 || still) {
        const dpr = Math.min(devicePixelRatio || 1, 1.5);
        // Bound a decorative surface even on ultra-wide / very high-DPR screens.
        const scale = Math.min(dpr, 1800 / Math.max(canvas.clientWidth, 1));
        const w = Math.max(1, Math.round(canvas.clientWidth * scale));
        const h = Math.max(1, Math.round(canvas.clientHeight * scale));
        if (canvas.width !== w || canvas.height !== h) {
          canvas.width = w;
          canvas.height = h;
          gl!.viewport(0, 0, w, h);
        }
        if (!still && previous) elapsed += Math.min(ms - previous, 100);
        gl!.uniform2f(resolution, w, h);
        gl!.uniform1f(time, media.matches ? 0 : elapsed / 1000);
        gl!.drawArrays(gl!.TRIANGLES, 0, 3);
        lastFrame = ms;
        previous = ms;
        canvas.dataset.rendered = "true";
      }
      if (!still && inView && !document.hidden)
        frame = requestAnimationFrame(draw);
    }
    function sync() {
      cancelAnimationFrame(frame);
      previous = 0;
      lastFrame = -1000;
      if (!document.hidden && inView) frame = requestAnimationFrame(draw);
    }
    syncRef.current = sync;
    const intersection = new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting;
      sync();
    });
    intersection.observe(canvas);
    const resize = new ResizeObserver(sync);
    resize.observe(canvas);
    const lost = (event: Event) => {
      event.preventDefault();
      cancelAnimationFrame(frame);
      canvas.dataset.gradientState = "fallback";
      setReady(false);
    };
    // Keep the CSS fallback on context loss. Remount/reload can create a fresh context.
    canvas.addEventListener("webglcontextlost", lost);
    document.addEventListener("visibilitychange", sync);
    media.addEventListener("change", sync);
    canvas.dataset.gradientState = "ready";
    setReady(true);
    return () => {
      disposed = true;
      cancelAnimationFrame(frame);
      syncRef.current = null;
      intersection.disconnect();
      resize.disconnect();
      document.removeEventListener("visibilitychange", sync);
      media.removeEventListener("change", sync);
      canvas.removeEventListener("webglcontextlost", lost);
      gl.deleteBuffer(buffer);
      shaders.forEach((s) => gl.deleteShader(s));
      gl.deleteProgram(program);
    };
  }, []);
  return (
    <>
      <canvas
        ref={ref}
        aria-hidden="true"
        className="footer-gradient"
        style={{ opacity: ready ? 1 : 0 }}
      />
      {ready && (
        <button
          type="button"
          className="footer-gradient-pause"
          aria-pressed={paused}
          onClick={() => setPaused((v) => !v)}
        >
          {paused ? <Play size={14} /> : <Pause size={14} />}{" "}
          {paused ? "Resume background" : "Pause background"}
        </button>
      )}
    </>
  );
}
