"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { IMPACT_METRICS } from "@/lib/constants";

gsap.registerPlugin(ScrollTrigger);

export function ImpactMetrics() {
  const sectionRef = useRef<HTMLElement>(null);
  const numberRefs = useRef<(HTMLSpanElement | null)[]>([]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      IMPACT_METRICS.forEach((metric, idx) => {
        const el = numberRefs.current[idx];
        if (!el) return;

        const counter = { val: 0 };
        gsap.to(counter, {
          val: metric.value,
          duration: 1.45,
          ease: "power3.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 80%",
            once: true,
          },
          onUpdate: () => {
            el.textContent = `${metric.prefix ?? ""}${Math.round(counter.val)}${metric.suffix}`;
          },
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      aria-label="Indicadores técnicos de eficiência"
      className="relative border-y border-[#94BEF5]/10 bg-[#060B14] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-12 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.22em] text-[#38BDF8]">
              Eficiência Agronômica Comprovada
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-[-0.03em] text-[#F2F6FA] sm:text-4xl">
              Engenharia de aplicação em cada hectare.
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#8DA2BC]">
            Parâmetros consolidados da pulverização aérea com drones frente aos
            métodos convencionais de trator ou aplicação costal.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {IMPACT_METRICS.map((metric, idx) => (
            <div
              key={metric.id}
              className="group relative flex flex-col justify-between rounded-2xl border border-[#94BEF5]/12 bg-[#0A121E] p-6 transition-colors duration-300 hover:border-[#38BDF8]/35"
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#38BDF8]">
                    {metric.code}
                  </span>
                  <span className="h-1.5 w-1.5 rounded-full bg-[#38BDF8]/70 transition-transform duration-300 group-hover:scale-150" />
                </div>

                <div className="mt-5 font-display text-4xl font-bold tracking-[-0.03em] text-[#F2F6FA] tabular-nums sm:text-5xl">
                  <span
                    ref={(el) => {
                      numberRefs.current[idx] = el;
                    }}
                  >
                    {metric.prefix ?? ""}
                    {metric.value}
                    {metric.suffix}
                  </span>
                </div>

                <h3 className="mt-3 text-base font-semibold text-[#E2ECF7]">
                  {metric.label}
                </h3>
              </div>

              <p className="mt-3 text-sm leading-relaxed text-[#8DA2BC]">
                {metric.detail}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

