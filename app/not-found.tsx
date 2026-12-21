"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";

export default function NotFound() {
  const router = useRouter();
  const surface = useRef<HTMLDivElement>(null);
  const fallback = useRef<HTMLDivElement>(null);
  const [ready, setReady] = useState(false);
  const [renderMode, setRenderMode] = useState<"static" | "webgl">("static");

  useEffect(() => {
    const host = surface.current;
    const text = fallback.current;
    if (!host || !text) return;

    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    let disposed = false;
    let frame = 0;
    let release = () => {};
    let generation = 0;

    const start = async () => {
      const current = ++generation;
      cancelAnimationFrame(frame);
      release();
      release = () => {};
      setRenderMode("static");
      setReady(true);

      if (preference.matches) return;

      try {
        const family = getComputedStyle(text).fontFamily;
        await document.fonts.load(`800 100px ${family}`, "404");
        const { Renderer, Plane, Texture, Program, Mesh, Flowmap, Vec2 } =
          await import("ogl");
        if (disposed || current !== generation) return;

        const renderer = new Renderer({
          alpha: true,
          antialias: true,
          dpr: Math.min(window.devicePixelRatio || 1, 2),
        });
        const gl = renderer.gl;
        const canvas = gl.canvas as HTMLCanvasElement;

        canvas.className =
          "absolute inset-0 block h-full w-full pointer-events-none";
        canvas.style.visibility = "hidden";
        canvas.setAttribute("aria-hidden", "true");

        release = () => {
          gl.getExtension("WEBGL_lose_context")?.loseContext();
          canvas.remove();
        };

        const offscreen = document.createElement("canvas");
        const ctx = offscreen.getContext("2d");
        if (!ctx) throw new Error("Canvas unavailable");

        const texture = new Texture(gl, {
          image: offscreen,
          generateMipmaps: false,
          minFilter: gl.LINEAR,
          magFilter: gl.LINEAR,
        });

        const geometry = new Plane(gl);
        const flow = new Flowmap(gl, {
          size: 128,
          falloff: 0.24,
          alpha: 0.75,
          dissipation: 0.94,
        });

        const time = { value: 0 };
        const intro = { value: 1 };

        const program = new Program(gl, {
          transparent: true,
          depthTest: false,
          depthWrite: false,
          uniforms: {
            tText: { value: texture },
            tFlow: flow.uniform,
            uTime: time,
            uIntro: intro,
          },
          vertex: `
            attribute vec3 position;
            attribute vec2 uv;
            varying vec2 vUv;
            void main() {
              vUv = uv;
              gl_Position = vec4(position.xy * 2.0, 0.0, 1.0);
            }
          `,
          fragment: `
            precision highp float;
            uniform sampler2D tText;
            uniform sampler2D tFlow;
            uniform float uTime;
            uniform float uIntro;
            varying vec2 vUv;

            void main() {
              vec2 flow = texture2D(tFlow, vUv).rg;
              vec2 idle = vec2(sin(vUv.y * 13.0 + uTime * 0.28), cos(vUv.x * 11.0 - uTime * 0.22));
              vec2 arrival = vec2(sin(vUv.y * 24.0), cos(vUv.x * 18.0)) * uIntro * 0.022;
              vec2 displacement = clamp(flow, vec2(-0.65), vec2(0.65)) * 0.065 + idle * 0.00065 + arrival;
              vec2 uv = vUv - displacement;

              float body = texture2D(tText, uv).a;
              vec2 split = displacement * 0.28;
              float leafEdge = texture2D(tText, uv + split).a;
              float emberEdge = texture2D(tText, uv - split).a;
              float a = max(body, max(leafEdge, emberEdge));

              vec3 paper = vec3(0.96863, 0.97255, 0.98824);
              vec3 leaf = vec3(0.39608, 0.69412, 0.46275);
              vec3 ember = vec3(0.96863, 0.47451, 0.05490);
              vec3 edge = mix(ember, leaf, step(emberEdge, leafEdge));

              gl_FragColor = vec4(mix(edge, paper, body), a);
            }
          `,
        });

        const mesh = new Mesh(gl, { geometry, program });
        const velocity = new Vec2();
        let previousX = 0;
        let previousY = 0;
        let lastPointer = 0;
        let active = false;
        let alive = true;
        let elapsed = 0;
        let lastFrame = 0;
        let firstFrame = true;
        let bounds = host.getBoundingClientRect();

        const resize = () => {
          bounds = host.getBoundingClientRect();
          const width = Math.max(1, bounds.width);
          const height = Math.max(1, bounds.height);
          renderer.dpr = Math.min(window.devicePixelRatio || 1, 2);
          renderer.setSize(width, height);
          flow.aspect = width / height;

          offscreen.width = Math.round(width * renderer.dpr);
          offscreen.height = Math.round(height * renderer.dpr);

          const fontSize = height * renderer.dpr * 1.14;
          ctx.font = `800 ${fontSize}px ${family}`;
          const metrics = ctx.measureText("404");
          const ascent = metrics.actualBoundingBoxAscent;
          const descent = metrics.actualBoundingBoxDescent;
          const scale = Math.min(
            1,
            (offscreen.width * 0.94) / metrics.width,
            (offscreen.height * 0.88) / (ascent + descent),
          );

          ctx.clearRect(0, 0, offscreen.width, offscreen.height);
          ctx.save();
          ctx.translate(offscreen.width / 2, offscreen.height / 2);
          ctx.scale(scale, scale);
          ctx.textAlign = "center";
          ctx.fillStyle = getComputedStyle(text).color;
          ctx.fillText("404", 0, (ascent - descent) / 2);
          ctx.restore();
          texture.needsUpdate = true;
        };

        const move = (event: PointerEvent) => {
          const x = (event.clientX - bounds.left) / bounds.width;
          const y = 1 - (event.clientY - bounds.top) / bounds.height;
          const now = performance.now();
          const delta = Math.max(12, now - lastPointer);

          if (active) {
            velocity.set(
              Math.max(-1, Math.min(1, ((x - previousX) * 1000) / delta)),
              Math.max(-1, Math.min(1, ((y - previousY) * 1000) / delta)),
            );
          }

          flow.mouse.set(x, y);
          previousX = x;
          previousY = y;
          lastPointer = now;
          active = true;
        };

        const leave = () => {
          active = false;
          flow.mouse.set(-1, -1);
        };

        const draw = (now: number) => {
          if (!alive || disposed || document.hidden) return;
          try {
            const delta = lastFrame ? Math.min(now - lastFrame, 50) : 16.67;
            lastFrame = now;
            elapsed += delta;
            time.value = elapsed / 1000;
            intro.value = Math.pow(Math.max(0, 1 - elapsed / 1200), 3);

            velocity.multiply(Math.pow(0.85, delta / 16.67));
            flow.velocity.copy(velocity);
            flow.mesh.program.uniforms["uDissipation"].value = Math.pow(
              0.94,
              delta / 16.67,
            );
            flow.update();

            renderer.render({ scene: mesh });

            if (firstFrame) {
              canvas.style.visibility = "visible";
              setRenderMode("webgl");
              firstFrame = false;
            }
            frame = requestAnimationFrame(draw);
          } catch {
            alive = false;
            setRenderMode("static");
          }
        };

        const visibility = () => {
          cancelAnimationFrame(frame);
          lastFrame = 0;
          if (!document.hidden && alive) frame = requestAnimationFrame(draw);
        };

        const contextLost = (event: Event) => {
          event.preventDefault();
          alive = false;
          cancelAnimationFrame(frame);
          setRenderMode("static");
        };

        release = () => {
          alive = false;
          cancelAnimationFrame(frame);
          observer.disconnect();
          host.removeEventListener("pointermove", move);
          host.removeEventListener("pointerleave", leave);
          host.removeEventListener("pointerup", leave);
          document.removeEventListener("visibilitychange", visibility);
          canvas.removeEventListener("webglcontextlost", contextLost);

          geometry.remove();
          program.remove();
          gl.deleteShader(program.vertexShader);
          gl.deleteShader(program.fragmentShader);
          flow.mesh.geometry.remove();
          flow.mesh.program.remove();
          gl.deleteShader(flow.mesh.program.vertexShader);
          gl.deleteShader(flow.mesh.program.fragmentShader);
          gl.deleteTexture(texture.texture);

          for (const target of [flow.mask.read, flow.mask.write]) {
            gl.deleteTexture(target.texture.texture);
            gl.deleteFramebuffer(target.buffer);
          }

          gl.getExtension("WEBGL_lose_context")?.loseContext();
          canvas.remove();
        };

        const observer = new ResizeObserver(resize);
        observer.observe(host);
        resize();

        host.appendChild(canvas);
        host.addEventListener("pointermove", move, { passive: true });
        host.addEventListener("pointerleave", leave);
        host.addEventListener("pointerup", leave);
        document.addEventListener("visibilitychange", visibility);
        canvas.addEventListener("webglcontextlost", contextLost);

        if (!document.hidden) frame = requestAnimationFrame(draw);
      } catch {
        if (!disposed && current === generation) setRenderMode("static");
        release();
      }
    };

    void start();
    preference.addEventListener("change", start);

    return () => {
      disposed = true;
      generation++;
      preference.removeEventListener("change", start);
      cancelAnimationFrame(frame);
      release();
    };
  }, []);

  const goBack = () => {
    if (typeof window !== "undefined" && window.history.length > 1) {
      router.back();
    } else {
      router.push("/");
    }
  };

  return (
    <main
      data-testid="liquid-404"
      className="relative isolate flex h-[100dvh] w-full flex-col items-center justify-center overflow-hidden bg-[#05201A] px-6 py-[clamp(16px,5dvh,64px)] text-[#EBEEFB] font-sans box-border select-none"
    >
      {/* Google fonts for Bricolage Grotesque and Inter */}
      {/* eslint-disable-next-line @next/next/no-page-custom-font */}
      <link
        rel="stylesheet"
        href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,600;12..96,700;12..96,800&family=Inter:wght@400;500;600&display=swap"
      />

      {/* Ambient background glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-[20%] -z-20 opacity-85 [background:radial-gradient(ellipse_at_50%_43%,#0F4236_0%,#093028_33%,#05201A_66%)] animate-[pulse_14s_ease-in-out_infinite_alternate]"
      />

      {/* Subtle organic noise texture overlay */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 opacity-[0.045]"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 180 180' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.93' numOctaves='3' stitchTiles='stitch'/%3E%3CfeColorMatrix type='saturate' values='0'/%3E%3C/filter%3E%3Cpath fill='%23F7F8FC' filter='url(%23n)' opacity='.55' d='M0 0h180v180H0z'/%3E%3C/svg%3E")`,
        }}
      />

      <div className="flex w-full max-w-[1400px] flex-col items-center text-center">
        <span className="sr-only">Error 404</span>

        {/* Liquid WebGL Canvas & Fallback Surface */}
        <div
          ref={surface}
          aria-hidden="true"
          className="relative h-[min(34vw,465px,36dvh)] w-[min(80vw,1100px)] min-h-0 touch-pan-y max-sm:h-[min(39vw,30dvh)] max-sm:w-[90vw]"
        >
          <div
            ref={fallback}
            className={`absolute inset-0 flex items-center justify-center font-extrabold leading-[0.9] tracking-[-0.055em] text-[#F7F8FC] select-none text-[min(37vw,505px,40dvh)] font-['Bricolage_Grotesque',sans-serif] ${
              renderMode === "webgl" ? "invisible" : "visible"
            }`}
          >
            404
          </div>
        </div>

        {/* Editorial Message Block */}
        <div className="mt-[clamp(20px,3.5vw,48px)] w-full text-center max-sm:mt-8">
          <h1
            className={`m-0 text-[clamp(2rem,4.5vw,4rem)] font-bold leading-[1.12] tracking-[-0.045em] text-[#A8D9B3] [text-wrap:balance] font-['Bricolage_Grotesque',sans-serif] max-sm:mx-auto max-sm:max-w-[14ch] ${
              ready ? "animate-[fade-in_0.8s_0.65s_both]" : "opacity-0"
            }`}
          >
            (sorry, we couldn't find this page)
          </h1>

          <p
            className={`mx-auto mt-6 max-w-[42ch] text-base font-normal leading-[1.75] text-[#EBEEFB]/80 [text-wrap:pretty] max-sm:mt-[22px] max-sm:max-w-[34ch] max-sm:text-sm ${
              ready ? "animate-[fade-in_0.8s_0.8s_both]" : "opacity-0"
            }`}
          >
            The page you are looking for doesn't exist or another error
            occurred.
          </p>

          <button
            type="button"
            onClick={goBack}
            className={`group mt-[34px] inline-flex cursor-pointer items-center justify-center gap-[13px] rounded-full bg-[#F7790E] px-[29px] py-4 font-sans text-[15px] font-semibold leading-6 text-[#05201A] transition-all duration-200 ease-out hover:bg-[#FF9A3D] active:scale-[0.97] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#65B176]/60 max-sm:mt-7 ${
              ready ? "animate-[fade-in_0.8s_0.95s_both]" : "opacity-0"
            }`}
          >
            <svg
              viewBox="0 0 24 24"
              width="20"
              height="20"
              fill="none"
              aria-hidden="true"
              className="transition-transform duration-200 ease-out group-hover:-translate-x-1"
            >
              <path
                d="M19 12H5m6-6-6 6 6 6"
                stroke="currentColor"
                strokeWidth="1.7"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            <span>go back</span>
          </button>
        </div>
      </div>
    </main>
  );
}
