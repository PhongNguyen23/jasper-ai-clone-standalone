"use client";

import { useEffect, useRef } from "react";

const MOBILE_BREAKPOINT = 992;

type RiveController = {
  cleanup: () => void;
  resizeDrawingSurfaceToCanvas: () => void;
};

export function HeroRiveCanvas() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const currentArtboardRef = useRef<string | null>(null);
  const riveRef = useRef<RiveController | null>(null);

  useEffect(() => {
    let isDisposed = false;
    let resizeTimer: ReturnType<typeof setTimeout> | undefined;
    let cleanupRive: (() => void) | undefined;

    async function mountRive() {
      const canvas = canvasRef.current;
      if (!canvas || isDisposed) {
        return;
      }

      cleanupRive?.();
      riveRef.current = null;

      const { Alignment, Fit, Layout, Rive } = await import("@rive-app/canvas");
      if (isDisposed || !canvasRef.current) {
        return;
      }

      const artboard =
        window.innerWidth < MOBILE_BREAKPOINT
          ? "home_hero_mobile"
          : "home_hero";

      currentArtboardRef.current = artboard;

      const rive = new Rive({
        src: "/rive/home_hero.riv",
        canvas,
        artboard,
        stateMachines: artboard,
        layout: new Layout({
          fit: Fit.Cover,
          alignment: Alignment.Center,
        }),
        autoplay: true,
        onLoad: () => {
          rive.resizeDrawingSurfaceToCanvas();
        },
      });

      riveRef.current = rive;
      cleanupRive = () => {
        rive.cleanup();
      };
    }

    void mountRive();

    function handleResize() {
      if (resizeTimer) {
        clearTimeout(resizeTimer);
      }

      resizeTimer = setTimeout(() => {
        const nextArtboard =
          window.innerWidth < MOBILE_BREAKPOINT
            ? "home_hero_mobile"
            : "home_hero";

        if (nextArtboard !== currentArtboardRef.current) {
          void mountRive();
          return;
        }

        riveRef.current?.resizeDrawingSurfaceToCanvas();
      }, 120);
    }

    window.addEventListener("resize", handleResize);

    return () => {
      isDisposed = true;
      if (resizeTimer) {
        clearTimeout(resizeTimer);
      }
      window.removeEventListener("resize", handleResize);
      cleanupRive?.();
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="block size-full"
    />
  );
}
