"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, Phone } from "lucide-react";

const EASE = [0.22, 1, 0.36, 1] as const;
const WHATSAPP = "34972554427";
const WHATSAPP_MSG = encodeURIComponent(
  "Hola, tengo una pregunta sobre vuestros servicios de extensiones de pelo."
);

const faqSections = [
  {
    category: "Extensiones de Pelo",
    items: [
      {
        q: "¿Cuánto tiempo duran las extensiones de pelo natural?",
        a: "Las extensiones de queratina duran entre 3 y 4 meses con mantenimiento adecuado. Las Tape-In (adhesivas) requieren revisión cada 6-8 semanas. Las Nano Rings pueden durar hasta 4-5 meses. Trabajamos exclusivamente con cabello Remy 100% natural de máxima calidad, lo que garantiza su reutilización varias veces.",
      },
      {
        q: "¿Las extensiones dañan mi cabello natural?",
        a: "No, siempre que sean colocadas por profesionales como las estilistas de Tentacion. Realizamos un diagnóstico capilar previo gratuito para recomendar la técnica más adecuada según la densidad y textura de tu cabello. La aplicación profesional combinada con nuestros productos certificados garantiza la máxima protección capilar.",
      },
      {
        q: "¿Cuál es la diferencia entre Tape-In, Queratina y Nano Rings?",
        a: "Las Tape-In son extensiones adhesivas, rápidas de aplicar (2-3h) y reutilizables. Las de Queratina utilizan fusión mechón a mechón con queratina caliente — duran más (3-4 meses) y resultan completamente indetectables. Los Nano Rings no usan calor ni adhesivos, son ideales para cabello fino o sensible. Nuestras especialistas te recomendarán la técnica perfecta en tu consulta gratuita.",
      },
      {
        q: "¿Puedo nadar, teñir o planchar con extensiones?",
        a: "Sí, con los cuidados adecuados. Las extensiones de pelo natural se comportan igual que tu cabello natural. Puedes plancharlas, rizarlas y teñirlas (con precaución). Para nadar, recomendamos recogerse el cabello y aplicar protector UV. Te facilitamos una guía completa de cuidados post-aplicación.",
      },
      {
        q: "¿Cómo es el proceso de retirada de las extensiones?",
        a: "La retirada es un servicio que realizamos en el salón con productos específicos. Para las Tape-In usamos un disolvente adhesivo especial. Para queratina, una herramienta de fusión y producto removedor. Para Nano Rings, simplemente abrimos los anillos con alicates especiales. El proceso es cómodo y no daña el cabello natural.",
      },
    ],
  },
  {
    category: "Precios y Reservas",
    items: [
      {
        q: "¿Cuánto cuestan las extensiones de pelo en Tentacion?",
        a: "Los precios varían según la técnica y la cantidad de cabello necesaria. Las Tape-In empiezan desde €180, la Queratina desde €250 y los Nano Rings desde €220. Para un presupuesto exacto y personalizado, ofrecemos una consulta gratuita sin compromiso donde evaluamos tu cabello y tus objetivos.",
      },
      {
        q: "¿Cómo reservo mi cita en el salón?",
        a: "La forma más rápida es a través de WhatsApp: haz clic en cualquier botón de reserva de la web y serás redirigida directamente a nuestro chat. También puedes llamarnos al 972 55 44 27. Recomendamos reservar con al menos 2-3 días de antelación para garantizar disponibilidad.",
      },
      {
        q: "¿La consulta de diagnóstico capilar es realmente gratuita?",
        a: "Sí, la valoración previa es completamente gratuita y sin compromiso. Nuestras estilistas evaluarán la textura, densidad y estado de tu cabello, te explicarán las opciones disponibles y te presentarán un presupuesto personalizado. Esta consulta no implica ninguna obligación de reservar el servicio.",
      },
      {
        q: "¿Qué incluye el precio de las extensiones?",
        a: "El precio incluye la colocación profesional, el cabello Remy natural de alta calidad, el diagnóstico previo y las instrucciones de cuidado post-aplicación. El mantenimiento periódico (reposicionado o retirada) se presupuesta por separado en función de las necesidades.",
      },
    ],
  },
  {
    category: "Sobre el Salón",
    items: [
      {
        q: "¿Dónde está ubicado el salón Tentacion Extensions?",
        a: "Estamos en Carrer Major, 116, 17700 La Jonquera, Girona. A 5 minutos de la frontera con Francia y con fácil acceso desde la AP-7 (salida La Jonquera). Atendemos a clientas de toda la provincia de Girona, Figueres, Roses, Cadaqués y también a clientas internacionales procedentes de Francia.",
      },
      {
        q: "¿Cuál es el horario del salón?",
        a: "Nuestro horario es: Lunes a viernes de 09:00 a 18:00 horas. Sábado de 09:00 a 14:00 horas. Domingos y festivos cerrado. Para citas fuera de horario en fechas especiales, consúltanos por WhatsApp.",
      },
      {
        q: "¿Atendéis a clientas que vienen de Francia?",
        a: "¡Por supuesto! Recibimos clientas de toda la región francesa cercana: Perpignan, Narbona, Montpellier y más. La Jonquera está a solo 5 minutos de la frontera. Podemos comunicarnos en español, francés e inglés. El precio y la calidad hacen que muchas clientas francesas prefieran venir a nuestro salón.",
      },
      {
        q: "¿Ofrecéis servicios además de extensiones de pelo?",
        a: "Sí. Además de extensiones (Tape-In, Queratina, Nano Rings), ofrecemos: Botox Capilar, Alisado Profesional, Tratamientos de nutrición y reparación, Coloración Premium, Balayage, Corte de Mujer y Peinados para eventos y bodas. Consulta la sección de servicios para todos los detalles.",
      },
    ],
  },
];

