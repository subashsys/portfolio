"use client";
import React from "react";

export function ScrollRail({ children }: { children: React.ReactNode }) {
  return (
    <div className="w-full">
      <p className="section-label mb-3 text-right select-none">
        scroll
      </p>

      <div className="scroll-rail h-203 md:h-[450px] overflow-y-auto overflow-x-hidden snap-y snap-mandatory scroll-smooth">
  {React.Children.map(children, (child, i) => (
    <div
      className={`snap-start md:h-[225px] ${
        i !== 0 ? "border-t border-border" : ""
      }`}
    >
      {child}
    </div>
  ))}
</div>
    </div>
  );
}
