"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import type { GlobalPresenceStat, GlobalPresenceVariant } from "../../../types/event";

export default function GlobalPresenceSection({ data }: { data: GlobalPresenceVariant }) {
    const [isVisible, setIsVisible] = useState(false);
    const sectionRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const el = sectionRef.current;
        if (!el) return;
        const observer = new IntersectionObserver(
            ([entry]) => { if (entry.isIntersecting) { setIsVisible(true); observer.disconnect(); } },
            { threshold: 0.1 }
        );
        observer.observe(el);
        return () => observer.disconnect();
    }, []);

    return (
        <section ref={sectionRef} className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 mt-8 md:mt-10 lg:mt-14">
            <div className="grid gap-10 lg:grid-cols-2 lg:items-center">
                <div className={`space-y-8 transition-all duration-1000 ${isVisible ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-10"}`}>
                    {data.description && (
                        <p className="text-sm sm:text-base text-slate-500 leading-7">
                            {data.description}
                        </p>
                    )}

                    <div className="grid gap-4 sm:grid-cols-2">
                        {data.stats?.map((stat: GlobalPresenceStat, idx: number) => (
                            <div key={idx} className="rounded-[2rem] border border-[#f4d4e1] bg-white p-6 shadow-sm">
                                <p className="text-3xl font-extrabold text-slate-900">{stat.value}</p>
                                <p className="mt-2 text-sm uppercase tracking-[0.1em] text-[#d61b58]">{stat.label}</p>
                            </div>
                        ))}
                    </div>
                </div>

                <div className={`rounded-[2rem] overflow-hidden shadow-xl shadow-[#d61b58]/10 transition-all duration-1000 ${isVisible ? "opacity-100 translate-x-0" : "opacity-0 translate-x-10"}`}>
                    {data.worldImage && (
                        <Image
                            src={data.worldImage}
                            alt={data.worldImageAlt ?? "Global events gallery"}
                            width={1200}
                            height={800}
                            className="h-full w-full object-cover"
                        />
                    )}
                </div>
            </div>
        </section>
    );
}
