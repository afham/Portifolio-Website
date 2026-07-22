"use client";

import React, { useEffect, useRef } from "react";

interface DotGridBannerProps {
  dotColor?: string;
  circleRadius?: number;
  circleSpacing?: number;
  canvasPadding?: number;
  className?: string;
  children?: React.ReactNode;
}

export const DotGridBanner: React.FC<DotGridBannerProps> = ({
  dotColor = "#888888", // Works well on both dark and light backgrounds
  circleRadius = 1.5,
  circleSpacing = 20,
  canvasPadding = 20,
  className = "",
  children,
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const spaceForOneCircle = 2 * circleRadius + circleSpacing;

    // Track mouse position
    let cursorX = -9999;
    let cursorY = -9999;

    const resizeCanvas = () => {
      // Scale canvas for sharp high-DPI (Retina) displays
      const dpr = window.devicePixelRatio || 1;
      const rect = container.getBoundingClientRect();

      canvas.width = rect.width * dpr;
      canvas.height = rect.height * dpr;

      ctx.scale(dpr, dpr);
    };

    const drawCircle = (x: number, y: number, size: number | null) => {
      ctx.save();
      ctx.translate(x, y);
      ctx.beginPath();
      ctx.arc(
        0,
        0,
        size ? Math.max(size, circleRadius) : circleRadius,
        0,
        Math.PI * 2,
        true,
      );
      ctx.fillStyle = dotColor;
      ctx.fill();
      ctx.closePath();
      ctx.restore();
    };

    const calcRadius = (
      cursorPosX: number,
      cursorPosY: number,
      circleX: number,
      circleY: number,
    ) => {
      if (!isNaN(cursorPosX)) {
        const distanceFromCursor = Math.sqrt(
          (cursorPosX - circleX) ** 2 + (cursorPosY - circleY) ** 2,
        );
        const ringNumber = Math.floor(distanceFromCursor / spaceForOneCircle);
        if (ringNumber < 10) {
          return (10 - ringNumber) / 1.6;
        }
      }
      return null;
    };

    const drawCircles = () => {
      const rect = container.getBoundingClientRect();
      ctx.clearRect(0, 0, rect.width, rect.height);

      const cols = Math.floor((rect.width - canvasPadding) / spaceForOneCircle);
      const rows = Math.floor(
        (rect.height - canvasPadding) / spaceForOneCircle,
      );

      for (let i = 0; i < cols; i++) {
        for (let j = 0; j < rows; j++) {
          const circleX = canvasPadding + i * spaceForOneCircle;
          const circleY = canvasPadding + j * spaceForOneCircle;

          drawCircle(
            circleX,
            circleY,
            calcRadius(cursorX, cursorY, circleX, circleY),
          );
        }
      }
    };

    // Event Handlers
    const handleMouseMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      cursorX = e.clientX - rect.left;
      cursorY = e.clientY - rect.top;
      drawCircles();
    };

    const handleMouseLeave = () => {
      cursorX = -9999;
      cursorY = -9999;
      drawCircles();
    };

    // Resize Observer for fluid responsiveness
    const resizeObserver = new ResizeObserver(() => {
      resizeCanvas();
      drawCircles();
    });

    resizeObserver.observe(container);
    window.addEventListener("mousemove", handleMouseMove);
    canvas.addEventListener("mouseleave", handleMouseLeave);

    // Initial render
    resizeCanvas();
    drawCircles();

    // Cleanup on unmount
    return () => {
      resizeObserver.disconnect();
      window.removeEventListener("mousemove", handleMouseMove);
      canvas.removeEventListener("mouseleave", handleMouseLeave);
    };
  }, [dotColor, circleRadius, circleSpacing, canvasPadding]);

  return (
    <div
      ref={containerRef}
      className={`relative w-full overflow-hidden ${className}`}
    >
      <canvas
        ref={canvasRef}
        className="pointer-events-none absolute inset-0 h-full w-full"
      />
      {/* Content overlay layer */}
      {children && <div className="relative z-10">{children}</div>}
    </div>
  );
};
