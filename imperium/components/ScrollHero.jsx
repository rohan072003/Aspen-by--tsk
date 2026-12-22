"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { motion } from "framer-motion";
import {
  FRAME_COUNT,
  getFrameImage,
  startFramePreload,
  subscribeFramePreload,
} from "@/lib/framePreloader";
import { isPhoneViewport } from "@/lib/mobile";

gsap.registerPlugin(ScrollTrigger);

/**
 * Same full-frame canvas scrub as the Lilasons real-estate hero.
 * Frames: public/camera/ezgif-frame-001 … FRAME_COUNT
 * Overlay: only “Scroll to explore” hint (no clouds / fades).
 */

const DESKTOP = { sequence: 1000, hold: 120, scrub: 0.28, lerp: 0.22 };
const PHONE = { sequence: 640, hold: 80, lerp: 0.28 };

/** Below this width/height ratio the frame is shown whole instead of cover-cropped (keep in sync with scroll-hero.css). */
const PORTRAIT_RATIO = 0.9;
const PORTRAIT_PAD = 0.04;

const COPY_LAST_FRAME = 34;
const COPY_FADE_START = 19;

function frameLerpFactor(delta, baseLerp) {
  const d = Math.abs(delta);
  if (d > 48) return Math.min(1, baseLerp + 0.55);
  if (d > 24) return Math.min(1, baseLerp + 0.3);
  if (d > 10) return Math.min(1, baseLerp + 0.12);
  return baseLerp;
}

function cornerVisibility(frame) {
  if (frame < 0 || frame > COPY_LAST_FRAME) return 0;
  if (frame < COPY_FADE_START) return 1;
  return (
    1 -
    (frame - COPY_FADE_START) /
      Math.max(1, COPY_LAST_FRAME - COPY_FADE_START)
  );
}

function findDrawable(index) {
  const i = Math.max(0, Math.min(index, FRAME_COUNT - 1));
  const img = getFrameImage(i);
  return img ? { img, index: i } : null;
}

