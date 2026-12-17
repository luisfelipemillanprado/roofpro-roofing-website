"use client";

import { useEffect } from "react";

/* share of the remaining distance covered per second: higher settles sooner */
const WHEEL_PACE = 9; /* about 60% in 100ms, settled by 0.6s */
const DRAG_PACE = 60; /* glued to the finger */
const FLING_PACE = 3; /* the long tail after the release: 95% in a second */

/* a fling leaves at the finger's own speed, up to these screens per second: the paint keeps up with it */
const FLING_MAX_SPEED = 6.5;
/* ms: the last stretch of the swipe that tells its speed, and the rest before the release that cancels it */
const FLING_WINDOW = 100;

/* wheel deltas reported in lines (firefox), in px */
const LINE_HEIGHT = 100 / 6;

const root = () => document.documentElement;

/* a dialog or the mobile menu locks the page through the html overflow */
const isLocked = () => getComputedStyle(root()).overflowY === "hidden";

/* pinched in: the gesture pans the zoomed view, which only the browser can do */
const isZoomed = () => (window.visualViewport?.scale ?? 1) > 1.01;

/* true when something under the pointer takes the gesture: an inner scroller with room left, or the map */
const belongsInside = (target: EventTarget | null, dx: number, dy: number) => {
  const sideways = Math.abs(dx) >= Math.abs(dy);
  const delta = sideways ? dx : dy;
  for (let node = target instanceof Element ? target : null; node; node = node.parentElement) {
    if (node === root()) return false;
    if (node.hasAttribute("data-own-gestures")) return true;
    const room = sideways ? node.scrollWidth - node.clientWidth : node.scrollHeight - node.clientHeight;
    if (room < 1) continue;
    const style = getComputedStyle(node);
    if (!/auto|scroll/.test(sideways ? style.overflowX : style.overflowY)) continue;
    const at = sideways ? node.scrollLeft : node.scrollTop;
    if (delta > 0 ? at < room - 1 : at > 0) return true;
  }
  return false;
};

/* moves the page in step with its paint: the wheel glides, the finger drags, the release flings */
export const useSmoothScroll = () => {
  useEffect(() => {
    /* reduced motion keeps the browser's own scroll, untouched */
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let frame = 0; /* 0 while idle */
    let lastTime = 0;
    let position = 0;
    let target = 0;
    let pace = 0;

    const stop = () => {
      cancelAnimationFrame(frame);
      frame = 0;
    };

    const step = (time: number) => {
      /* something else moved the page (a link, the scrollbar, the back button): it wins */
      if (Math.abs(window.scrollY - position) > 2) return stop();
      position = target + (position - target) * Math.exp((-pace * (time - lastTime)) / 1000);
      const settled = Math.abs(target - position) < 0.2;
      if (settled) position = target;
      lastTime = time;
      window.scrollTo({ top: position, behavior: "instant" });
      frame = settled ? 0 : requestAnimationFrame(step);
    };

    const glideBy = (delta: number, nextPace: number) => {
      if (!frame) position = target = window.scrollY;
      target = Math.max(0, Math.min(target + delta, root().scrollHeight - window.innerHeight));
      pace = nextPace;
      if (frame || target === position) return;
      frame = requestAnimationFrame((time) => {
        lastTime = time - 1000 / 60;
        step(time);
      });
    };

    const onWheel = (event: WheelEvent) => {
      /* ctrl + wheel zooms */
      if (event.ctrlKey || event.defaultPrevented || !event.deltaY || isZoomed()) return;
      const unit = [1, LINE_HEIGHT, window.innerHeight][event.deltaMode] ?? 1;
      const dy = event.deltaY * unit;
      if (belongsInside(event.target, event.deltaX * unit, dy)) return;
      event.preventDefault();
      if (!isLocked()) glideBy(dy, WHEEL_PACE);
    };

    let finger = { x: 0, y: 0 };
    let trail: { y: number; time: number }[] = [];
    /* who moves the current gesture; unset until its first move */
    let owner: "page" | "browser" | undefined;

    const onTouchStart = (event: TouchEvent) => {
      /* a standstill first, so flings in a row never add up */
      stop();
      const touch = event.touches[0];
      if (!touch) return;
      finger = { x: touch.clientX, y: touch.clientY };
      trail = [{ y: finger.y, time: event.timeStamp }];
      /* a pinch, a zoomed view and the handles of a text selection stay native */
      const native = event.touches.length > 1 || isZoomed() || getSelection()?.isCollapsed === false;
      owner = native ? "browser" : undefined;
    };

    const onTouchMove = (event: TouchEvent) => {
      const touch = event.touches[0];
      /* a carousel has taken the swipe, or the browser is already scrolling */
      if (event.defaultPrevented || !event.cancelable) owner = "browser";
      if (!touch || owner === "browser") return;
      const dx = finger.x - touch.clientX;
      const dy = finger.y - touch.clientY;
      finger = { x: touch.clientX, y: touch.clientY };
      trail.push({ y: finger.y, time: event.timeStamp });
      owner ??= belongsInside(event.target, dx, dy) ? "browser" : "page";
      if (owner === "browser" || !dy) return;
      event.preventDefault();
      if (!isLocked()) glideBy(dy, DRAG_PACE);
    };

    const onTouchEnd = (event: TouchEvent) => {
      if (owner !== "page" || event.touches.length) return;
      if (event.cancelable) event.preventDefault();
      const last = trail.at(-1);
      const from = trail.find(({ time }) => last && last.time - time <= FLING_WINDOW);
      if (!last || !from || event.timeStamp - last.time > FLING_WINDOW || isLocked()) return;
      const speed = ((from.y - last.y) / Math.max(last.time - from.time, 1)) * 1000;
      const ceiling = window.innerHeight * FLING_MAX_SPEED;
      /* from where the page is, not from the target: a distance of speed / pace starts at that very speed */
      target = position;
      glideBy(Math.max(-ceiling, Math.min(speed, ceiling)) / FLING_PACE, FLING_PACE);
    };

    const listeners = new AbortController();
    const { signal } = listeners;
    const active = { passive: false, signal };
    window.addEventListener("wheel", onWheel, active);
    window.addEventListener("touchstart", onTouchStart, { passive: true, signal });
    window.addEventListener("touchmove", onTouchMove, active);
    window.addEventListener("touchend", onTouchEnd, active);
    /* a press or a key (a link, page down) takes over from the glide in flight */
    window.addEventListener("pointerdown", stop, { signal });
    window.addEventListener("keydown", stop, { signal });

    return () => {
      stop();
      listeners.abort();
    };
  }, []);
};
