"use client";

import React, { useState } from "react";
import Image from "next/image";
import { ArrowUpRight, CheckCircle2, ShieldCheck, Sprout } from "lucide-react";
import { COMPLIANCE_PILLARS, CROPS_LIST } from "@/lib/constants";
import { SpotlightCard } from "@/components/ui/SpotlightCard";

export function CropsAndCompliance() {
  const [selectedCropId, setSelectedCropId] = useState(CROPS_LIST[0].id);
  const activeCrop =
    CROPS_LIST.find((crop) => crop.id === selectedCropId) ?? CROPS_LIST[0];

  return (
    <>
      {/* Crops Interactive Showcase */}
      <section
        id="culturas"
        className="relative border-t border-[#94BEF5]/10 bg-[#050911] py-24 sm:py-28"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-12 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#38BDF8]/25 bg-[#0A1525] px-3 py-1">
                <Sprout className="h-3.5 w-3.5 text-[#38BDF8]" />
                <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#A8C8EC]">
                  Lavouras Atendidas na Região
                </span>
              </div>

              <h2 className="mt-4 font-display text-3xl font-bold tracking-[-0.03em] text-[#F2F6FA] sm:text-5xl">
                Forte atuação em café e nas principais culturas do Vale.
              </h2>
            </div>

            <p className="max-w-md text-sm leading-relaxed text-[#8DA2BC] sm:text-base">
              Atendemos produtores de todos os portes em Nanuque - MG e cidades
              vizinhas. Entre em contato para avaliarmos o manejo da sua área.
            </p>
          </div>

          {/* Crop Selector Pills */}
          <div
            role="tablist"
            aria-label="Selecione uma cultura"
            className="mb-8 flex flex-wrap gap-2.5"
          >
            {CROPS_LIST.map((crop) => {
              const isSelected = crop.id === activeCrop.id;
              return (
                <button
                  key={crop.id}
                  role="tab"
                  aria-selected={isSelected}
                  type="button"
                  onClick={() => setSelectedCropId(crop.id)}
                  className={`inline-flex items-center gap-2 rounded-xl border px-4 py-2.5 text-sm font-medium transition-all duration-200 ${
                    isSelected
                      ? "border-[#38BDF8] bg-[#1E88E5]/20 text-[#F2F6FA] shadow-[0_0_24px_-6px_rgba(56,189,248,0.5)]"
                      : "border-[#94BEF5]/14 bg-[#0A121E] text-[#8DA2BC] hover:border-[#38BDF8]/35 hover:text-[#F2F6FA]"
                  }`}
                >
                  <span>{crop.name}</span>
                  {crop.highlight ? (
                    <span className="rounded bg-[#38BDF8]/20 px-1.5 py-0.5 font-mono text-[10px] uppercase tracking-wider text-[#38BDF8]">
                      Principal
                    </span>
                  ) : null}
                </button>
              );
            })}
          </div>

          {/* Active Crop Stage */}
          <div className="grid overflow-hidden rounded-3xl border border-[#94BEF5]/14 bg-[#0A121E] lg:grid-cols-12">
            <div className="relative min-h-[280px] overflow-hidden lg:col-span-6 lg:min-h-[440px]">
              <Image
                key={activeCrop.id}
                src={activeCrop.image}
                alt={activeCrop.imageAlt}
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover transition-transform duration-700"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#0A121E] via-[#0A121E]/25 to-transparent lg:bg-gradient-to-r lg:from-transparent lg:via-transparent lg:to-[#0A121E]"
              />
              <div className="absolute top-5 left-5 rounded-lg border border-[#38BDF8]/35 bg-[#050911]/85 px-3 py-1.5 backdrop-blur-md">
                <span className="font-mono text-[10.5px] uppercase tracking-[0.18em] text-[#38BDF8]">
                  {activeCrop.tag}
                </span>
              </div>
            </div>

            <div className="flex flex-col justify-between p-7 sm:p-10 lg:col-span-6">
              <div>
                <h3 className="font-display text-2xl font-bold tracking-[-0.025em] text-[#F2F6FA] sm:text-3xl">
                  {activeCrop.headline}
                </h3>
                <p className="mt-4 text-sm leading-relaxed text-[#94A8BF] sm:text-base">
                  {activeCrop.description}
                </p>

                <div className="mt-7">
                  <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#6FAEEB]">
                    Aplicações frequentes nesta cultura
                  </p>
                  <ul className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                    {activeCrop.targets.map((target) => (
                      <li
                        key={target}
                        className="flex items-start gap-2.5 rounded-xl border border-[#94BEF5]/10 bg-[#070E19] px-3.5 py-2.5 text-xs text-[#D3E0EE] sm:text-sm"
                      >
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#38BDF8]" />
                        <span>{target}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="mt-8 flex flex-col gap-4 border-t border-[#94BEF5]/12 pt-6 sm:flex-row sm:items-center sm:justify-between">
                <p className="text-xs font-medium text-[#A8C8EC] sm:max-w-xs">
                  {activeCrop.operationalGain}
                </p>
                <a
                  href="#orcamento"
                  className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-[#1E88E5] px-4 py-2.5 text-xs font-semibold uppercase tracking-wider text-[#F8FBFF] transition-colors hover:bg-[#38BDF8] hover:text-[#04101E]"
                >
                  <span>Consultar para minha área</span>
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Quality Protocol & Operational Compliance (Replacing Testimonials cleanly) */}
      <section
        id="conformidade"
        className="relative border-t border-[#94BEF5]/10 bg-[#060B14] py-24 sm:py-28"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-12 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#38BDF8]/25 bg-[#0A1525] px-3 py-1">
                <ShieldCheck className="h-3.5 w-3.5 text-[#38BDF8]" />
                <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#A8C8EC]">
                  Compromisso Técnico & Segurança Jurídica
                </span>
              </div>

              <h2 className="mt-4 font-display text-3xl font-bold tracking-[-0.03em] text-[#F2F6FA] sm:text-5xl">
                Padrão operacional rigoroso do primeiro ao último voo.
              </h2>
            </div>

            <p className="max-w-md text-sm leading-relaxed text-[#8DA2BC] sm:text-base">
              Segurança agronômica, responsabilidade ambiental e conformidade
              legal em todas as propriedades atendidas.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-4">
            {COMPLIANCE_PILLARS.map((pillar) => (
              <SpotlightCard key={pillar.code} className="h-full">
                <div className="flex h-full flex-col justify-between p-6">
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-[11px] font-semibold tracking-[0.16em] text-[#38BDF8]">
                        {pillar.code}
                      </span>
                      <ShieldCheck className="h-4 w-4 text-[#38BDF8]/70" />
                    </div>

                    <h3 className="mt-4 font-display text-xl font-bold tracking-[-0.02em] text-[#F2F6FA]">
                      {pillar.title}
                    </h3>

                    <p className="mt-1.5 font-mono text-[10.5px] uppercase tracking-[0.14em] text-[#6FAEEB]">
                      {pillar.authority}
                    </p>

                    <p className="mt-4 text-sm leading-relaxed text-[#8DA2BC]">
                      {pillar.description}
                    </p>
                  </div>

                  <div className="mt-6 border-t border-[#94BEF5]/10 pt-3 font-mono text-[10.5px] uppercase tracking-[0.14em] text-[#6982A0]">
                    Protocolo Padrão DronePulverização
                  </div>
                </div>
              </SpotlightCard>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

