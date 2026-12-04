"use client";

import React, { useMemo, useState } from "react";
import { ArrowUpRight, MessageSquareText, Send, ShieldCheck } from "lucide-react";
import { SITE_CONTACT, REGIONAL_MUNICIPALITIES } from "@/lib/constants";
import { MagneticButton } from "@/components/ui/MagneticButton";

const CROP_OPTIONS = [
  "Café (Arábica / Conilon)",
  "Pastagem / Pecuária",
  "Cana-de-Açúcar",
  "Eucalipto",
  "Milho / Grãos",
  "Fruticultura / Outra cultura",
];

const APPLICATION_TYPES = [
  "Fungicida / Inseticida",
  "Herbicida / Limpeza de Pasto",
  "Adubação Foliar",
  "Dessecação / Maturação",
  "Quero recomendação técnica",
];

export function ContactEstimator() {
  const [name, setName] = useState("");
  const [farmName, setFarmName] = useState("");
  const [city, setCity] = useState("Nanuque - MG");
  const [crop, setCrop] = useState(CROP_OPTIONS[0]);
  const [area, setArea] = useState("");
  const [applicationType, setApplicationType] = useState(APPLICATION_TYPES[0]);

  const formattedMessage = useMemo(() => {
    const producerLine = name.trim() ? name.trim() : "Produtor rural";
    const propertyLine = farmName.trim() ? ` (${farmName.trim()})` : "";
    const areaLine = area.trim()
      ? `${area.trim()} hectares`
      : "A avaliar com a equipe";

    return [
      `Olá, equipe DronePulverização! Gostaria de solicitar informações e orçamento para pulverização agrícola com drone.`,
      ``,
      `• Solicitante: ${producerLine}${propertyLine}`,
      `• Município / Região: ${city.trim() || "Nanuque - MG e região"}`,
      `• Cultura: ${crop}`,
      `• Área estimada: ${areaLine}`,
      `• Objetivo da aplicação: ${applicationType}`,
    ].join("\n");
  }, [name, farmName, city, crop, area, applicationType]);

  const whatsappHref = useMemo(() => {
    return `https://wa.me/${SITE_CONTACT.whatsappNumber}?text=${encodeURIComponent(
      formattedMessage
    )}`;
  }, [formattedMessage]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    window.open(whatsappHref, "_blank", "noopener,noreferrer");
  };

  return (
    <section
      id="orcamento"
      className="relative overflow-hidden border-t border-[#94BEF5]/12 bg-[#050911] py-24 sm:py-28"
    >
      {/* Subtle architectural blue glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-1/2 h-[420px] w-[760px] -translate-x-1/2 rounded-full bg-[#1E88E5]/12 blur-[130px]"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 rounded-3xl border border-[#38BDF8]/20 bg-[#08111F]/95 p-6 shadow-[0_24px_80px_-24px_rgba(30,136,229,0.28)] sm:p-10 lg:grid-cols-12 lg:p-12">
          {/* Left Pitch */}
          <div className="flex flex-col justify-between lg:col-span-5">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full border border-[#38BDF8]/30 bg-[#0B1B31] px-3 py-1 font-mono text-[11px] uppercase tracking-[0.18em] text-[#38BDF8]">
                Atendimento Direto • Nanuque - MG e Região
              </span>

              <h2 className="mt-5 font-display text-3xl font-bold leading-[1.08] tracking-[-0.03em] text-[#F2F6FA] sm:text-4xl">
                Planeje sua próxima pulverização direto no WhatsApp.
              </h2>

              <p className="mt-4 text-sm leading-relaxed text-[#94A8BF] sm:text-base">
                Atendemos produtores de pequeno, médio e grande porte. Preencha
                os dados básicos ao lado para enviarmos sua avaliação técnica e
                disponibilidade de agenda na região.
              </p>

              {/* Live WhatsApp Message Preview */}
              <div className="mt-7 rounded-2xl border border-[#94BEF5]/14 bg-[#050A14] p-4">
                <div className="mb-2.5 flex items-center justify-between border-b border-[#94BEF5]/10 pb-2">
                  <div className="flex items-center gap-2 text-xs font-medium text-[#38BDF8]">
                    <MessageSquareText className="h-3.5 w-3.5" />
                    <span>Prévia da mensagem para WhatsApp</span>
                  </div>
                  <span className="font-mono text-[10px] uppercase tracking-wider text-[#6982A0]">
                    {SITE_CONTACT.whatsappDisplay}
                  </span>
                </div>
                <pre className="whitespace-pre-wrap font-sans text-xs leading-relaxed text-[#B5C6DA]">
                  {formattedMessage}
                </pre>
              </div>
            </div>

            <div className="mt-6 flex items-center gap-2.5 text-xs text-[#8DA2BC]">
              <ShieldCheck className="h-4 w-4 shrink-0 text-[#38BDF8]" />
              <span>
                Para mais informações sobre condições e logística na sua
                propriedade, fale diretamente com nossa equipe técnica.
              </span>
            </div>
          </div>

          {/* Right Smart Form */}
          <form
            onSubmit={handleSubmit}
            className="flex flex-col justify-between gap-5 rounded-2xl border border-[#94BEF5]/12 bg-[#0A1525] p-5 sm:p-7 lg:col-span-7"
          >
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="contact-name"
                  className="mb-1.5 block font-mono text-[11px] uppercase tracking-[0.14em] text-[#8DA2BC]"
                >
                  Seu nome
                </label>
                <input
                  id="contact-name"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Ex.: Carlos Henrique"
                  className="w-full rounded-xl border border-[#94BEF5]/16 bg-[#050B14] px-3.5 py-2.5 text-sm text-[#F2F6FA] placeholder-[#4E637B] outline-none transition-colors focus:border-[#38BDF8]"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-farm"
                  className="mb-1.5 block font-mono text-[11px] uppercase tracking-[0.14em] text-[#8DA2BC]"
                >
                  Propriedade / Fazenda (opcional)
                </label>
                <input
                  id="contact-farm"
                  type="text"
                  value={farmName}
                  onChange={(e) => setFarmName(e.target.value)}
                  placeholder="Ex.: Fazenda Boa Vista"
                  className="w-full rounded-xl border border-[#94BEF5]/16 bg-[#050B14] px-3.5 py-2.5 text-sm text-[#F2F6FA] placeholder-[#4E637B] outline-none transition-colors focus:border-[#38BDF8]"
                />
              </div>
            </div>

            {/* City with quick regional chips */}
            <div>
              <label
                htmlFor="contact-city"
                className="mb-1.5 block font-mono text-[11px] uppercase tracking-[0.14em] text-[#8DA2BC]"
              >
                Município / Localidade
              </label>
              <input
                id="contact-city"
                type="text"
                value={city}
                onChange={(e) => setCity(e.target.value)}
                placeholder="Digite seu município"
                className="w-full rounded-xl border border-[#94BEF5]/16 bg-[#050B14] px-3.5 py-2.5 text-sm text-[#F2F6FA] placeholder-[#4E637B] outline-none transition-colors focus:border-[#38BDF8]"
              />
              <div className="mt-2.5 flex flex-wrap gap-1.5">
                {REGIONAL_MUNICIPALITIES.slice(0, 5).map((muni) => (
                  <button
                    key={muni}
                    type="button"
                    onClick={() => setCity(muni)}
                    className={`rounded-lg border px-2.5 py-1 font-mono text-[10.5px] transition-colors ${
                      city === muni
                        ? "border-[#38BDF8] bg-[#1E88E5]/25 text-[#F2F6FA]"
                        : "border-[#94BEF5]/12 bg-[#060D18] text-[#8DA2BC] hover:border-[#38BDF8]/40"
                    }`}
                  >
                    {muni}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="contact-crop"
                  className="mb-1.5 block font-mono text-[11px] uppercase tracking-[0.14em] text-[#8DA2BC]"
                >
                  Cultura principal
                </label>
                <select
                  id="contact-crop"
                  value={crop}
                  onChange={(e) => setCrop(e.target.value)}
                  className="w-full rounded-xl border border-[#94BEF5]/16 bg-[#050B14] px-3.5 py-2.5 text-sm text-[#F2F6FA] outline-none transition-colors focus:border-[#38BDF8]"
                >
                  {CROP_OPTIONS.map((option) => (
                    <option key={option} value={option} className="bg-[#0A121E]">
                      {option}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor="contact-area"
                  className="mb-1.5 block font-mono text-[11px] uppercase tracking-[0.14em] text-[#8DA2BC]"
                >
                  Área aproximada (hectares)
                </label>
                <input
                  id="contact-area"
                  type="text"
                  value={area}
                  onChange={(e) => setArea(e.target.value)}
                  placeholder="Ex.: 25 ha (ou deixe em branco)"
                  className="w-full rounded-xl border border-[#94BEF5]/16 bg-[#050B14] px-3.5 py-2.5 text-sm text-[#F2F6FA] placeholder-[#4E637B] outline-none transition-colors focus:border-[#38BDF8]"
                />
              </div>
            </div>

            <div>
              <span className="mb-2 block font-mono text-[11px] uppercase tracking-[0.14em] text-[#8DA2BC]">
                Objetivo da pulverização
              </span>
              <div className="flex flex-wrap gap-2">
                {APPLICATION_TYPES.map((type) => (
                  <button
                    key={type}
                    type="button"
                    onClick={() => setApplicationType(type)}
                    className={`rounded-xl border px-3 py-1.5 text-xs font-medium transition-colors ${
                      applicationType === type
                        ? "border-[#38BDF8] bg-[#1E88E5]/25 text-[#F2F6FA]"
                        : "border-[#94BEF5]/12 bg-[#050B14] text-[#95ABC4] hover:border-[#38BDF8]/35"
                    }`}
                  >
                    {type}
                  </button>
                ))}
              </div>
            </div>

            <div className="pt-2">
              <MagneticButton
                type="submit"
                strength={0.18}
                className="group w-full gap-2.5 rounded-xl bg-[#1E88E5] px-6 py-4 text-sm font-semibold text-[#F8FBFF] shadow-[0_0_32px_-4px_rgba(30,136,229,0.65)] transition-colors hover:bg-[#38BDF8] hover:text-[#04101E] sm:text-base"
              >
                <Send className="h-4 w-4" />
                <span>Enviar Solicitação no WhatsApp</span>
                <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </MagneticButton>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}

