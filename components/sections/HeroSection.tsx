"use client";

import React from "react";
import { ArrowDownRight, ArrowUpRight, Compass, Crosshair, Droplets } from "lucide-react";
import { HeroCanvas } from "@/components/canvas/HeroCanvas";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { DRONEX_CONTACT } from "@/lib/constants";

const HEADLINE_LINES = [
  "Pulverização agrícola",
  "com precisão aérea",
  "em Nanuque e região.",
];

export function HeroSection() {
  return (
    <section
      id="topo"
      className="relative flex min-h-screen flex-col justify-between overflow-hidden bg-[#050911] pt-28 pb-10 sm:pt-32 sm:pb-12"
    >
      {/* Subtle atmospheric dawn image texture underneath 3D mesh */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[url('/images/hero-coffee-spray.jpg')] bg-cover bg-center opacity-18 mix-blend-luminosity"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#050911]/85 via-[#050911]/55 to-[#050911]"
      />

      {/* Interactive 3D R3F Topographic Terrain & Drone Spray Scan */}
      <HeroCanvas />

      {/* Left readability radial vignette */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_24%_48%,rgba(5,9,17,0.88)_0%,rgba(5,9,17,0.45)_50%,transparent_80%)]"
      />

      {/* Top technical telemetry strip */}
      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="inline-flex flex-wrap items-center gap-3 rounded-full border border-[#38BDF8]/25 bg-[#08111F]/80 px-3.5 py-1.5 backdrop-blur-md">
          <span className="h-2 w-2 rounded-full bg-[#38BDF8] shadow-[0_0_10px_#38BDF8]" />
          <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#C5D8EE]">
            {DRONEX_CONTACT.coordinates} • BASE NANUQUE - MG
          </span>
          <span className="hidden h-3 w-px bg-[#94BEF5]/20 sm:inline-block" />
          <span className="hidden font-mono text-[11px] uppercase tracking-[0.14em] text-[#38BDF8] sm:inline-block">
            SERVIÇO EXCLUSIVO DE PULVERIZAÇÃO
          </span>
        </div>
      </div>

      {/* Main editorial centerpiece */}
      <div className="relative z-10 mx-auto my-auto w-full max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="max-w-4xl">
          <h1 className="font-display text-4xl font-bold leading-[1.02] tracking-[-0.035em] text-[#F2F6FA] sm:text-6xl lg:text-[4.5rem]">
            {HEADLINE_LINES.map((line, index) => (
              <span key={line} className="block overflow-hidden pb-1">
                <span
                  className={`block animate-mask-reveal ${
                    index === 1 ? "text-[#38BDF8]" : "text-[#F2F6FA]"
                  }`}
                  style={{ animationDelay: `${index * 110}ms` }}
                >
                  {line}
                </span>
              </span>
            ))}
          </h1>

          <p className="mt-6 max-w-2xl text-base leading-relaxed text-[#A3B6CC] sm:text-lg">
            Aplicação aérea em ultra-baixo volume para{" "}
            <strong className="font-semibold text-[#F2F6FA]">
              lavouras de café, pastagens e cultivos de todos os portes
            </strong>
            . Zero amassamento de plantas, economia de até 90% de água e
            entrada imediata mesmo em morros ou após chuvas.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-4">
            <MagneticButton
              href="#orcamento"
              className="group gap-2.5 rounded-xl bg-[#1E88E5] px-6 py-3.5 text-sm font-semibold text-[#F8FBFF] shadow-[0_0_32px_-4px_rgba(30,136,229,0.65)] transition-colors hover:bg-[#38BDF8] hover:text-[#04101E] sm:text-base"
            >
              <span>Solicitar Orçamento no WhatsApp</span>
              <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </MagneticButton>

            <MagneticButton
              href="#como-funciona"
              className="group gap-2 rounded-xl border border-[#94BEF5]/20 bg-[#0A1322]/75 px-5 py-3.5 text-sm font-medium text-[#D6E2F0] backdrop-blur-md transition-colors hover:border-[#38BDF8]/45 hover:bg-[#0F1C32] sm:text-base"
            >
              <span>Ver Operação em Campo</span>
              <ArrowDownRight className="h-4 w-4 text-[#38BDF8] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
            </MagneticButton>
          </div>
        </div>
      </div>

      {/* Bottom HUD strip */}
      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-3 rounded-2xl border border-[#94BEF5]/12 bg-[#070E1A]/80 p-4 backdrop-blur-md sm:grid-cols-3 sm:gap-6">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#38BDF8]/25 bg-[#0C1B30] text-[#38BDF8]">
              <Crosshair className="h-4 w-4" />
            </div>
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#7D94B0]">
                Navegação
              </p>
              <p className="text-xs font-medium text-[#E6EFF8] sm:text-sm">
                Rota RTK centimétrica sem falhas
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#38BDF8]/25 bg-[#0C1B30] text-[#38BDF8]">
              <Droplets className="h-4 w-4" />
            </div>
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#7D94B0]">
                Deposição
              </p>
              <p className="text-xs font-medium text-[#E6EFF8] sm:text-sm">
                Atomização rotativa até o baixeiro
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#38BDF8]/25 bg-[#0C1B30] text-[#38BDF8]">
              <Compass className="h-4 w-4" />
            </div>
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#7D94B0]">
                Atendimento
              </p>
              <p className="text-xs font-medium text-[#E6EFF8] sm:text-sm">
                Pequenos, médios e grandes produtores
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

