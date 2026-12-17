"use client";

import { useEffect } from "react";

/* share of the remaining distance covered per second: higher settles sooner */
const WHEEL_PACE = 9; /* about 60% in 100ms, settled by 0.6s */
const DRAG_PACE = 60; /* glued to the finger */
const FLING_PACE = 4.5; /* the long tail after the release */

/* a fling grows faster than the finger, up to this many screens: the ceiling that lets the paint keep up */
const FLING_POWER = 1.7;
const FLING_MAX_SCREENS = 1.5;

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
    let velocity = 0; /* px in the last frame */

    const stop = () => {
      cancelAnimationFrame(frame);
      frame = velocity = 0;
    };

    const step = (time: number) => {
      /* something else moved the page (a link, the scrollbar, the back button): it wins */
      if (Math.abs(window.scrollY - position) > 2) return stop();
      const previous = position;
      position = target + (position - target) * Math.exp((-pace * (time - lastTime)) / 1000);
      const settled = Math.abs(target - position) < 0.05;
      if (settled) position = target;
      lastTime = time;
      velocity = settled ? 0 : position - previous;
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
    /* who moves the current gesture; unset until its first move */
    let owner: "page" | "browser" | undefined;

    const onTouchStart = (event: TouchEvent) => {
      /* a standstill first, so flings in a row never add up */
      stop();
      const touch = event.touches[0];
      if (!touch) return;
      finger = { x: touch.clientX, y: touch.clientY };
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
      owner ??= belongsInside(event.target, dx, dy) ? "browser" : "page";
      if (owner === "browser" || !dy) return;
      event.preventDefault();
      if (!isLocked()) glideBy(dy, DRAG_PACE);
    };

    const onTouchEnd = (event: TouchEvent) => {
      if (owner !== "page" || event.touches.length || !velocity) return;
      if (event.cancelable) event.preventDefault();
      const reach = Math.min(Math.abs(velocity) ** FLING_POWER, window.innerHeight * FLING_MAX_SCREENS);
      glideBy(Math.sign(velocity) * reach, FLING_PACE);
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
