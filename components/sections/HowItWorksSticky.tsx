"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { Compass, FileCheck2, MapPinned, Navigation } from "lucide-react";
import { PROCESS_STEPS, ProcessStep } from "@/lib/constants";

function StepVisualDiagram({ step }: { step: ProcessStep }) {
  if (step.visualMode === "mapping") {
    return (
      <div className="relative h-52 overflow-hidden rounded-xl border border-[#38BDF8]/20 bg-[#060E1B] p-4">
        <div className="bg-aero-grid absolute inset-0 opacity-75" />
        <svg
          viewBox="0 0 400 180"
          className="relative z-10 h-full w-full"
          aria-hidden="true"
        >
          {/* Topographic contour paths */}
          <path
            d="M25,135 Q110,75 200,98 T375,65"
            fill="none"
            stroke="#1E88E5"
            strokeOpacity="0.45"
            strokeWidth="1.5"
          />
          <path
            d="M25,105 Q130,45 220,70 T375,38"
            fill="none"
            stroke="#38BDF8"
            strokeOpacity="0.35"
            strokeWidth="1.2"
          />
          {/* Field polygon boundary */}
          <polygon
            points="75,45 310,32 345,130 95,148"
            fill="rgba(30, 136, 229, 0.14)"
            stroke="#38BDF8"
            strokeWidth="1.8"
            strokeDasharray="6 4"
          />
          {/* Corner RTK pins */}
          {[
            [75, 45],
            [310, 32],
            [345, 130],
            [95, 148],
          ].map(([cx, cy], i) => (
            <g key={i}>
              <circle cx={cx} cy={cy} r="5" fill="#050911" stroke="#38BDF8" strokeWidth="2" />
              <circle cx={cx} cy={cy} r="2" fill="#38BDF8" />
            </g>
          ))}
          {/* Obstacle marker */}
          <circle cx="215" cy="86" r="14" fill="rgba(245, 158, 11, 0.12)" stroke="#F59E0B" strokeWidth="1.3" strokeDasharray="3 3" />
          <circle cx="215" cy="86" r="3" fill="#F59E0B" />
        </svg>
        <div className="absolute right-3 bottom-3 z-20 rounded-md border border-[#38BDF8]/25 bg-[#050911]/90 px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.14em] text-[#9CC7F5]">
          PERÍMETRO & OBSTÁCULOS MAPEADOS
        </div>
      </div>
    );
  }

  if (step.visualMode === "routing") {
    return (
      <div className="relative h-52 overflow-hidden rounded-xl border border-[#38BDF8]/20 bg-[#060E1B] p-4">
        <div className="bg-aero-grid absolute inset-0 opacity-75" />
        <svg
          viewBox="0 0 400 180"
          className="relative z-10 h-full w-full"
          aria-hidden="true"
        >
          <polygon
            points="65,30 335,30 335,150 65,150"
            fill="rgba(16, 38, 68, 0.45)"
            stroke="rgba(56, 189, 248, 0.35)"
            strokeWidth="1.2"
          />
          {/* Autonomous back-and-forth RTK spray swaths */}
          <path
            d="M85,48 H315 V68 H85 V88 H315 V108 H85 V128 H315"
            fill="none"
            stroke="#38BDF8"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="85" cy="48" r="4.5" fill="#10B981" />
          <circle cx="315" cy="128" r="5" fill="#38BDF8" />
        </svg>
        <div className="absolute right-3 bottom-3 z-20 rounded-md border border-[#38BDF8]/25 bg-[#050911]/90 px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.14em] text-[#9CC7F5]">
          MALHA RTK ±2 CM • ZERO SOBREPOSIÇÃO
        </div>
      </div>
    );
  }

  if (step.visualMode === "spraying") {
    return (
      <div className="relative h-52 overflow-hidden rounded-xl border border-[#38BDF8]/20 bg-[#060E1B]">
        <Image
          src="/images/nozzle-atomization.jpg"
          alt="Pulverização de precisão com bicos centrífugos DronePulverização"
          fill
          sizes="(max-width: 1024px) 100vw, 50vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#050911] via-transparent to-transparent" />
        <div className="absolute right-3 bottom-3 rounded-md border border-[#38BDF8]/30 bg-[#050911]/85 px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.14em] text-[#38BDF8]">
          ATOMIZAÇÃO ATIVA & VÓRTICE DESCENDENTE
        </div>
      </div>
    );
  }

  return (
    <div className="relative h-52 overflow-hidden rounded-xl border border-[#38BDF8]/20 bg-[#060E1B] p-5">
      <div className="bg-aero-grid absolute inset-0 opacity-60" />
      <div className="relative z-10 flex h-full flex-col justify-between">
        <div className="flex items-center justify-between border-b border-[#94BEF5]/12 pb-3">
          <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#38BDF8]">
            REGISTRO PÓS-APLICAÇÃO
          </span>
          <span className="rounded bg-[#10B981]/15 px-2 py-0.5 font-mono text-[10px] text-[#34D399]">
            CONCLUÍDO 100%
          </span>
        </div>

        <div className="grid grid-cols-3 gap-3">
          <div className="rounded-lg border border-[#94BEF5]/12 bg-[#0A1525]/90 p-3">
            <p className="font-mono text-[10px] uppercase text-[#7C93AE]">
              Cobertura
            </p>
            <p className="mt-1 font-display text-lg font-bold text-[#F2F6FA] tabular-nums">
              100%
            </p>
          </div>
          <div className="rounded-lg border border-[#94BEF5]/12 bg-[#0A1525]/90 p-3">
            <p className="font-mono text-[10px] uppercase text-[#7C93AE]">
              Desvio Rota
            </p>
            <p className="mt-1 font-display text-lg font-bold text-[#38BDF8] tabular-nums">
              ±2 cm
            </p>
          </div>
          <div className="rounded-lg border border-[#94BEF5]/12 bg-[#0A1525]/90 p-3">
            <p className="font-mono text-[10px] uppercase text-[#7C93AE]">
              Amassamento
            </p>
            <p className="mt-1 font-display text-lg font-bold text-[#F2F6FA] tabular-nums">
              0%
            </p>
          </div>
        </div>

        <p className="font-mono text-[11px] text-[#8DA2BC]">
          Mapa georreferenciado das faixas aplicadas entregue ao produtor.
        </p>
      </div>
    </div>
  );
}

