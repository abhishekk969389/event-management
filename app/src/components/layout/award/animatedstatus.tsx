"use client";

import { useEffect, useRef, useState } from "react";
import type { AwardsPageStat } from "../../../types/event";

interface Props {
  stats?: AwardsPageStat[];
}

export default function AnimatedStats({ stats = [] }: Props) {
  const statsRef = useRef<HTMLDivElement>(null);
  const started = useRef(false);

  const [counts, setCounts] = useState<number[]>(() =>
    stats.map(() => 0)
);

  const parsed = stats.map((s) => {
    const match = (s.value ?? "").match(/^(\d+)(.*)/);

    return {
      ...s,
      target: match ? Number(match[1]) : 0,
      suffix: match ? match[2] : "",
    };
  });

  useEffect(() => {
  
    const el = statsRef.current;
    if (!el || started.current) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;

        started.current = true;
        observer.disconnect();

        const duration = 1200;
        const tick = 20;
        const steps = Math.ceil(duration / tick);
        let step = 0;

        const interval = setInterval(() => {
          step++;

          const progress = Math.min(step / steps, 1);

          setCounts(
            parsed.map((item) => Math.round(item.target * progress))
          );

          if (step >= steps) {
            clearInterval(interval);
          }
        }, tick);
      },
      { threshold: 0.3 }
    );

    observer.observe(el);

    return () => observer.disconnect();
  }, []);

  if (!stats.length) return null;

  return (
    <section ref={statsRef} className="bg-[#d61b58] py-12 mt-8 md:mt-10 lg:mt-14">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 gap-6 text-center text-white lg:grid-cols-4">
          {parsed.map((stat, idx) => (
            <div key={idx} className="space-y-1">
              <p className="text-3xl font-extrabold sm:text-4xl">
                {counts[idx] ?? 0}
                {stat.suffix}
              </p>

              <p className="text-xs uppercase tracking-widest text-pink-200 sm:text-sm">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}