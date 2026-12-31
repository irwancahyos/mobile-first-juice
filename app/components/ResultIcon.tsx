"use client";

import { useEffect, useRef } from "react";

export default function ResultIcon() {
  const icon = useRef<SVGSVGElement>(null);

  useEffect(() => {
    if (!icon.current || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const back = icon.current.querySelector<SVGUseElement>(".result-icon-back");
    const overlay = icon.current.querySelector<SVGUseElement>(".result-icon-overlay");
    if (!back || !overlay) return;

    const element = icon.current;
    let backMovement: Animation | undefined;
    let frontMovement: Animation | undefined;
    let blend: Animation | undefined;
    let lastSettings = "";

    const updateAnimation = () => {
      const styles = getComputedStyle(element);
      const rotation = parseFloat(styles.getPropertyValue("--icon-rotation-ms"));
      const pause = parseFloat(styles.getPropertyValue("--icon-pause-ms"));
      const lag = parseFloat(styles.getPropertyValue("--icon-lag-ms")) || 0;
      if (!Number.isFinite(rotation) || !Number.isFinite(pause) || rotation <= 0 || pause < 0) return;
      const settings = `${rotation}:${pause}:${lag}`;
      if (settings === lastSettings) return;
      lastSettings = settings;
      backMovement?.cancel();
      frontMovement?.cancel();
      blend?.cancel();

      const duration = 2 * (rotation + pause);
      const turnEnd = rotation / duration;
      const returnStart = (rotation + pause) / duration;
      const returnEnd = (2 * rotation + pause) / duration;
      const options = { duration, iterations: Infinity };

      const rotationFrames = (delay: number) => {
        const start = delay / duration;
        const frames: Keyframe[] = [];
        if (start > 0) {
          frames.push({ offset: 0, transform: "rotate(0deg)" });
          frames.push({ offset: start, transform: "rotate(0deg)", easing: "ease-in-out" });
        } else {
          frames.push({ offset: 0, transform: "rotate(0deg)", easing: "ease-in-out" });
        }
        frames.push({ offset: (rotation + delay) / duration, transform: "rotate(180deg)" });
        frames.push({ offset: (rotation + pause + delay) / duration, transform: "rotate(180deg)", easing: "ease-in-out" });
        frames.push({ offset: (2 * rotation + pause + delay) / duration, transform: "rotate(0deg)" });
        frames.push({ offset: 1, transform: "rotate(0deg)" });
        return frames;
      };

      const safeLag = Math.min(Math.max(lag, 0), rotation);
      backMovement = back.animate(rotationFrames(safeLag), options);
      frontMovement = overlay.animate(rotationFrames(0), options);
      blend = overlay.animate([
        { offset: 0, opacity: 1 },
        { offset: turnEnd / 2, opacity: 0.9 },
        { offset: turnEnd, opacity: 1 },
        { offset: returnStart, opacity: 1 },
        { offset: (returnStart + returnEnd) / 2, opacity: 0.9 },
        { offset: returnEnd, opacity: 1 },
        { offset: 1, opacity: 1 },
      ], options);
    };

    updateAnimation();
    // Next.js can replace the stylesheet without remounting this component.
    const refresh = process.env.NODE_ENV === "development" ? window.setInterval(updateAnimation, 250) : undefined;
    return () => {
      if (refresh !== undefined) window.clearInterval(refresh);
      backMovement?.cancel();
      frontMovement?.cancel();
      blend?.cancel();
    };
  }, []);

  return (
    <svg ref={icon} className="result-icon" viewBox="0 0 32 32" aria-hidden="true">
      <defs>
        <linearGradient id="result-icon-gradient" x1="2.02368" y1="15.9368" x2="30.1027" y2="15.9368" gradientUnits="userSpaceOnUse">
          <stop stopColor="#FABBFF" />
          <stop offset="0.35" stopColor="#B179FF" />
          <stop offset="0.83" stopColor="#6DDDFF" />
        </linearGradient>
        <path id="result-icon-shape" d="M30.1028 20.5694L30.1028 11.2998C30.1028 9.28009 28.999 7.41341 27.2015 6.40566L18.9645 1.77086C17.1714 0.75886 14.9595 0.75886 13.162 1.77086L4.925 6.40566C3.13189 7.41766 2.02373 9.28009 2.02373 11.2998L2.02373 20.5694C2.02373 22.5892 3.12752 24.4559 4.925 25.4636L13.162 30.1027C14.9551 31.1147 17.167 31.1147 18.9645 30.1027L27.2015 25.4679C28.999 24.4559 30.1028 22.5892 30.1028 20.5694Z" />
      </defs>
      <use className="result-icon-back" href="#result-icon-shape" fill="url(#result-icon-gradient)" />
      <use className="result-icon-overlay" href="#result-icon-shape" fill="#CDAAFF" />
    </svg>
  );
}
