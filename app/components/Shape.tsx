"use client";

import { useLayoutEffect, useRef } from "react";
import lottie, { type AnimationItem } from "lottie-web";

function extendTexture(image: HTMLImageElement): HTMLCanvasElement | null {
  const surface = document.createElement("canvas");
  surface.width = image.naturalWidth;
  surface.height = image.naturalHeight;
  const context = surface.getContext("2d", { willReadFrequently: true });
  if (!context) return null;
  context.drawImage(image, 0, 0);

  // Extend the image's edge colours so its transparent outline does not clip the Lottie mask.
  const pixels = context.getImageData(0, 0, surface.width, surface.height);
  const { data, width, height } = pixels;
  const queue = new Int32Array(width * height);
  const visited = new Uint8Array(width * height);
  let head = 0;
  let tail = 0;
  for (let i = 0; i < visited.length; i++) {
    if (data[i * 4 + 3] >= 250) {
      visited[i] = 1;
      queue[tail++] = i;
    }
  }
  if (!tail) return null;
  while (head < tail) {
    const current = queue[head++];
    const x = current % width;
    const y = Math.floor(current / width);
    for (const next of [x > 0 ? current - 1 : -1, x + 1 < width ? current + 1 : -1, y > 0 ? current - width : -1, y + 1 < height ? current + width : -1]) {
      if (next < 0 || visited[next]) continue;
      visited[next] = 1;
      data[next * 4] = data[current * 4];
      data[next * 4 + 1] = data[current * 4 + 1];
      data[next * 4 + 2] = data[current * 4 + 2];
      data[next * 4 + 3] = 255;
      queue[tail++] = next;
    }
  }
  context.putImageData(pixels, 0, 0);
  return surface;
}

let maskContainer: HTMLDivElement | null = null;
let maskAnimation: AnimationItem | null = null;
let maskReducedMotion = false;
let textureSurface: HTMLCanvasElement | null = null;
let textureLoading = false;
const listeners = new Set<() => void>();

function notify() {
  listeners.forEach((listener) => listener());
}

function ensureResources() {
  if (!maskContainer) {
    maskContainer = document.createElement("div");
    maskContainer.style.cssText = "position:fixed;left:-10000px;top:0;width:650px;height:650px;visibility:hidden;pointer-events:none";
    document.body.appendChild(maskContainer);
    maskReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const animation = lottie.loadAnimation({
      container: maskContainer,
      renderer: "canvas",
      rendererSettings: { clearCanvas: true },
      loop: !maskReducedMotion,
      autoplay: !maskReducedMotion,
      path: "/assets/JB2G_Lottie.json",
    });
    maskAnimation = animation;
    animation.addEventListener("drawnFrame", notify);
    if (maskReducedMotion) {
      animation.addEventListener("DOMLoaded", () => {
        animation.goToAndStop(0, true);
        notify();
      });
    }
  }
  if (!textureLoading && !textureSurface) {
    textureLoading = true;
    const texture = new Image();
    texture.onload = () => {
      textureSurface = extendTexture(texture);
      textureLoading = false;
      notify();
    };
    texture.src = "/assets/figma-shape.png";
  }
}

export default function Shape({ className = "" }: { className?: string }) {
  const output = useRef<HTMLCanvasElement>(null);

  useLayoutEffect(() => {
    const canvas = output.current;
    if (!canvas) return;
    const context = canvas.getContext("2d");
    if (!context) return;

    let disposed = false;
    const draw = () => {
      if (disposed) return;
      const mask = maskContainer?.querySelector("canvas");
      if (!mask || !textureSurface) return;
      context.clearRect(0, 0, canvas.width, canvas.height);
      context.globalCompositeOperation = "source-over";
      context.drawImage(mask, 0, 0, canvas.width, canvas.height);
      context.globalCompositeOperation = "source-in";
      const scale = Math.min(canvas.width / textureSurface.width, canvas.height / textureSurface.height);
      const width = textureSurface.width * scale;
      const height = textureSurface.height * scale;
      context.drawImage(textureSurface, (canvas.width - width) / 2, (canvas.height - height) / 2, width, height);
      context.globalCompositeOperation = "source-over";
    };

    ensureResources();
    draw();
    listeners.add(draw);
    if (maskAnimation && !maskReducedMotion && maskAnimation.isPaused) maskAnimation.play();

    return () => {
      disposed = true;
      listeners.delete(draw);
      if (listeners.size === 0 && maskAnimation && !maskReducedMotion) maskAnimation.pause();
    };
  }, []);

  return (
    <div className={`shape ${className}`} aria-hidden="true">
      <canvas ref={output} className="shape-source" width={650} height={650} />
    </div>
  );
}
