import React from "react";
import { ArrowUpRight, Mail, MapPin, Phone, ShieldCheck } from "lucide-react";
import { DroneXLogo } from "@/components/brand/DroneXLogo";
import { DRONEX_CONTACT, REGIONAL_MUNICIPALITIES } from "@/lib/constants";

export function Footer() {
  const whatsappUrl = `https://wa.me/${DRONEX_CONTACT.whatsappNumber}?text=${encodeURIComponent(
    "Olá, equipe DroneX! Gostaria de informações sobre pulverização agrícola com drones na minha propriedade."
  )}`;

  return (
    <footer className="relative border-t border-[#94BEF5]/12 bg-[#04080F] pt-16 pb-10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <DroneXLogo showSubtext />
            <p className="mt-5 max-w-md text-sm leading-relaxed text-[#8DA2BC]">
              Prestação especializada de serviços de pulverização agrícola com
              drones de alta precisão. Atuando em Nanuque - MG e toda a região
              para produtores de pequeno, médio e grande porte.
            </p>
            <div className="mt-6 inline-flex items-center gap-2 rounded-lg border border-[#38BDF8]/20 bg-[#0A1525] px-3.5 py-2">
              <ShieldCheck className="h-4 w-4 text-[#38BDF8]" />
              <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#C8D9EC]">
                Operação em conformidade ANAC • DECEA • MAPA
              </span>
            </div>
          </div>

          <div className="lg:col-span-4">
            <h3 className="font-mono text-xs uppercase tracking-[0.2em] text-[#38BDF8]">
              Área de Cobertura
            </h3>
            <p className="mt-3 text-sm text-[#8DA2BC]">
              {DRONEX_CONTACT.regionCoverage}
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              {REGIONAL_MUNICIPALITIES.map((city) => (
                <span
                  key={city}
                  className="rounded-md border border-[#94BEF5]/12 bg-[#091220] px-2.5 py-1 font-mono text-[11px] text-[#9FB3CA]"
                >
                  {city}
                </span>
              ))}
            </div>
          </div>

          <div className="lg:col-span-3">
            <h3 className="font-mono text-xs uppercase tracking-[0.2em] text-[#38BDF8]">
              Canais Diretos
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-[#C6D5E6]">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#38BDF8]" />
                <span>{DRONEX_CONTACT.cityBase}</span>
              </li>
              <li>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 transition-colors hover:text-[#38BDF8]"
                >
                  <Phone className="h-4 w-4 shrink-0 text-[#38BDF8]" />
                  <span>WhatsApp: {DRONEX_CONTACT.whatsappDisplay}</span>
                  <ArrowUpRight className="h-3.5 w-3.5 opacity-70" />
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${DRONEX_CONTACT.email}`}
                  className="inline-flex items-center gap-2.5 transition-colors hover:text-[#38BDF8]"
                >
                  <Mail className="h-4 w-4 shrink-0 text-[#38BDF8]" />
                  <span>{DRONEX_CONTACT.email}</span>
                </a>
              </li>
              <li className="font-mono text-xs text-[#6B829E]">
                Instagram: {DRONEX_CONTACT.instagram}
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-3 border-t border-[#94BEF5]/10 pt-6 text-xs text-[#6B829E] sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {DRONEX_CONTACT.company}. Serviço
            exclusivo de pulverização agrícola com drones.
          </p>
          <p className="font-mono text-[11px] tracking-[0.12em]">
            {DRONEX_CONTACT.coordinates} • NANUQUE / MINAS GERAIS
          </p>
        </div>
      </div>
    </footer>
  );
}

