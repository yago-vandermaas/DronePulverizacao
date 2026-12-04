"use client";

import React, { useEffect, useState } from "react";
import { ArrowUpRight, Menu, Radio, X } from "lucide-react";
import { BrandLogo } from "@/components/brand/BrandLogo";
import { MagneticButton } from "@/components/ui/MagneticButton";

const NAV_LINKS = [
  { label: "Diferenciais", href: "#diferenciais" },
  { label: "Como Funciona", href: "#como-funciona" },
  { label: "Culturas", href: "#culturas" },
  { label: "Conformidade", href: "#conformidade" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 36);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-4 pt-4 sm:px-6 lg:px-8">
      <div
        className={`mx-auto flex max-w-7xl items-center justify-between rounded-2xl border transition-all duration-300 ${
          scrolled
            ? "border-[#94BEF5]/16 bg-[#070D18]/85 px-4 py-2.5 shadow-[0_12px_40px_-10px_rgba(3,8,18,0.85)] backdrop-blur-xl sm:px-6"
            : "border-[#94BEF5]/10 bg-[#070D18]/55 px-4 py-3 backdrop-blur-md sm:px-6"
        }`}
      >
        <a
          href="#topo"
          aria-label="DronePulverização Soluções Agropecuárias — Início"
          className="focus:outline-none"
        >
          <BrandLogo compact />
        </a>

        <div className="hidden items-center gap-2 rounded-full border border-[#38BDF8]/20 bg-[#0A1626]/80 px-3 py-1 xl:flex">
          <Radio className="h-3.5 w-3.5 text-[#38BDF8]" />
          <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#A9BED6]">
            Nanuque - MG & Região
          </span>
        </div>

        <nav
          aria-label="Navegação principal"
          className="hidden items-center gap-7 lg:flex"
        >
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-[#A3B6CC] transition-colors hover:text-[#F2F6FA]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <MagneticButton
            href="#orcamento"
            className="group gap-2 rounded-xl bg-[#1E88E5] px-4 py-2.5 text-sm font-semibold text-[#F8FBFF] shadow-[0_0_24px_-4px_rgba(30,136,229,0.55)] transition-colors hover:bg-[#38BDF8] hover:text-[#04101E]"
          >
            <span>Orçamento Rápido</span>
            <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </MagneticButton>
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label={mobileOpen ? "Fechar menu" : "Abrir menu"}
          aria-expanded={mobileOpen}
          className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#94BEF5]/15 bg-[#0A1322] text-[#F2F6FA] transition-colors hover:border-[#38BDF8]/40 lg:hidden"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen ? (
        <div className="mx-auto mt-2 max-w-7xl rounded-2xl border border-[#94BEF5]/16 bg-[#070D18]/95 p-5 shadow-2xl backdrop-blur-xl lg:hidden">
          <div className="mb-4 flex items-center gap-2 rounded-lg border border-[#38BDF8]/20 bg-[#0A1626] px-3 py-2">
            <Radio className="h-3.5 w-3.5 text-[#38BDF8]" />
            <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#A9BED6]">
              Base Operacional: Nanuque - MG & Região
            </span>
          </div>

          <nav className="flex flex-col gap-1">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-lg px-3 py-2.5 text-sm font-medium text-[#C8D6E6] transition-colors hover:bg-[#101D30] hover:text-[#F2F6FA]"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <a
            href="#orcamento"
            onClick={() => setMobileOpen(false)}
            className="mt-4 flex w-full items-center justify-center gap-2 rounded-xl bg-[#1E88E5] px-4 py-3 text-sm font-semibold text-[#F8FBFF] transition-colors hover:bg-[#38BDF8] hover:text-[#04101E]"
          >
            <span>Solicitar Orçamento no WhatsApp</span>
            <ArrowUpRight className="h-4 w-4" />
          </a>
        </div>
      ) : null}
    </header>
  );
}

