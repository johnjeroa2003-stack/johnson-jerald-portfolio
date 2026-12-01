import { useEffect, useRef } from "react";
import { prefersReducedMotion } from "../../lib/theme";

const PORTRAIT = {
  src: "/assets/johnson-transparent.png",
  width: 1037,
  height: 1517,
};

const PERSPECTIVE = 1500;

type Ring = {
  items: string[];
  at: number;
  r: number;
  elev: number;
  roll: number;
  speed: number;
};

function bgRgb(): [number, number, number] {
  const hex = getComputedStyle(document.documentElement)
    .getPropertyValue("--bg")
    .trim()
    .replace("#", "");

  const n = parseInt(hex, 16);

  return Number.isNaN(n)
    ? [8, 8, 8]
    : [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}

export default function TechOrbit({ rings: groups }: { rings: string[][] }) {
  const stage = useRef<HTMLDivElement>(null);
  const figureWrap = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const backSvg = useRef<SVGSVGElement>(null);
  const frontSvg = useRef<SVGSVGElement>(null);
  const pills = useRef<(HTMLSpanElement | null)[]>([]);

  const rings: Ring[] = [
    { items: groups[0] ?? [], at: 0.3, r: 0.82, elev: 16, roll: -9, speed: 9 },
    { items: groups[1] ?? [], at: 0.5, r: 1, elev: 12, roll: 6, speed: -7 },
    { items: groups[2] ?? [], at: 0.7, r: 0.9, elev: 18, roll: -3, speed: 8 },
  ];

  const flat = rings.flatMap((ring, ri) =>
    ring.items.map((name, k) => ({ name, ri, k })),
  );

  useEffect(() => {
    const st = stage.current;
    const c = canvas.current;
    const fw = figureWrap.current;
    const back = backSvg.current;
    const front = frontSvg.current;

    if (!st || !c || !fw || !back || !front) return;

    const ctx = c.getContext("2d");
    if (!ctx) return;

    const reduced = prefersReducedMotion();

    const ringAngle = rings.map((_, i) => i * 40);

    let spin = 0;
    let spinTarget = 0;
    let lastScrollAt = 0;
    let boost = 0;
    let dragging = false;
    let lastX = 0;
    let visible = false;
    let raf = 0;
    let last = performance.now();
    let cometA = 0;

    let W = 0;
    let H = 0;
    let figH = 0;
    let figW = 0;
    let figTop = 0;
    let Rmax = 0;

    // Johnson's portrait
    const portrait = new Image();
    portrait.decoding = "async";

    let portraitReady = false;

    const paintFigure = () => {
      if (!portraitReady) return;

      ctx.clearRect(0, 0, c.width, c.height);
      ctx.globalCompositeOperation = "source-over";

      ctx.drawImage(portrait, 0, 0, c.width, c.height);

      const [r, g, b] = bgRgb();
      const dark = document.documentElement.dataset.theme !== "light";

      const grad = ctx.createLinearGradient(0, 0, 0, c.height);

      grad.addColorStop(0, `rgba(${r},${g},${b},0)`);
      grad.addColorStop(dark ? 0.74 : 0.9, `rgba(${r},${g},${b},0)`);
      grad.addColorStop(1, `rgba(${r},${g},${b},${dark ? 0.85 : 0.45})`);

      ctx.globalCompositeOperation = "source-atop";
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, c.width, c.height);

      ctx.globalCompositeOperation = "source-over";
    };

    portrait.onload = () => {
      portraitReady = true;
      paintFigure();
      fw.classList.add("is-ready");
    };

    portrait.onerror = () => {
      console.error(
        "Could not load Johnson's portrait. Check public/assets/johnson-transparent.png",
      );
    };

    // Layout
    const layout = () => {
      W = st.clientWidth;
      H = st.clientHeight;

      figH = H * 0.94;
      figW = figH * (PORTRAIT.width / PORTRAIT.height);
      figTop = H - figH;

      Rmax = Math.min(W * (W < 640 ? 0.47 : 0.4), figH * 0.62);

      fw.style.height = `${figH}px`;
      fw.style.width = `${figW}px`;
      fw.style.left = `${(W - figW) / 2}px`;
      fw.style.top = `${figTop}px`;

      for (const svg of [back, front]) {
        svg.setAttribute("viewBox", `0 0 ${W} ${H}`);
      }
    };

    // 3D projection
    const project = (ring: Ring, a: number) => {
      const R = Rmax * ring.r;
      const rad = (a * Math.PI) / 180;
      const e = (ring.elev * Math.PI) / 180;

      const lx = R * Math.cos(rad);
      const lz = R * Math.sin(rad);

      let x = lx;
      let y = lz * Math.sin(e);

      const z = lz * Math.cos(e);
      const ro = (ring.roll * Math.PI) / 180;

      [x, y] = [
        x * Math.cos(ro) - y * Math.sin(ro),
        x * Math.sin(ro) + y * Math.cos(ro),
      ];

      const s = PERSPECTIVE / (PERSPECTIVE - z);

      const cx = W / 2;
      const cy = figTop + figH * ring.at;

      return {
        x: cx + x * s,
        y: cy + y * s,
        z,
        s,
        R,
      };
    };

    // Orbit paths
    const ns = "http://www.w3.org/2000/svg";

    const pathEls = rings.map(() => {
      const backPath = document.createElementNS(ns, "path");
      const frontPath = document.createElementNS(ns, "path");
      const cometB = document.createElementNS(ns, "circle");
      const cometF = document.createElementNS(ns, "circle");

      backPath.setAttribute("class", "orbit-path orbit-path--back");
      frontPath.setAttribute("class", "orbit-path orbit-path--front");
      cometB.setAttribute("class", "orbit-comet");
      cometF.setAttribute("class", "orbit-comet");

      back.append(backPath, cometB);
      front.append(frontPath, cometF);

      return {
        back: backPath,
        front: frontPath,
        cometB,
        cometF,
      };
    });

    // Render
    const render = () => {
      paintFigure();

      rings.forEach((ring, ri) => {
        let dB = "";
        let dF = "";
        let prevFront: boolean | null = null;

        for (let i = 0; i <= 96; i++) {
          const p = project(ring, (i / 96) * 360);
          const isFront = p.z >= 0;

          const seg = `${
            prevFront === isFront ? "L" : "M"
          }${p.x.toFixed(1)},${p.y.toFixed(1)}`;

          if (isFront) dF += seg;
          else dB += seg;

          prevFront = isFront;
        }

        const el = pathEls[ri];

        el.back.setAttribute("d", dB);
        el.front.setAttribute("d", dF);

        const comet = project(
          ring,
          cometA * (ri % 2 ? -1 : 1) * (1 + ri * 0.25) + ri * 120,
        );

        const onFront = comet.z >= 0;

        for (const [node, show] of [
          [el.cometF, onFront],
          [el.cometB, !onFront],
        ] as const) {
          node.setAttribute("cx", comet.x.toFixed(1));
          node.setAttribute("cy", comet.y.toFixed(1));
          node.setAttribute("r", (3 * comet.s).toFixed(2));

          node.style.opacity = show ? (onFront ? "1" : "0.45") : "0";
        }
      });

      flat.forEach((it, idx) => {
        const el = pills.current[idx];
        if (!el) return;

        const ring = rings[it.ri];

        const p = project(
          ring,
          ringAngle[it.ri] + (it.k / ring.items.length) * 360,
        );

        const depth = (p.z / p.R + 1) / 2;

        el.style.transform =
          `translate(${p.x.toFixed(1)}px, ${p.y.toFixed(1)}px) ` +
          `translate(-50%, -50%) ` +
          `scale(${(p.s * (0.82 + depth * 0.22)).toFixed(3)})`;

        el.style.zIndex = String(
          p.z >= 0 ? 30 + Math.round(depth * 20) : 1 + Math.round(depth * 3),
        );

        el.style.opacity = (0.28 + depth * 0.72).toFixed(3);

        const blur = (p.z < 0 ? Math.min(2.4, (-p.z / p.R) * 2.4) : 0).toFixed(
          1,
        );

        if (el.dataset.blur !== blur) {
          el.dataset.blur = blur;
          el.style.filter = +blur > 0.05 ? `blur(${blur}px)` : "";
        }
      });
    };

    // Animation loop
    const loop = (t: number) => {
      const dt = Math.min(0.05, (t - last) / 1000);
      last = t;

      if (!dragging && performance.now() - lastScrollAt > 140) {
        spinTarget = Math.round(spinTarget / 360) * 360;
      }

      spin += (spinTarget - spin) * Math.min(1, dt * (dragging ? 18 : 7));

      boost *= Math.pow(0.04, dt);

      rings.forEach((ring, i) => {
        ringAngle[i] +=
          (reduced ? 0 : ring.speed) * dt + boost * dt * Math.sign(ring.speed);
      });

      cometA += (reduced ? 0 : 70) * dt + Math.abs(boost) * dt * 0.5;

      render();

      raf = visible ? requestAnimationFrame(loop) : 0;
    };

    const start = () => {
      if (!raf) {
        last = performance.now();
        raf = requestAnimationFrame(loop);
      }
    };

    // Scroll interaction
    let lastY = window.scrollY;

    const onScroll = () => {
      const dy = window.scrollY - lastY;
      lastY = window.scrollY;

      if (!visible || reduced) return;

      spinTarget -= dy * 0.75;
      boost = Math.max(-260, Math.min(260, boost + dy * 1.2));

      lastScrollAt = performance.now();
    };

    // Drag interaction
    const down = (e: PointerEvent) => {
      if (e.pointerType === "mouse" && e.button !== 0) return;

      dragging = true;
      lastX = e.clientX;

      st.setPointerCapture(e.pointerId);
      start();
    };

    const move = (e: PointerEvent) => {
      if (!dragging) return;

      const dx = e.clientX - lastX;
      lastX = e.clientX;

      spinTarget -= dx * 0.9;

      boost = Math.max(-260, Math.min(260, boost + dx * 2));
    };

    const up = () => {
      dragging = false;
      lastScrollAt = performance.now();
    };

    // Keyboard interaction
    const key = (e: KeyboardEvent) => {
      if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;

      e.preventDefault();

      spinTarget += e.key === "ArrowLeft" ? 360 : -360;

      boost = e.key === "ArrowLeft" ? -200 : 200;

      lastScrollAt = performance.now() + 900;

      start();
    };

    st.addEventListener("pointerdown", down);
    st.addEventListener("pointermove", move);
    st.addEventListener("pointerup", up);
    st.addEventListener("pointercancel", up);
    st.addEventListener("keydown", key);

    window.addEventListener("scroll", onScroll, {
      passive: true,
    });

    // Load portrait when near viewport
    const near = new IntersectionObserver(
      ([en]) => {
        if (en.isIntersecting && !portrait.src) {
          portrait.src = PORTRAIT.src;
        }
      },
      { rootMargin: "900px 0px" },
    );

    const vis = new IntersectionObserver(([en]) => {
      visible = en.isIntersecting;
      if (visible) start();
    });

    near.observe(st);
    vis.observe(st);

    // Theme changes
    const mo = new MutationObserver(() => paintFigure());

    mo.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["data-theme"],
    });

    // Responsive layout
    const ro = new ResizeObserver(() => {
      layout();
      render();
    });

    ro.observe(st);

    layout();
    render();

    return () => {
      cancelAnimationFrame(raf);

      near.disconnect();
      vis.disconnect();
      mo.disconnect();
      ro.disconnect();

      pathEls.forEach((p) => {
        Object.values(p).forEach((node) => node.remove());
      });

      window.removeEventListener("scroll", onScroll);

      st.removeEventListener("pointerdown", down);
      st.removeEventListener("pointermove", move);
      st.removeEventListener("pointerup", up);
      st.removeEventListener("pointercancel", up);
      st.removeEventListener("keydown", key);
    };

    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [groups]);

  return (
    <div
      ref={stage}
      tabIndex={0}
      role="img"
      aria-label={`Johnson Jerald at the centre of three orbits of his skills: ${groups.flat().join(", ")}. Drag or use the arrow keys to interact.`}
      data-cursor="pull"
      data-cursor-label="Spin"
      className="orbit-stage relative h-[78svh] max-h-[760px] min-h-[520px] cursor-grab touch-pan-y overflow-hidden select-none active:cursor-grabbing md:h-[94svh] md:max-h-[980px] md:min-h-[640px]"
    >
      <div aria-hidden="true" className="orbit-floor" />

      <svg
        ref={backSvg}
        aria-hidden="true"
        className="absolute inset-0 z-[5] h-full w-full"
      />

      <div
        ref={figureWrap}
        className="spin-figure absolute z-10"
        aria-hidden="true"
      >
        <canvas
          ref={canvas}
          width={PORTRAIT.width}
          height={PORTRAIT.height}
          className="block h-full w-full"
        />
      </div>

      <svg
        ref={frontSvg}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[29] h-full w-full"
      />

      {flat.map((it, i) => (
        <span
          key={`${it.ri}-${it.name}`}
          ref={(el) => {
            pills.current[i] = el;
          }}
          aria-hidden="true"
          className="orbit-pill absolute top-0 left-0 flex items-center gap-2 rounded-full border border-line bg-bg px-3 py-1.5 text-[12px] whitespace-nowrap shadow-[var(--shadow)] md:px-4 md:py-2 md:text-[15px]"
        >
          <span
            className="h-1.5 w-1.5 rounded-full bg-fg"
            style={{
              opacity: 0.35 + it.ri * 0.3,
            }}
          />
          {it.name}
        </span>
      ))}
    </div>
  );
}