export default function ScrollHero() {
  const blockRef = useRef(null);
  const canvasRef = useRef(null);
  const canvasWrapRef = useRef(null);
  const scrollHintRef = useRef(null);
  const progressRef = useRef(null);
  const [ready, setReady] = useState(false);
  const [phone, setPhone] = useState(false);

  useEffect(() => {
    const sync = () => setPhone(isPhoneViewport());
    sync();
    const mq = window.matchMedia("(max-width: 767px)");
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  useEffect(() => {
    const block = blockRef.current;
    const canvas = canvasRef.current;
    const wrap = canvasWrapRef.current;
    if (!block || !canvas || !wrap) return;

    const ctx = canvas.getContext("2d", { alpha: false });
    if (!ctx) return;

    const onPhone = isPhoneViewport();
    const cfg = onPhone ? PHONE : DESKTOP;
    const totalVh = cfg.sequence + cfg.hold;
    const frameProgressEnd = cfg.sequence / totalVh;
    block.style.height = `${totalVh}vh`;

    let cancelled = false;
    let rafId = 0;
    let lastDrawn = -1;
    let touchTimer = 0;
    let phoneLooping = false;

    const targetFrameRef = { current: 0 };
    const currentFrameRef = { current: 0 };
    const lastCorner = { current: -1 };

    const syncOverlay = (frame) => {
      const cornerVis = cornerVisibility(frame);
      if (Math.abs(cornerVis - lastCorner.current) < 0.002) return;
      lastCorner.current = cornerVis;

      const hint = scrollHintRef.current;
      if (hint) {
        hint.style.opacity = String(cornerVis);
        hint.style.visibility = cornerVis < 0.04 ? "hidden" : "visible";
      }
    };

    const syncCanvasSize = () => {
      const w = Math.max(1, Math.round(wrap.clientWidth || window.innerWidth));
      const h = Math.max(1, Math.round(wrap.clientHeight || window.innerHeight));
      const dpr = onPhone ? 1 : Math.min(window.devicePixelRatio || 1, 2);
      const bw = Math.round(w * dpr);
      const bh = Math.round(h * dpr);
      if (canvas.width === bw && canvas.height === bh) return;
      canvas.width = bw;
      canvas.height = bh;
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      lastDrawn = -1;
    };

    const backdrop = document.createElement("canvas");
    const bctx = backdrop.getContext("2d");

    const drawFrame = (index) => {
      const found = findDrawable(index);
      if (!found?.img) return null;

      const w = Math.max(1, Math.round(wrap.clientWidth || window.innerWidth));
      const h = Math.max(1, Math.round(wrap.clientHeight || window.innerHeight));
      const { img } = found;
      const cover = Math.max(w / img.width, h / img.height);

      if (w / h >= PORTRAIT_RATIO || !bctx) {
        const dw = img.width * cover;
        const dh = img.height * cover;
        ctx.drawImage(img, (w - dw) / 2, (h - dh) / 2, dw, dh);
        return found;
      }

      // Portrait: full frame (it carries baked-in captions) over a blurred fill.
      backdrop.width = 36;
      backdrop.height = Math.max(1, Math.round((36 * h) / w));
      const bs = Math.max(backdrop.width / img.width, backdrop.height / img.height);
      bctx.drawImage(
        img,
        (backdrop.width - img.width * bs) / 2,
        (backdrop.height - img.height * bs) / 2,
        img.width * bs,
        img.height * bs,
      );
      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = "high";
      ctx.drawImage(backdrop, 0, 0, w, h);
      ctx.fillStyle = "rgba(6, 14, 20, 0.62)";
      ctx.fillRect(0, 0, w, h);

      const pad = w * PORTRAIT_PAD;
      const dw = w - pad * 2;
      const dh = (dw * img.height) / img.width;
      const x = pad;
      const y = (h - dh) / 2;
      const r = Math.min(18, w * 0.04);
      ctx.save();
      ctx.beginPath();
      ctx.roundRect(x, y, dw, dh, r);
      ctx.clip();
      ctx.drawImage(img, x, y, dw, dh);
      ctx.restore();
      ctx.beginPath();
      ctx.roundRect(x + 0.5, y + 0.5, dw - 1, dh - 1, r);
      ctx.strokeStyle = "rgba(255, 255, 255, 0.14)";
      ctx.lineWidth = 1;
      ctx.stroke();
      return found;
    };

    const applyProgress = (progress) => {
      const play = Math.min(1, Math.max(0, progress) / frameProgressEnd);
      targetFrameRef.current = play * (FRAME_COUNT - 1);
    };

    const renderLoop = () => {
      if (cancelled) return;

      const target = targetFrameRef.current;
      const current = currentFrameRef.current;
      const delta = target - current;
      let next = current + delta * frameLerpFactor(delta, cfg.lerp);
      if (Math.abs(target - next) < 0.05) next = target;
      currentFrameRef.current = next;

      const display = Math.max(
        0,
        Math.min(FRAME_COUNT - 1, Math.round(next)),
      );
      if (display !== lastDrawn) {
        const found = drawFrame(display);
        if (found) {
          lastDrawn = display;
          syncOverlay(found.index);
          setReady(true);
          if (progressRef.current) {
            progressRef.current.style.transform = `scaleX(${found.index / (FRAME_COUNT - 1)})`;
          }
        }
      }

      const catchingUp = Math.abs(target - next) >= 0.05;
      const inHero = onPhone && block.getBoundingClientRect().bottom > 8;
      if (catchingUp || (onPhone && (phoneLooping || inHero))) {
        rafId = requestAnimationFrame(renderLoop);
      } else {
        rafId = 0;
      }
    };

    const kickRender = () => {
      if (cancelled) return;
      if (!rafId) rafId = requestAnimationFrame(renderLoop);
    };

    const readNativeProgress = () => {
      const total = Math.max(1, block.offsetHeight - window.innerHeight);
      const top = block.getBoundingClientRect().top;
      return Math.min(1, Math.max(0, -top / total));
    };

    const onNativeScroll = () => {
      if (!onPhone || cancelled) return;
      const progress = readNativeProgress();
      applyProgress(progress);
      kickRender();
      wrap.style.pointerEvents = "none";
    };

    startFramePreload();
    syncCanvasSize();

    const paintCurrent = () => {
      const idx = Math.round(currentFrameRef.current);
      if (!getFrameImage(idx) && !getFrameImage(0)) return false;
      lastDrawn = -1;
      const found = drawFrame(idx);
      if (found) {
        syncOverlay(found.index);
        setReady(true);
      }
      kickRender();
      return true;
    };

    paintCurrent();

    const unsub = subscribeFramePreload(() => {
      if (cancelled) return;
      if (
        !getFrameImage(0) &&
        !getFrameImage(Math.round(currentFrameRef.current))
      ) {
        return;
      }
      setReady(true);
      lastDrawn = -1;
      kickRender();
      if (onPhone) onNativeScroll();
    });

    const startTouchPoll = () => {
      phoneLooping = true;
      if (touchTimer) return;
      onNativeScroll();
      touchTimer = window.setInterval(onNativeScroll, 16);
      kickRender();
    };
    const stopTouchPoll = () => {
      phoneLooping = false;
      if (touchTimer) {
        window.clearInterval(touchTimer);
        touchTimer = 0;
      }
      onNativeScroll();
      kickRender();
    };

    let st = null;
    if (!onPhone) {
      st = ScrollTrigger.create({
        trigger: block,
        start: "top top",
        end: "bottom top",
        scrub: cfg.scrub,
        invalidateOnRefresh: true,
        fastScrollEnd: true,
        onUpdate: (self) => {
          applyProgress(self.progress);
          kickRender();
          wrap.style.visibility = self.progress >= 0.998 ? "hidden" : "visible";
          wrap.style.pointerEvents = "none";
        },
      });
      ScrollTrigger.refresh();
      kickRender();
    } else {
      window.addEventListener("scroll", onNativeScroll, { passive: true });
      document.addEventListener("scroll", onNativeScroll, {
        passive: true,
        capture: true,
      });
      window.addEventListener("touchstart", startTouchPoll, { passive: true });
      window.addEventListener("touchmove", onNativeScroll, { passive: true });
      window.addEventListener("touchend", stopTouchPoll, { passive: true });
      window.addEventListener("touchcancel", stopTouchPoll, { passive: true });
      onNativeScroll();
      phoneLooping = true;
      kickRender();
    }

    let bootA = requestAnimationFrame(() => {
      bootA = requestAnimationFrame(() => {
        syncCanvasSize();
        paintCurrent();
        if (st) ScrollTrigger.refresh();
        else onNativeScroll();
      });
    });

    const onResize = () => {
      const next = isPhoneViewport() ? PHONE : DESKTOP;
      block.style.height = `${next.sequence + next.hold}vh`;
      syncCanvasSize();
      drawFrame(Math.round(currentFrameRef.current));
      if (st) ScrollTrigger.refresh();
      else onNativeScroll();
    };
    window.addEventListener("resize", onResize);

    const ro = new ResizeObserver(() => {
      syncCanvasSize();
      drawFrame(Math.round(currentFrameRef.current));
    });
    ro.observe(wrap);

    return () => {
      cancelled = true;
      cancelAnimationFrame(rafId);
      cancelAnimationFrame(bootA);
      if (touchTimer) window.clearInterval(touchTimer);
      unsub();
      window.removeEventListener("resize", onResize);
      window.removeEventListener("scroll", onNativeScroll);
      document.removeEventListener("scroll", onNativeScroll, true);
      window.removeEventListener("touchstart", startTouchPoll);
      window.removeEventListener("touchmove", onNativeScroll);
      window.removeEventListener("touchend", stopTouchPoll);
      window.removeEventListener("touchcancel", stopTouchPoll);
      ro.disconnect();
      if (st) st.kill();
    };
  }, []);

  const totalVh = phone
    ? PHONE.sequence + PHONE.hold
    : DESKTOP.sequence + DESKTOP.hold;

  return (
    <section
      id="experience"
      ref={blockRef}
      className="relative w-full"
      style={{ height: `${totalVh}vh` }}
      aria-label="Hero sequence"
    >
      <div
        ref={canvasWrapRef}
        className="pointer-events-none sticky top-0 z-[1] h-[100dvh] w-full overflow-hidden bg-neutral-950"
      >
        <canvas
          ref={canvasRef}
          className="absolute inset-0 block h-full w-full"
          style={{ transform: "translateZ(0)" }}
        />

        <div className="sh-portrait-ui" aria-hidden="true">
          <span className="sh-eyebrow">
            <span className="sh-eyebrow-dot" />
            Aspen CCTV
          </span>
          <span className="sh-progress">
            <span ref={progressRef} className="sh-progress-bar" />
          </span>
        </div>

        <div
          ref={scrollHintRef}
          className="pointer-events-none absolute bottom-7 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-3 sm:bottom-9"
          style={{ opacity: 1 }}
        >
          <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-white/85 [text-shadow:0_1px_8px_rgba(0,0,0,0.45)]">
            Scroll to explore
          </p>
          <motion.div
            className="flex h-9 w-5 items-start justify-center rounded-full border border-white/50 pt-1.5"
            aria-hidden="true"
          >
            <motion.span
              className="block h-1.5 w-1 rounded-full bg-white"
              animate={{ y: [0, 11, 0] }}
              transition={{
                duration: 1.6,
                repeat: Infinity,
                ease: [0.22, 1, 0.36, 1],
              }}
            />
          </motion.div>
          <motion.div
            className="h-4 w-px origin-top bg-white/50"
            animate={{ scaleY: [0.65, 1, 0.65], opacity: [0.4, 1, 0.4] }}
            transition={{
              duration: 1.6,
              repeat: Infinity,
              ease: [0.22, 1, 0.36, 1],
            }}
          />
        </div>

        <div
          className={`pointer-events-none absolute inset-0 z-20 bg-neutral-950 transition-opacity duration-700 ${
            ready ? "opacity-0" : "opacity-100"
          }`}
        />
      </div>
    </section>
  );
}
