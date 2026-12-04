"use client";

import React from "react";
import Image from "next/image";
import { Check, Cpu } from "lucide-react";
import { SpotlightCard } from "@/components/ui/SpotlightCard";
import { BENTO_SERVICES } from "@/lib/constants";

export function BentoServices() {
  return (
    <section
      id="diferenciais"
      className="relative bg-[#050911] py-24 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-14 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#38BDF8]/25 bg-[#0A1525] px-3 py-1">
              <Cpu className="h-3.5 w-3.5 text-[#38BDF8]" />
              <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#A8C8EC]">
                Tecnologia & Qualidade Operacional
              </span>
            </div>

            <h2 className="mt-4 font-display text-3xl font-bold tracking-[-0.03em] text-[#F2F6FA] sm:text-5xl">
              Por que o produtor rural da região escolhe a DronePulverização.
            </h2>
          </div>

          <p className="max-w-md text-sm leading-relaxed text-[#8DA2BC] sm:text-base">
            Foco total na prestação de serviço de pulverização com qualidade,
            pontualidade e cobertura uniforme da copa ao baixeiro.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
          {BENTO_SERVICES.map((item) => {
            const isWide = item.span === "wide";
            return (
              <SpotlightCard
                key={item.id}
                className={isWide ? "lg:col-span-7" : "lg:col-span-5"}
              >
                <div className="flex h-full flex-col">
                  {/* Visual Showcase */}
                  <div className="relative h-56 w-full overflow-hidden border-b border-[#94BEF5]/10 sm:h-64">
                    <Image
                      src={item.image}
                      alt={item.imageAlt}
                      fill
                      sizes="(max-width: 1024px) 100vw, 58vw"
                      className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-t from-[#0A121E] via-[#0A121E]/35 to-transparent"
                    />
                    <span className="absolute top-4 left-4 rounded-md border border-[#38BDF8]/30 bg-[#050911]/80 px-2.5 py-1 font-mono text-[10.5px] uppercase tracking-[0.18em] text-[#38BDF8] backdrop-blur-md">
                      {item.code}
                    </span>
                  </div>

                  {/* Technical Copy */}
                  <div className="flex flex-1 flex-col justify-between p-6 sm:p-7">
                    <div>
                      <p className="font-mono text-xs text-[#6FAEEB]">
                        {item.subtitle}
                      </p>
                      <h3 className="mt-1.5 font-display text-2xl font-bold tracking-[-0.025em] text-[#F2F6FA]">
                        {item.title}
                      </h3>
                      <p className="mt-3 text-sm leading-relaxed text-[#94A8BF]">
                        {item.description}
                      </p>
                    </div>

                    <ul className="mt-6 grid grid-cols-1 gap-2 border-t border-[#94BEF5]/10 pt-5 sm:grid-cols-3">
                      {item.specs.map((spec) => (
                        <li
                          key={spec}
                          className="flex items-start gap-2 text-xs text-[#C7D7E8]"
                        >
                          <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#38BDF8]" />
                          <span>{spec}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </SpotlightCard>
            );
          })}
        </div>
      </div>
    </section>
  );
}

