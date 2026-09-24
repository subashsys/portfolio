"use client";
import React from "react";

export function ScrollRail({ children }: { children: React.ReactNode }) {
  const railRef = React.useRef<HTMLDivElement>(null);
  const [height, setHeight] = React.useState<number>(0);

  React.useLayoutEffect(() => {
    const rail = railRef.current;
    if (!rail) return;

    const measure = () => {
      const kids = Array.from(rail.children) as HTMLElement[];
      const max = kids.reduce((max, kid) => {
        const inner = kid.firstElementChild as HTMLElement | null;
        const h = inner ? inner.offsetHeight : kid.offsetHeight;
        return Math.max(max, h);
      }, 0);
      if (max > 0) setHeight(max);
    };

    measure();

    const observer = new ResizeObserver(measure);
    observer.observe(rail);
    for (const kid of Array.from(rail.children)) observer.observe(kid);
    window.addEventListener("resize", measure);

    return () => {
      observer.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, [children]);

  return (
    <div className="w-full">
      <p className="section-label mb-3 text-right select-none">scroll</p>

      <div className="relative overflow-hidden rounded-md border border-border">
        <div
          ref={railRef}
          className="scroll-rail overflow-y-auto snap-y snap-mandatory scroll-smooth"
          style={{ height: height || "auto" }}
        >
          {React.Children.map(children, (child, i) => (
            <div
              className={`snap-start overflow-hidden ${i !== 0 ? "border-t border-border" : ""}`}
              style={{ height: height || "auto" }}
            >
              {child}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}