function FAQItem({ q, a, index }: { q: string; a: string; index: number }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="border-b border-ivory/[0.07] last:border-b-0">
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-start justify-between py-6 text-left gap-6 group"
      >
        <span
          className="font-cormorant font-light text-ivory/85 group-hover:text-ivory transition-colors duration-200 leading-tight"
          style={{ fontSize: "clamp(1rem, 2vw, 1.2rem)" }}
        >
          {q}
        </span>
        <motion.span
          animate={{ rotate: open ? 180 : 0 }}
          transition={{ duration: 0.35, ease: EASE }}
          className="shrink-0 text-gold/60 mt-1"
        >
          <ChevronDown size={18} strokeWidth={1.5} />
        </motion.span>
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            key="answer"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.4, ease: EASE }}
            className="overflow-hidden"
          >
            <p className="pb-6 text-[14px] font-sans text-ivory/50 leading-relaxed max-w-2xl">
              {a}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function FAQPage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-luxury pt-36 pb-20 grain">
        <div className="max-w-[900px] mx-auto px-6 lg:px-14">
          <p className="section-label mb-6">Preguntas Frecuentes</p>
          <h1
            className="font-cormorant font-light text-ivory leading-[0.88]"
            style={{ fontSize: "clamp(3rem, 8vw, 6rem)" }}
          >
            Resolvemos todas<br />
            <em className="font-playfair italic text-gold">tus dudas.</em>
          </h1>
          <p className="mt-6 text-ivory/45 font-sans text-[15px] leading-relaxed max-w-lg">
            Todo lo que necesitas saber sobre extensiones de pelo, precios,
            técnicas y nuestro salón en La Jonquera.
          </p>
        </div>
      </section>

      {/* FAQ Sections */}
      <section className="bg-rich sp">
        <div className="max-w-[900px] mx-auto px-6 lg:px-14 space-y-16">
          {faqSections.map((section) => (
            <div key={section.category}>
              <div className="flex items-center gap-4 mb-8">
                <span className="gold-rule-short" />
                <p className="section-label">{section.category}</p>
              </div>
              <div>
                {section.items.map((item, i) => (
                  <FAQItem key={i} q={item.q} a={item.a} index={i} />
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="bg-luxury py-20 border-t border-ivory/[0.05]">
        <div className="max-w-[700px] mx-auto px-6 text-center">
          <p className="section-label mb-4">¿Tienes más preguntas?</p>
          <h2
            className="font-cormorant font-light text-ivory leading-[0.9] mb-6"
            style={{ fontSize: "clamp(2rem, 5vw, 3.5rem)" }}
          >
            Estamos aquí para<br />
            <em className="font-playfair italic text-gold">ayudarte.</em>
          </h2>
          <p className="text-ivory/40 font-sans text-[14px] mb-10">
            Nuestro equipo responde a todas tus preguntas en minutos por WhatsApp.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href={`https://wa.me/${WHATSAPP}?text=${WHATSAPP_MSG}`}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-gold px-12"
            >
              Preguntar por WhatsApp
            </a>
            <a href="tel:972554427" className="btn-outline-ivory">
              <Phone size={14} strokeWidth={1.5} />
              972 55 44 27
            </a>
          </div>
          <div className="mt-8 flex flex-wrap gap-4 justify-center">
            <Link href="/servicios" className="text-ivory/30 hover:text-gold text-[12px] font-sans tracking-[0.15em] uppercase transition-colors">
              Ver Servicios →
            </Link>
            <Link href="/galeria" className="text-ivory/30 hover:text-gold text-[12px] font-sans tracking-[0.15em] uppercase transition-colors">
              Ver Galería →
            </Link>
            <Link href="/contacto" className="text-ivory/30 hover:text-gold text-[12px] font-sans tracking-[0.15em] uppercase transition-colors">
              Cómo Llegar →
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
