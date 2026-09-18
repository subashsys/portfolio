"use client"
import React from "react";

export function ScrollRail({
  children,
  mobileHeight = 260,
  desktopHeight = 200,
}: {
  children: React.ReactNode;
  mobileHeight?: number;
  desktopHeight?: number;
}) {
  return (
    <div className="w-full">
      <p className="text-xs text-muted-foreground mb-2 text-right select-none">
        scroll
      </p>

      <div className="relative border border-border overflow-hidden">
        <div
          className="scroll-rail overflow-y-auto snap-y snap-mandatory scroll-smooth"
          style={{ height: mobileHeight }}
        >
          {React.Children.map(children, (child) => (
            <div className="snap-start" style={{ height: mobileHeight }}>
              {child}
            </div>
          ))}
        </div>
      </div>

      <style jsx>{`
        @media (min-width: 768px) {
          .scroll-rail,
          .scroll-rail > div {
            height: ${desktopHeight}px !important;
          }
        }
      `}</style>
    </div>
  );
}