"use client";
import { useEffect, useRef } from "react";
const VS =
  "#version 300 es\nvoid main(){vec2 p=vec2((gl_VertexID<<1)&2,gl_VertexID&2);gl_Position=vec4(p*2.-1.,0,1);}";
const FS =
  "#version 300 es\nprecision mediump float;uniform float t,n;uniform vec2 r;out vec4 c;void main(){vec2 u=gl_FragCoord.xy/r;float m=sin(u.x*5.+t*.3)*sin(u.x*11.-t*.2+u.y*4.)*.5+.5;float a=m*(1.-u.y)*.3;c=vec4(mix(vec3(1.,.96,.88),vec3(1.,.65,.3),n)*a,a);}";
export default function FogCanvas({ night }) {
  const ref = useRef(null),
    mode = useRef(night);
  useEffect(() => {
    mode.current = night;
  }, [night]);
  useEffect(() => {
    const c = ref.current,
      gl = c.getContext("webgl2");
    if (!gl) return;
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let prog,
      T,
      N,
      R,
      id = 0,
      on = false,
      mix = 0;
    const init = () => {
      prog = gl.createProgram();
      [
        [gl.VERTEX_SHADER, VS],
        [gl.FRAGMENT_SHADER, FS],
      ].forEach(([type, src]) => {
        const s = gl.createShader(type);
        gl.shaderSource(s, src);
        gl.compileShader(s);
        gl.attachShader(prog, s);
      });
      gl.linkProgram(prog);
      gl.useProgram(prog);
      [T, N, R] = ["t", "n", "r"].map((k) => gl.getUniformLocation(prog, k));
    };
    const draw = (t) => {
      id = 0;
      if (!on || gl.isContextLost()) return;
      const w = c.clientWidth >> 1,
        h = c.clientHeight >> 1;
      if (c.width !== w || c.height !== h) {
        c.width = w;
        c.height = h;
      }
      mix += ((mode.current ? 1 : 0) - mix) * 0.05;
      gl.viewport(0, 0, w, h);
      gl.uniform1f(T, t / 1000);
      gl.uniform1f(N, mix);
      gl.uniform2f(R, w, h);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
      if (!still) id = requestAnimationFrame(draw);
    };
    const start = () => {
      if (!id) id = requestAnimationFrame(draw);
    };
    const lost = (e) => {
        e.preventDefault();
        cancelAnimationFrame(id);
        id = 0;
      },
      back = () => {
        init();
        start();
      };
    c.addEventListener("webglcontextlost", lost);
    c.addEventListener("webglcontextrestored", back);
    init();
    const io = new IntersectionObserver(([e]) => {
      on = e.isIntersecting;
      if (on) start();
    });
    io.observe(c);
    // the context is freed with the canvas; forcing loss here would break React Strict Mode remounts
    return () => {
      io.disconnect();
      cancelAnimationFrame(id);
      c.removeEventListener("webglcontextlost", lost);
      c.removeEventListener("webglcontextrestored", back);
      gl.deleteProgram(prog);
    };
  }, []);
  return (
    <canvas
      ref={ref}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full"
    />
  );
}