const STEP_ICONS = [MapPinned, Navigation, Compass, FileCheck2];

export function HowItWorksSticky() {
  const [activeIndex, setActiveIndex] = useState(0);
  const stepRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const observers: IntersectionObserver[] = [];

    stepRefs.current.forEach((el, index) => {
      if (!el) return;
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              setActiveIndex(index);
            }
          });
        },
        { rootMargin: "-35% 0px -45% 0px", threshold: 0.1 }
      );
      observer.observe(el);
      observers.push(observer);
    });

    return () => {
      observers.forEach((obs) => obs.disconnect());
    };
  }, []);

  return (
    <section
      id="como-funciona"
      className="relative border-t border-[#94BEF5]/10 bg-[#060B14] py-24 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left Sticky Navigation & Active Status */}
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-28">
              <p className="font-mono text-xs uppercase tracking-[0.22em] text-[#38BDF8]">
                Fluxo Operacional em Campo
              </p>
              <h2 className="mt-3 font-display text-3xl font-bold tracking-[-0.03em] text-[#F2F6FA] sm:text-5xl">
                Do talhão ao relatório final sem dor de cabeça.
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-[#8DA2BC] sm:text-base">
                Cada operação segue um protocolo rigoroso de planejamento,
                calibração microclimática e execução precisa para proteger sua
                lavoura.
              </p>

              <div className="mt-8 space-y-2.5">
                {PROCESS_STEPS.map((step, idx) => {
                  const Icon = STEP_ICONS[idx];
                  const isActive = idx === activeIndex;

                  return (
                    <button
                      key={step.number}
                      type="button"
                      onClick={() => {
                        setActiveIndex(idx);
                        stepRefs.current[idx]?.scrollIntoView({
                          behavior: "smooth",
                          block: "center",
                        });
                      }}
                      className={`flex w-full items-center gap-3.5 rounded-xl border px-4 py-3 text-left transition-all duration-300 ${
                        isActive
                          ? "border-[#38BDF8]/45 bg-[#0C192C] shadow-[0_0_24px_-8px_rgba(56,189,248,0.4)]"
                          : "border-[#94BEF5]/10 bg-[#09111D]/60 hover:border-[#94BEF5]/25"
                      }`}
                    >
                      <div
                        className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border transition-colors ${
                          isActive
                            ? "border-[#38BDF8]/40 bg-[#1E88E5]/20 text-[#38BDF8]"
                            : "border-[#94BEF5]/12 bg-[#0D1625] text-[#6B829E]"
                        }`}
                      >
                        <Icon className="h-4 w-4" />
                      </div>
                      <div className="min-w-0 flex-1">
                        <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#6FAEEB]">
                          Etapa {step.number}
                        </span>
                        <p
                          className={`truncate text-sm font-semibold ${
                            isActive ? "text-[#F2F6FA]" : "text-[#9AB0C7]"
                          }`}
                        >
                          {step.shortTitle}
                        </p>
                      </div>
                      <span
                        className={`h-2 w-2 rounded-full transition-colors ${
                          isActive ? "bg-[#38BDF8]" : "bg-[#1D2D44]"
                        }`}
                      />
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right Scroll-Synchronized Detailed Cards */}
          <div className="space-y-8 lg:col-span-7">
            {PROCESS_STEPS.map((step, idx) => {
              const isActive = idx === activeIndex;
              return (
                <div
                  key={step.number}
                  ref={(el) => {
                    stepRefs.current[idx] = el;
                  }}
                  className={`rounded-2xl border p-6 transition-all duration-500 sm:p-8 ${
                    isActive
                      ? "border-[#38BDF8]/40 bg-[#0A1424]"
                      : "border-[#94BEF5]/12 bg-[#08101C]/80"
                  }`}
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#38BDF8]">
                      {step.code}
                    </span>
                    <span className="font-mono text-2xl font-bold text-[#1E3554] tabular-nums">
                      {step.number}
                    </span>
                  </div>

                  <h3 className="mt-3 font-display text-2xl font-bold tracking-[-0.025em] text-[#F2F6FA] sm:text-3xl">
                    {step.title}
                  </h3>

                  <p className="mt-3 text-sm leading-relaxed text-[#94A8BF] sm:text-base">
                    {step.description}
                  </p>

                  <div className="mt-6">
                    <StepVisualDiagram step={step} />
                  </div>

                  <div className="mt-6 grid grid-cols-1 gap-3 border-t border-[#94BEF5]/10 pt-5 sm:grid-cols-3">
                    {step.parameters.map((param) => (
                      <div
                        key={param.label}
                        className="rounded-xl border border-[#94BEF5]/10 bg-[#060C17] px-3.5 py-2.5"
                      >
                        <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#6B829E]">
                          {param.label}
                        </p>
                        <p className="mt-1 text-xs font-medium text-[#DDE8F4]">
                          {param.value}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

