"use client";

import { useState, useEffect } from "react";

const WHATSAPP_NUMBER = "34972554427";
const WHATSAPP_MSG = encodeURIComponent(
  "Hola, me gustaría reservar una cita. ¿Tenéis disponibilidad esta semana?"
);
const PHONE = "972554427";

// Shared button classes — 70×70, 3px gold border, deep shadow + gold glow on hover
const BTN =
  "w-[73px] h-[73px] md:w-[81px] md:h-[81px] rounded-full bg-[#0A0804] border-[3px] border-[#C9A55A]/70 " +
  "flex items-center justify-center transition-all duration-300 " +
  "shadow-[0_8px_28px_rgba(0,0,0,0.75),0_2px_10px_rgba(201,165,90,0.22)] " +
  "hover:border-[#C9A55A] hover:shadow-[0_8px_32px_rgba(0,0,0,0.8),0_0_22px_rgba(201,165,90,0.55)] hover:scale-110";

export default function WhatsAppFloat() {
  const [visible, setVisible] = useState(false);
  const [tooltip, setTooltip] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setVisible(true), 1800);
    return () => clearTimeout(t);
  }, []);

  return (
    <div
      className={`fixed bottom-3 md:bottom-6 right-4 md:right-5 z-50 flex flex-col items-end gap-[14px] md:gap-[18px] transition-all duration-700 ease-out ${
        visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
      }`}
    >
      {/* Tooltip */}
      {tooltip && (
        <div className="bg-[#080808] border border-[#C9A55A]/20 text-ivory text-[11px] font-sans px-4 py-2.5 mr-1 max-w-[190px] text-right leading-snug pointer-events-none shadow-[0_4px_20px_rgba(0,0,0,0.6)]">
          Respondemos en menos de 2h
          <br />
          <span className="text-[#C9A55A] font-medium">Reserva tu cita ahora</span>
        </div>
      )}

      {/* Phone — solid filled icon */}
      <a
        href={`tel:${PHONE}`}
        aria-label="Llamar al salón"
        title="Llamar al salón"
        className={`${BTN} text-[#C9A55A] hover:bg-[#C9A55A] hover:text-[#080808]`}
      >
        {/* Solid phone icon */}
        <svg viewBox="0 0 24 24" fill="currentColor" className="w-[28px] h-[28px] md:w-[31px] md:h-[31px]">
          <path d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z" />
        </svg>
      </a>

      {/* WhatsApp — solid icon */}
      <a
        href={`https://wa.me/${WHATSAPP_NUMBER}?text=${WHATSAPP_MSG}`}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Reservar por WhatsApp"
        onMouseEnter={() => setTooltip(true)}
        onMouseLeave={() => setTooltip(false)}
        className={`${BTN} text-[#C9A55A] hover:bg-[#C9A55A] hover:text-[#080808]`}
      >
        <svg viewBox="0 0 24 24" fill="currentColor" className="w-[32px] h-[32px] md:w-[36px] md:h-[36px]">
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
        </svg>
      </a>
    </div>
  );
}
