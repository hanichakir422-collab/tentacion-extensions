"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, ArrowRight, Phone, MapPin, Clock, Star, Check, X, Instagram, Gem, Award, Leaf, ShieldCheck, Users, Trophy, Scissors, Search, MessageCircle } from "lucide-react";
import BeforeAfterSlider from "@/components/BeforeAfterSlider";
import SalonImage from "@/components/SalonImage";

/* ─── Constants ──────────────────────────────────────────────────────────── */
const WHATSAPP = "34972554427";
const WA = (msg = "Hola, me gustaría reservar una cita. ¿Tenéis disponibilidad esta semana?") =>
  `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(msg)}`;
const EASE = [0.22, 1, 0.36, 1] as const;

/* ─── Motion primitives ──────────────────────────────────────────────────── */
function FadeUp({ children, delay = 0, className = "" }: {
  children: React.ReactNode; delay?: number; className?: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.9, delay, ease: EASE }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

function FadeIn({ children, delay = 0, className = "" }: {
  children: React.ReactNode; delay?: number; className?: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 1.1, delay, ease: EASE }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/* ─── Static data ────────────────────────────────────────────────────────── */
const services = [
  {
    num: "01",
    title: "Tape-In",
    sub: "La técnica más demandada",
    desc: "Extensiones adhesivas de rápida aplicación. Sin daño capilar, volumen y longitud de aspecto completamente natural.",
    duration: "2 – 3 h",
    price: "Desde €180",
    id: "tape-in",
    img: "/images/tentacion/service-tape.png",
    waMsg: "Hola, me gustaría reservar una cita para Tape-In. ¿Tenéis disponibilidad esta semana?",
  },
  {
    num: "02",
    title: "Queratina",
    sub: "Máxima durabilidad natural",
    desc: "Fusión mechón a mechón con queratina caliente. El resultado más duradero del mercado, integración indetectable.",
    duration: "3 – 5 h",
    price: "Desde €250",
    id: "queratina",
    img: "/images/tentacion/service-keratin.png",
    waMsg: "Hola, me gustaría reservar una cita para Queratina. ¿Tenéis disponibilidad esta semana?",
  },
  {
    num: "03",
    title: "Nano Rings",
    sub: "Sin adhesivos ni calor",
    desc: "Micro-anillos de aluminio de última generación. La técnica más discreta, ideal para cabello sensible o fino.",
    duration: "3 – 4 h",
    price: "Desde €220",
    id: "nano",
    img: "/images/tentacion/service-nano.png",
    waMsg: "Hola, me gustaría reservar una cita para Nano Rings. ¿Tenéis disponibilidad esta semana?",
  },
  {
    num: "04",
    title: "Botox Capilar",
    sub: "Regeneración profunda",
    desc: "Reconstrucción intensiva que hidrata y alisa la fibra capilar desde el interior. Resultado inmediato y visible.",
    duration: "1 – 2 h",
    price: "Desde €90",
    id: "botox",
    img: "/images/tentacion/service-botox.png",
    waMsg: "Hola, me gustaría reservar una cita para Tratamiento Premium. ¿Tenéis disponibilidad esta semana?",
  },
  {
    num: "05",
    title: "Coloración Premium",
    sub: "Balayage · Mechas · Color",
    desc: "Desde coloraciones naturales hasta balayage editorial. Tonos vibrantes, duraderos y perfectamente personalizados.",
    duration: "2 – 4 h",
    price: "Desde €70",
    id: "color",
    img: "/images/tentacion/service-balayage.png",
    waMsg: "Hola, me gustaría reservar una cita para Coloración Premium. ¿Tenéis disponibilidad esta semana?",
  },
];

const gallery = [
  { src: "/images/tentacion/gallery-01.png", alt: "Color fucsia intenso extensiones pelo largo — Tentacion Extensions", label: "Coloración Premium", tall: true },
  { src: "/images/tentacion/gallery-02.png", alt: "Balayage premium extensiones pelo rizado — Tentacion La Jonquera", label: "Balayage Premium" },
  { src: "/images/tentacion/gallery-03.png", alt: "Extensiones de color personalizadas — Peluquería Tentacion", label: "Extensiones · Color" },
  { src: "/images/tentacion/gallery-04.png", alt: "Extensiones rubio ceniza largo liso — Tentacion Extensions La Jonquera", label: "Resultado Seda", tall: true },
  { src: "/images/tentacion/gallery-05.png", alt: "Coloración roja intensa extensiones rizadas — Tentacion La Jonquera", label: "Rojo Intenso" },
  { src: "/images/tentacion/gallery-06.png", alt: "Extensiones rubio rizado volumen natural — Tentacion Extensions", label: "Volumen Natural" },
];

const reviews = [
  { initials: "MG", color: "#B8904A", author: "María G.", origin: "La Jonquera", rating: 5, date: "Hace 2 semanas",
    text: "Las mejores extensiones de pelo de toda la zona. Quedan increíblemente naturales y la atención fue excepcional." },
  { initials: "SL", color: "#6A8A6A", author: "Sophie L.", origin: "Perpignan", rating: 5, date: "Hace 1 mes",
    text: "Vengo desde Francia porque la calidad y el precio son incomparables. Extensiones impecables y trato personalísimo." },
  { initials: "LM", color: "#7A6A9A", author: "Laura M.", origin: "Figueres", rating: 5, date: "Hace 3 semanas",
    text: "Me recomendaron Tentacion y superó todas mis expectativas. El resultado es totalmente natural. Volveré siempre." },
  { initials: "MR", color: "#9A7A6A", author: "Marta R.", origin: "Girona", rating: 5, date: "Hace 2 meses",
    text: "La mejor peluquería de extensiones en Girona. Gran trabajo, pelo Remy de altísima calidad y asesoramiento perfecto." },
];

const faqItems = [
  { q: "¿Cuánto tiempo duran las extensiones de pelo natural?",
    a: "Las extensiones de queratina duran entre 3 y 4 meses. Las tape-in requieren mantenimiento cada 6-8 semanas. Con nuestros cuidados recomendados podrás reutilizar el pelo varias veces." },
  { q: "¿Las extensiones dañan mi cabello natural?",
    a: "No. Realizamos un diagnóstico previo para recomendarte la técnica perfecta. Una aplicación profesional con nuestros productos certificados garantiza la máxima protección capilar." },
  { q: "¿Cómo reservo mi cita?",
    a: "La forma más rápida es por WhatsApp. También puedes llamarnos al 972 55 44 27. Recomendamos reservar con 2-3 días de antelación para garantizar disponibilidad." },
  { q: "¿Puedo teñir o cambiar el color de las extensiones?",
    a: "¡Por supuesto! Nuestras extensiones son de pelo 100% natural — admiten coloración, mechas o balayage para una integración perfectamente invisible." },
  { q: "¿La consulta de diagnóstico es gratuita?",
    a: "Sí, completamente gratuita y sin compromiso. Evaluamos tu cabello, te explicamos las opciones y te presentamos un presupuesto personalizado." },
];

/* ─── Google icon ────────────────────────────────────────────────────────── */
function GoogleG() {
  return (
    <svg width="16" height="16" viewBox="0 0 18 18" fill="none" aria-label="Google">
      <path d="M17.64 9.2c0-.637-.057-1.251-.164-1.84H9v3.481h4.844c-.209 1.125-.843 2.078-1.796 2.717v2.258h2.908c1.702-1.567 2.684-3.874 2.684-6.615z" fill="#4285F4"/>
      <path d="M9 18c2.43 0 4.467-.806 5.956-2.18l-2.908-2.259c-.806.54-1.837.86-3.048.86-2.344 0-4.328-1.584-5.036-3.711H.957v2.332A8.997 8.997 0 0 0 9 18z" fill="#34A853"/>
      <path d="M3.964 10.71A5.41 5.41 0 0 1 3.682 9c0-.593.102-1.17.282-1.71V4.958H.957A8.996 8.996 0 0 0 0 9c0 1.452.348 2.827.957 4.042l3.007-2.332z" fill="#FBBC05"/>
      <path d="M9 3.58c1.321 0 2.508.454 3.44 1.345l2.582-2.58C13.463.891 11.426 0 9 0A8.997 8.997 0 0 0 .957 4.958L3.964 7.29C4.672 5.163 6.656 3.58 9 3.58z" fill="#EA4335"/>
    </svg>
  );
}

/* ─── FAQ item ───────────────────────────────────────────────────────────── */
function FAQItem({ q, a, index }: { q: string; a: string; index: number }) {
  const [open, setOpen] = useState(false);
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay: index * 0.07, ease: EASE }}
      className="border-b border-ivory/[0.07]"
    >
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-start justify-between py-6 text-left gap-6 group"
      >
        <span
            className="font-cormorant font-light text-ivory/85 group-hover:text-ivory transition-colors duration-200 leading-snug"
            style={{ fontSize: "clamp(1.05rem, 2vw, 1.25rem)" }}
        >
          {q}
        </span>
        <motion.span
          animate={{ rotate: open ? 45 : 0 }}
          transition={{ duration: 0.3, ease: EASE }}
          className="shrink-0 text-gold/50 mt-1 group-hover:text-gold transition-colors duration-200"
        >
          <ChevronDown size={17} strokeWidth={1.5} />
        </motion.span>
      </button>
      <motion.div
        initial={false}
        animate={{ height: open ? "auto" : 0, opacity: open ? 1 : 0 }}
        transition={{ duration: 0.42, ease: EASE }}
        className="overflow-hidden"
      >
        <p className="pb-6 text-[15px] font-sans text-ivory/55 leading-[1.75] max-w-2xl">
          {a}
        </p>
      </motion.div>
    </motion.div>
  );
}

/* ═══════════════════════════════════════════════════════════════════════════
   PAGE
═══════════════════════════════════════════════════════════════════════════ */
export default function Home() {
  const [selectedSvc, setSelectedSvc] = useState<typeof services[0] | null>(null);
  const [openStep, setOpenStep] = useState<number | null>(null);

  /* Close modal on ESC + lock body scroll */
  useEffect(() => {
    if (!selectedSvc) { document.body.style.overflow = ""; return; }
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") setSelectedSvc(null); };
    window.addEventListener("keydown", onKey);
    return () => { window.removeEventListener("keydown", onKey); document.body.style.overflow = ""; };
  }, [selectedSvc]);

  return (
    <>
      {/* ══════════════════════════════════════════════════
          §1  HERO — CSS cinematic, zero image dependency
      ══════════════════════════════════════════════════ */}
      <section className="relative h-screen min-h-[700px] max-h-[1100px] flex items-end overflow-hidden grain" style={{ background: "#0D0804" }}>

        {/* Real hero photo */}
        <Image
          src="/images/tentacion/hero.png"
          alt="Extensiones de pelo premium Peluquería Tentacion La Jonquera"
          fill
          priority
          unoptimized
          className="object-cover object-[center_15%]"
          sizes="100vw"
        />

        {/* Cinematic dark overlay — layered for depth + text legibility */}
        <div className="absolute inset-0 z-[1] pointer-events-none" aria-hidden
          style={{ background: "linear-gradient(to bottom, rgba(0,0,0,0.30) 0%, rgba(0,0,0,0.10) 25%, rgba(0,0,0,0.40) 60%, rgba(4,3,2,0.92) 100%)" }}
        />
        {/* Left-side text vignette — makes copy always readable */}
        <div className="absolute inset-0 z-[1] pointer-events-none" aria-hidden
          style={{ background: "linear-gradient(to right, rgba(4,3,2,0.60) 0%, rgba(0,0,0,0.20) 40%, transparent 70%)" }}
        />

        {/* Decorative vertical light rays */}
        <div className="absolute inset-0 z-[2] pointer-events-none" aria-hidden>
          <div className="absolute top-0 right-[18%] w-[1px] h-full bg-gradient-to-b from-transparent via-gold/[0.07] to-transparent" />
          <div className="absolute top-0 right-[35%] w-[1px] h-full bg-gradient-to-b from-transparent via-gold/[0.04] to-transparent" />
          <div className="absolute top-0 left-[20%] w-[1px] h-full bg-gradient-to-b from-transparent via-ivory/[0.03] to-transparent" />
          {/* Warm glow bottom-center */}
          <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-gold/[0.04] blur-[80px] rounded-full" />
        </div>

        {/* Content */}
        <div className="relative z-[10] w-full max-w-[1400px] mx-auto px-6 lg:px-14 pb-16 lg:pb-28">
          <motion.p
            className="section-label mb-7"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: EASE }}
          >
            La Jonquera · Girona · España
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.15, delay: 0.35, ease: EASE }}
            className="font-cormorant font-light text-ivory leading-[0.88] tracking-[-0.01em]"
            style={{ fontSize: "clamp(2.8rem, 8vw, 7.5rem)" }}
          >
            Extensiones
            <br />
            <em className="font-playfair italic text-gold-gradient">de pelo,</em>
            <br />
            Alta costura.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.65, ease: EASE }}
            className="mt-7 text-ivory/50 font-sans font-light leading-[1.75] max-w-[400px] text-[16px] md:text-[13px] lg:text-[15px]"
          >
            Especialistas en extensiones de cabello natural.
            <br className="hidden sm:block" />
            Tape-In · Queratina · Nano Rings · Tratamientos Premium.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.82, ease: EASE }}
            className="flex flex-wrap gap-3 mt-10"
          >
            <a href={WA()} target="_blank" rel="noopener noreferrer" className="btn-gold">
              Reservar Ahora
            </a>
            <Link href="/servicios" className="btn-outline-ivory">
              Ver Servicios
              <ArrowRight size={13} strokeWidth={1.5} />
            </Link>
          </motion.div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1.1, delay: 1.05, ease: EASE }}
            className="flex flex-wrap gap-x-10 gap-y-4 mt-14 pt-8 border-t border-ivory/[0.07]"
          >
            {[
              { v: "+800", l: "Clientas transformadas" },
              { v: "10+",  l: "Años de experiencia" },
              { v: "4.8★", l: "Valoración Google" },
              { v: "100%", l: "Pelo Remy natural" },
            ].map((s) => (
              <div key={s.l} className="hidden sm:block">
                <p className="font-cormorant text-gold leading-none" style={{ fontSize: "clamp(1.4rem, 2.5vw, 1.75rem)" }}>{s.v}</p>
                <p className="text-ivory/35 text-[11px] font-sans tracking-[0.12em] uppercase mt-1.5">{s.l}</p>
              </div>
            ))}
          </motion.div>
        </div>

        {/* Scroll cue */}
        <div className="absolute bottom-8 right-8 z-10 opacity-25 scroll-line">
          <motion.p
            animate={{ opacity: [0.3, 0.7, 0.3] }}
            transition={{ duration: 3, repeat: Infinity }}
            className="text-ivory text-[9px] tracking-[0.4em] uppercase font-sans"
          >
            Scroll
          </motion.p>
        </div>

        {/* Bottom gradient fade */}
        <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-black to-transparent z-[3] pointer-events-none" />
      </section>

      {/* ══════════════════════════════════════════════════
          §2  GOLD MARQUEE
      ══════════════════════════════════════════════════ */}
      <div className="bg-gold overflow-hidden py-[14px]">
        <div className="flex animate-marquee whitespace-nowrap w-max gap-0">
          {Array.from({ length: 10 }).map((_, i) => (
            <span key={i} className="text-luxury text-[9px] font-sans font-semibold tracking-[0.3em] uppercase px-12">
              Extensiones Premium&nbsp;&nbsp;·&nbsp;&nbsp;Tape-In&nbsp;&nbsp;·&nbsp;&nbsp;Queratina&nbsp;&nbsp;·&nbsp;&nbsp;Nano Rings&nbsp;&nbsp;·&nbsp;&nbsp;Botox Capilar&nbsp;&nbsp;·&nbsp;&nbsp;Coloración
            </span>
          ))}
        </div>
      </div>

      {/* ══════════════════════════════════════════════════
          §3  SERVICIOS
      ══════════════════════════════════════════════════ */}
      <section className="bg-luxury pt-10 pb-0 lg:py-20">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-14">

          {/* Section header */}
          <div className="mb-6">
            <FadeUp>
              <p className="section-label mb-4">Nuestros Servicios</p>
              <h2
                className="font-cormorant font-light text-ivory leading-[0.9]"
                style={{ fontSize: "clamp(2.5rem, 6vw, 4.5rem)" }}
              >
                Diseñados para<br />
                <em className="font-playfair italic text-gold">la perfección.</em>
              </h2>
            </FadeUp>
          </div>

          {/* Service rows */}
          {services.map((svc, i) => (
            <motion.button
              key={svc.id}
              onClick={() => setSelectedSvc(svc)}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.7, delay: i * 0.08, ease: EASE }}
              className="w-full text-left service-row group relative"
              aria-label={`Ver detalles de ${svc.title}`}
            >
              {/* Gold left accent on hover */}
              <div className="absolute left-0 top-0 bottom-0 w-[2px] bg-gold scale-y-0 group-hover:scale-y-100 transition-transform duration-500 origin-bottom" />

              <div className="py-6 lg:py-8 grid grid-cols-12 gap-4 lg:gap-8 items-center">
                {/* Number */}
                <div className="col-span-1 hidden lg:block pl-3">
                  <span className="text-[10px] font-sans text-ivory/20 tracking-[0.25em]">{svc.num}</span>
                </div>

                {/* Image — tall square, large */}
                <div className="col-span-5 sm:col-span-4 lg:col-span-3">
                  <SalonImage
                    src={svc.img}
                    alt={`${svc.title} extensiones La Jonquera`}
                    fill
                    aspectClass="aspect-[4/5]"
                    sizes="(max-width: 640px) 42vw, (max-width: 1024px) 30vw, 22vw"
                    zoom
                    overlay={false}
                  />
                </div>

                {/* Title + sub + price */}
                <div className="col-span-7 sm:col-span-8 lg:col-span-3 flex flex-col justify-center">
                  <p className="section-label mb-2.5">{svc.sub}</p>
                  <h3
                    className="font-cormorant font-light text-ivory group-hover:text-gold transition-colors duration-300 leading-tight"
                    style={{ fontSize: "clamp(1.8rem, 4vw, 3rem)" }}
                  >
                    {svc.title}
                  </h3>
                  <div className="mt-4 flex flex-wrap items-baseline gap-3">
                    <p className="text-gold font-cormorant font-normal text-[1.65rem] leading-none tracking-wide">{svc.price}</p>
                    <span className="text-ivory/35 text-[11px] font-sans tracking-[0.14em] uppercase">{svc.duration}</span>
                  </div>
                </div>

                {/* Description */}
                <div className="col-span-12 lg:col-span-4 flex flex-col justify-center">
                  {i === 0 && (
                    <div className="mb-4 pb-4 border-b border-ivory/[0.08]">
                      <p className="text-ivory/80 font-sans text-[15px] leading-[1.75]">
                        Cada técnica seleccionada para el mejor resultado con el mínimo impacto capilar.
                      </p>
                      <p className="mt-2 text-gold/85 font-sans text-[11px] tracking-[0.2em] uppercase">
                        Toca un servicio para más detalles →
                      </p>
                    </div>
                  )}
                  <p className="text-ivory/75 font-sans text-[16px] leading-[1.8]">{svc.desc}</p>
                  <p className="mt-3 text-gold/85 text-[11px] font-sans tracking-[0.2em] uppercase hidden lg:block">
                    Toca para ver detalles →
                  </p>
                </div>

                {/* Arrow */}
                <div className="hidden lg:flex col-span-1 justify-end">
                  <ArrowRight
                    size={17}
                    strokeWidth={1}
                    className="text-gold/25 group-hover:text-gold group-hover:translate-x-1.5 transition-all duration-300"
                  />
                </div>
              </div>
            </motion.button>
          ))}

          <div className="mt-4 lg:mt-10 flex flex-col items-center gap-3 pt-5 lg:pt-6 border-t border-ivory/[0.05]">
            <p className="text-ivory/60 font-cormorant italic text-[1.1rem]">
              Más tratamientos disponibles en nuestro salón.
            </p>
            <Link href="/servicios" className="btn-outline-ivory">
              Ver todos los servicios
              <ArrowRight size={13} strokeWidth={1.5} />
            </Link>
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════
          §4  BEFORE / AFTER
      ══════════════════════════════════════════════════ */}
      <section className="bg-rich pt-0 pb-10 lg:py-28">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-14">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
            <FadeUp>
              <p className="section-label mb-5">Transformaciones Reales</p>
              <h2
                className="font-cormorant font-light text-ivory leading-[0.9] mb-7"
                style={{ fontSize: "clamp(2.5rem, 5.5vw, 4rem)" }}
              >
                El arte de<br />
                <em className="font-playfair italic text-gold">la transformación.</em>
              </h2>
              <p className="text-ivory/55 font-sans text-[15px] leading-[1.75] mb-8 max-w-md">
                Cada clienta tiene una historia única. Nuestras estilistas crean resultados
                que superan todas las expectativas — longitud, volumen y brillo sin igual.
              </p>
              <ul className="space-y-3 mb-10">
                {[
                  "Diagnóstico capilar personalizado y gratuito",
                  "Cabello Remy 100% natural de origen certificado",
                  "Más de 10 años de experiencia en extensiones",
                  "Resultados completamente naturales e indetectables",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <Check size={13} className="text-gold shrink-0 mt-0.5" strokeWidth={2.5} />
                    <span className="text-ivory/60 text-[14px] font-sans leading-relaxed">{item}</span>
                  </li>
                ))}
              </ul>
              <a
                href={WA("Hola, me gustaría pedir una consulta gratuita para extensiones de pelo. ¿Tenéis disponibilidad?")}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-gold"
              >
                Pedir consulta gratuita
              </a>
            </FadeUp>

            <FadeIn delay={0.2}>
              <div className="relative">
                {/* Premium gold frame accent */}
                <div className="absolute inset-0 border border-gold/20 z-20 pointer-events-none" style={{ margin: "8px" }} />
                <BeforeAfterSlider
                  before="/images/tentacion/before.png"
                  after="/images/tentacion/after.png"
                  altBefore="Antes de extensiones de pelo — Tentacion La Jonquera"
                  altAfter="Después de extensiones de pelo premium — Tentacion Extensions"
                />
              </div>
              <p className="text-center text-ivory/25 text-[10px] font-sans tracking-[0.2em] uppercase mt-5">
                ← Arrastra para comparar →
              </p>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════
          §5  ABOUT — Full-bleed luxury editorial
      ══════════════════════════════════════════════════ */}
      <section className="bg-luxury overflow-hidden relative">

        {/* Ambient glow */}
        <div className="absolute inset-0 pointer-events-none z-[1]" aria-hidden>
          <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold/25 to-transparent" />
          <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold/15 to-transparent" />
          <div className="absolute inset-y-0 right-0 w-[700px] bg-gold/[0.025] blur-[160px]" />
        </div>

        {/* Full-bleed 2-col grid */}
        <div className="relative z-[2] grid grid-cols-1 lg:grid-cols-2 lg:min-h-[760px]">

          {/* ── LEFT: full-bleed portrait ── */}
          <FadeIn className="order-2 lg:order-1 relative h-[60vw] lg:h-auto">
            <Image
              src="/images/tentacion/about.png"
              alt="Propietaria Tentacion Extensions — extensiones de pelo La Jonquera Girona"
              fill
              unoptimized
              className="object-cover object-[center_top]"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
            {/* Right fade into dark bg */}
            <div
              className="absolute inset-y-0 right-0 w-32 lg:w-52 pointer-events-none"
              style={{ background: "linear-gradient(to right, transparent, #080808)" }}
            />
            {/* Bottom fade */}
            <div
              className="absolute inset-x-0 bottom-0 h-36 pointer-events-none"
              style={{ background: "linear-gradient(to top, #080808, transparent)" }}
            />
          </FadeIn>

          {/* ── RIGHT: content ── */}
          <div className="order-1 lg:order-2 flex flex-col justify-center px-5 py-5 lg:pl-14 lg:pr-16 lg:py-12">

            {/* Label + extending gold line */}
            <FadeUp>
              <div className="flex items-center gap-5 mb-2 lg:mb-4">
                <p className="section-label shrink-0 text-gold">NACIDAS PARA</p>
                <div className="flex-1 h-px bg-gold/40" />
              </div>

              {/* Main display word */}
              <h2
                className="font-cormorant font-light text-ivory leading-[0.83] mb-2 lg:mb-4"
                style={{ fontSize: "clamp(2.5rem, 6vw, 4rem)", letterSpacing: "-0.015em" }}
              >
                TRANSFORMAR
              </h2>

              {/* Italic gold sub-heading */}
              <p
                className="font-playfair italic leading-[1.1] mb-4 lg:mb-7"
                style={{ fontSize: "clamp(1.6rem, 3.2vw, 2.6rem)", color: "#C9A55A" }}
              >
                tu imagen,<br />
                tu confianza, tu esencia.
              </p>
            </FadeUp>

            {/* Description */}
            <FadeUp delay={0.08}>
              <p className="font-sans leading-[1.65] lg:leading-[1.85] mb-5 lg:mb-8 max-w-[340px] lg:max-w-[520px]"
                style={{ fontSize: "15px", color: "rgba(248,245,239,0.88)" }}>
                En Tentación Extensions, no solo aplicamos extensiones.
                Creamos una{" "}
                <span style={{ color: "#F8F5EF", fontWeight: 600 }}>experiencia personalizada</span>{" "}
                que realza tu belleza natural con técnicas premium y materiales de la más alta
                calidad. Porque cada mujer merece sentirse{" "}
                <span style={{ color: "#F8F5EF", fontWeight: 600 }}>única y segura</span>{" "}
                de sí misma.
              </p>
            </FadeUp>

            {/* 3 feature blocks — circular icon centred above text */}
            <FadeUp delay={0.16}>
              <div className="grid grid-cols-3 gap-1.5 lg:gap-4 pb-5 mb-5 lg:pb-7 lg:mb-6 border-b border-white/[0.10]">
                {([
                  {
                    icon: <Gem size={44} strokeWidth={2} />,
                    title: "MATERIALES PREMIUM",
                    desc: "Cabello 100% natural, ético y sostenible.",
                  },
                  {
                    icon: (
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" width="44" height="44">
                        <circle cx="12" cy="8" r="3.2" />
                        <path d="M9 5.8C8.5 3.5 10 1.8 12 1.8C14 1.8 15.5 3.5 15 5.8" />
                        <path d="M8.8 8.8C7.5 12 7 17 8 22" />
                        <path d="M15.2 8.8C16.5 12 17 17 16 22" />
                        <path d="M8.5 18C8.5 15.5 10 14 12 14C14 14 15.5 15.5 15.5 18" />
                      </svg>
                    ),
                    title: "EXPERIENCIA ÚNICA",
                    desc: "Asesoramiento personalizado y resultado a medida.",
                  },
                  {
                    icon: <ShieldCheck size={44} strokeWidth={2} />,
                    title: "TÉCNICAS AVANZADAS",
                    desc: "Métodos indetectables que cuidan la salud de tu cabello.",
                  },
                ] as { icon: React.ReactNode; title: string; desc: string }[]).map((feat) => (
                  <div key={feat.title} className="flex flex-col items-center text-center gap-1.5 lg:gap-3 px-0 lg:px-2.5 py-2.5 lg:py-3 group">
                    {/* Circular gold icon — bigger circles */}
                    <div
                      className="w-[104px] h-[104px] rounded-full flex items-center justify-center shrink-0 group-hover:bg-gold/10 transition-colors duration-300"
                      style={{ border: "2px solid #C9A55A", color: "#C9A55A", filter: "drop-shadow(0 0 7px rgba(201,165,90,0.45))" }}
                    >
                      {feat.icon}
                    </div>
                    <p className="font-sans font-semibold leading-snug tracking-tight lg:tracking-[0.15em] text-[10px] lg:text-[13px] text-[#F8F5EF]">
                      {feat.title}
                    </p>
                    <p className="font-sans leading-snug text-[12px] lg:text-[14px] text-ivory/75">
                      {feat.desc}
                    </p>
                  </div>
                ))}
              </div>
            </FadeUp>

            {/* Stats — 2×2 on mobile, 4-col on desktop — icon top, number below */}
            <FadeUp delay={0.24}>
              <div
                className="grid grid-cols-2 lg:grid-cols-4 gap-px mb-6"
                style={{ backgroundColor: "rgba(201,165,90,0.25)", border: "1px solid rgba(201,165,90,0.25)" }}
              >
                {([
                  {
                    icon: (
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" width="32" height="32">
                        <circle cx="4.5" cy="13.5" r="1.8" />
                        <path d="M1 20.5C1 18.5 2.6 17.5 4.5 17.5" />
                        <circle cx="19.5" cy="13.5" r="1.8" />
                        <path d="M23 20.5C23 18.5 21.4 17.5 19.5 17.5" />
                        <circle cx="12" cy="9" r="3" />
                        <path d="M4 21C4 17.8 7.5 15.8 12 15.8C16.5 15.8 20 17.8 20 21" />
                      </svg>
                    ),
                    v: "+800", l: "CLIENTAS FELICES",
                  },
                  { icon: <Trophy size={32} strokeWidth={2} />, v: "10+",  l: "AÑOS DE EXPERIENCIA" },
                  { icon: <Star   size={32} strokeWidth={2} fill="currentColor" />, v: "4.8",  l: "VALORACIÓN GOOGLE" },
                  { icon: <Leaf   size={32} strokeWidth={2} />, v: "100%", l: "PELO REMY NATURAL" },
                ] as { icon: React.ReactNode; v: string; l: string }[]).map((s) => (
                  <div
                    key={s.l}
                    className="bg-luxury flex flex-col items-center justify-center py-5 px-2 text-center gap-1"
                  >
                    {/* Icon — gold, centered on top, with glow */}
                    <span style={{ color: "#C9A55A", filter: "drop-shadow(0 0 6px rgba(201,165,90,0.50))" }}>{s.icon}</span>
                    {/* Number — same size, pure white; star in gold */}
                    <p
                      className="font-cormorant font-light leading-none"
                      style={{ fontSize: "1.75rem", color: "#FFFFFF" }}
                    >
                      {s.v}
                      {s.l === "VALORACIÓN GOOGLE" && (
                        <span style={{ color: "#C9A55A" }}>★</span>
                      )}
                    </p>
                    {/* Label */}
                    <p
                      className="font-sans leading-snug"
                      style={{ fontSize: "11px", letterSpacing: "0.12em", color: "rgba(248,245,239,0.88)" }}
                    >
                      {s.l}
                    </p>
                  </div>
                ))}
              </div>
            </FadeUp>

            {/* CTAs */}
            <FadeUp delay={0.32}>
              <div className="flex flex-wrap gap-2 lg:gap-3 mb-4 lg:mb-5">
                <a href={WA()} target="_blank" rel="noopener noreferrer" className="btn-gold">
                  Reservar cita
                </a>
                <Link href="/servicios" className="btn-outline-ivory">
                  Ver servicios
                  <ArrowRight size={13} strokeWidth={1.5} />
                </Link>
              </div>
              <p
                className="font-sans flex items-center gap-2"
                style={{ fontSize: "12px", letterSpacing: "0.14em", color: "rgba(248,245,239,0.55)" }}
              >
                <ArrowRight size={12} strokeWidth={1.5} className="-rotate-45" style={{ color: "#C9A55A" }} />
                Toca un servicio para más detalles
              </p>
            </FadeUp>

          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════
          §6  GALLERY — Editorial asymmetric
      ══════════════════════════════════════════════════ */}
      <section className="bg-rich py-8 lg:py-18">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-14">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-6 gap-4">
            <FadeUp>
              <p className="section-label mb-4">Galería de Estilo</p>
              <h2
                className="font-cormorant font-light text-ivory leading-[0.9]"
                style={{ fontSize: "clamp(2.25rem, 5vw, 3.75rem)" }}
              >
                Resultados reales.<br />
                <em className="font-playfair italic text-gold">Máxima confianza.</em>
              </h2>
            </FadeUp>
            <FadeUp delay={0.15}>
              <Link href="/galeria" className="btn-outline-ivory">
                Ver galería completa
                <ArrowRight size={13} strokeWidth={1.5} />
              </Link>
            </FadeUp>
          </div>

          {/* Asymmetric editorial grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2">
            {gallery.map((photo, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.96 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, margin: "-30px" }}
                transition={{ duration: 0.75, delay: i * 0.09, ease: EASE }}
                className={`group relative overflow-hidden cursor-pointer ${
                  photo.tall ? "row-span-2" : ""
                }`}
              >
                <SalonImage
                  src={photo.src}
                  alt={photo.alt}
                  fill
                  aspectClass={photo.tall ? "aspect-[2/3]" : "aspect-square"}
                  sizes="(max-width: 640px) 50vw, 33vw"
                  label={photo.label}
                  zoom
                  overlay
                />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════
          §6b  INSTAGRAM
      ══════════════════════════════════════════════════ */}
      <section className="bg-luxury py-7 lg:py-12 border-t border-ivory/[0.04]">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-14">
          <FadeUp>
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-5">
              <div>
                <p className="section-label mb-3">Síguenos en Instagram</p>
                <h2
                  className="font-cormorant font-light text-ivory leading-[0.9]"
                  style={{ fontSize: "clamp(2rem, 4.5vw, 3.5rem)" }}
                >
                  Más resultados<br />
                  <em className="font-playfair italic text-gold">reales cada día.</em>
                </h2>
              </div>
              <a
                href="https://www.instagram.com/tentacionextensions"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2.5 text-ivory/50 hover:text-gold transition-colors duration-300 shrink-0"
              >
                <Instagram size={15} strokeWidth={1.5} />
                <span className="font-sans text-[12px] tracking-[0.18em] uppercase">@tentacionextensions</span>
              </a>
            </div>
          </FadeUp>

          {/* Instagram grid — 6 real images styled as IG posts */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-1.5">
            {gallery.map((photo, i) => (
              <motion.a
                key={i}
                href="https://www.instagram.com/tentacionextensions"
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, margin: "-20px" }}
                transition={{ duration: 0.6, delay: i * 0.07, ease: EASE }}
                className="group relative overflow-hidden aspect-square bg-rich block"
                aria-label={`Ver ${photo.label} en Instagram`}
              >
                <Image
                  src={photo.src}
                  alt={photo.alt}
                  fill
                  unoptimized
                  className="object-cover group-hover:scale-[1.08] transition-transform duration-700"
                  sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 16vw"
                />
                {/* Hover overlay with Instagram icon */}
                <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-400 flex items-center justify-center">
                  <Instagram size={22} strokeWidth={1} className="text-ivory" />
                </div>
              </motion.a>
            ))}
          </div>

          <FadeUp>
            <div className="flex justify-center mt-5">
              <a
                href="https://www.instagram.com/tentacionextensions"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-outline-ivory"
              >
                <Instagram size={13} strokeWidth={1.5} />
                Seguir en Instagram
              </a>
            </div>
          </FadeUp>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════
          §7  BOOKING STEPS
      ══════════════════════════════════════════════════ */}
      <section className="bg-luxury py-8 lg:py-10 relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none" aria-hidden>
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[300px] bg-gold/[0.03] blur-[80px]" />
        </div>
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold/25 to-transparent" />

        <div className="relative z-10 max-w-[1400px] mx-auto px-6 lg:px-14">

          {/* Header + subtitle */}
          <div className="text-center mb-6">
            <FadeUp>
              <p className="section-label mb-3">Tu Reserva</p>
              <h2
                className="font-cormorant font-light text-ivory leading-[0.9] mb-5"
                style={{ fontSize: "clamp(2.5rem, 5.5vw, 4.25rem)" }}
              >
                Tu cita de lujo capilar<br />
                <em className="font-playfair italic text-gold">empieza aquí.</em>
              </h2>
              <p
                className="font-cormorant italic text-ivory/45 leading-relaxed max-w-[560px] mx-auto"
                style={{ fontSize: "clamp(1rem, 1.8vw, 1.2rem)" }}
              >
                Un proceso exclusivo en 3 pasos simples para conseguir un resultado
                natural, elegante y premium.
              </p>
            </FadeUp>
          </div>

          {/* 3 interactive cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-0 mb-5 border border-ivory/[0.06] items-start">

            {/* ── Card A: Elige tu técnica ── */}
            <FadeUp delay={0}>
              <button
                onClick={() => setOpenStep(openStep === 0 ? null : 0)}
                className={`w-full text-left p-5 lg:p-8 flex flex-col cursor-pointer transition-all duration-400 border-b md:border-b-0 md:border-r border-ivory/[0.06] ${
                  openStep === 0
                    ? "bg-gold/[0.05] shadow-[inset_0_0_0_1px_rgba(201,165,90,0.18)]"
                    : "hover:bg-gold/[0.02] hover:shadow-[inset_0_0_0_1px_rgba(201,165,90,0.10)]"
                }`}
              >
                <div className="flex items-center justify-between mb-4">
                  <span className="text-[10px] font-sans text-ivory/20 tracking-[0.25em]">01</span>
                  <Scissors size={24} strokeWidth={1.75} className="text-gold transition-colors duration-300" style={{ filter: "drop-shadow(0 0 5px rgba(201,165,90,0.45))" }} />
                </div>
                <h3 className="font-cormorant text-ivory leading-tight mb-3" style={{ fontSize: "clamp(1.5rem, 2.5vw, 1.85rem)" }}>
                  Elige tu técnica
                </h3>
                <p className="text-ivory/65 text-[14px] lg:text-[15px] font-sans leading-[1.7] mb-3">
                  Tape-In, Queratina o Nano Rings. ¿Dudas? Te asesoramos sobre qué servicio encaja mejor con tu melena.
                </p>
                <AnimatePresence>
                  {openStep === 0 && (
                    <motion.div
                      key="step0"
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden"
                    >
                      <div className="pt-4 border-t border-gold/15">
                        <ul className="space-y-2.5 mb-4">
                          {["Tape-In Extensions", "Queratina Premium", "Nano Rings", "Volumen Premium", "Extensiones Naturales"].map((s) => (
                            <li key={s} className="flex items-center gap-2.5">
                              <span className="w-1 h-1 rounded-full bg-gold/60 shrink-0" />
                              <span className="text-ivory/75 font-sans text-[13px]">{s}</span>
                            </li>
                          ))}
                        </ul>
                        <p className="font-cormorant italic text-gold/70 text-[1rem]">
                          ¿No sabes cuál elegir? Te asesoramos gratis.
                        </p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
                <div className="flex items-center gap-2 mt-4 text-gold hover:text-gold/80 transition-colors duration-200">
                  <span className="text-[11px] font-sans font-semibold tracking-[0.2em] uppercase">{openStep === 0 ? "Cerrar" : "Ver técnicas"}</span>
                  <ChevronDown size={12} strokeWidth={2} className={`transition-transform duration-300 ${openStep === 0 ? "rotate-180" : ""}`} />
                </div>
              </button>
            </FadeUp>

            {/* ── Card B: Diagnóstico gratuito ── */}
            <FadeUp delay={0.1}>
              <button
                onClick={() => setOpenStep(openStep === 1 ? null : 1)}
                className={`w-full text-left p-5 lg:p-8 flex flex-col cursor-pointer transition-all duration-400 border-b md:border-b-0 md:border-r border-ivory/[0.06] ${
                  openStep === 1
                    ? "bg-gold/[0.05] shadow-[inset_0_0_0_1px_rgba(201,165,90,0.18)]"
                    : "hover:bg-gold/[0.02] hover:shadow-[inset_0_0_0_1px_rgba(201,165,90,0.10)]"
                }`}
              >
                <div className="flex items-center justify-between mb-4">
                  <span className="text-[10px] font-sans text-ivory/20 tracking-[0.25em]">02</span>
                  <Search size={24} strokeWidth={1.75} className="text-gold transition-colors duration-300" style={{ filter: "drop-shadow(0 0 5px rgba(201,165,90,0.45))" }} />
                </div>
                <h3 className="font-cormorant text-ivory leading-tight mb-3" style={{ fontSize: "clamp(1.5rem, 2.5vw, 1.85rem)" }}>
                  Diagnóstico gratuito
                </h3>
                <p className="text-ivory/65 text-[14px] lg:text-[15px] font-sans leading-[1.7] mb-3">
                  Estudiamos tu cabello sin compromiso para asegurar la máxima naturalidad y un color perfectamente integrado.
                </p>
                <AnimatePresence>
                  {openStep === 1 && (
                    <motion.div
                      key="step1"
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden"
                    >
                      <div className="pt-4 border-t border-gold/15">
                        <p className="text-ivory/40 text-[10px] font-sans tracking-[0.2em] uppercase mb-3">Analizamos gratuitamente:</p>
                        <ul className="space-y-2.5 mb-4">
                          {[
                            "Estado actual del cabello",
                            "Largo ideal para extensiones",
                            "Color perfecto para integrar",
                            "Método más seguro para tu cabello",
                            "Recomendación personalizada",
                          ].map((s) => (
                            <li key={s} className="flex items-center gap-2.5">
                              <Check size={11} strokeWidth={2.5} className="text-gold/70 shrink-0" />
                              <span className="text-ivory/75 font-sans text-[13px]">{s}</span>
                            </li>
                          ))}
                        </ul>
                        <p className="font-cormorant italic text-gold/70 text-[1rem]">
                          Recibe tu diagnóstico sin compromiso.
                        </p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
                <div className="flex items-center gap-2 mt-4 text-gold hover:text-gold/80 transition-colors duration-200">
                  <span className="text-[11px] font-sans font-semibold tracking-[0.2em] uppercase">{openStep === 1 ? "Cerrar" : "Ver detalles"}</span>
                  <ChevronDown size={12} strokeWidth={2} className={`transition-transform duration-300 ${openStep === 1 ? "rotate-180" : ""}`} />
                </div>
              </button>
            </FadeUp>

            {/* ── Card C: Reserva por WhatsApp ── */}
            <FadeUp delay={0.2}>
              <div
                className={`p-5 lg:p-8 flex flex-col transition-all duration-400 ${
                  openStep === 2
                    ? "bg-gold/[0.05] shadow-[inset_0_0_0_1px_rgba(201,165,90,0.18)]"
                    : "hover:bg-gold/[0.02] hover:shadow-[inset_0_0_0_1px_rgba(201,165,90,0.10)]"
                }`}
              >
                <div className="flex items-center justify-between mb-4">
                  <span className="text-[10px] font-sans text-ivory/20 tracking-[0.25em]">03</span>
                  <MessageCircle size={24} strokeWidth={1.75} className="text-gold" style={{ filter: "drop-shadow(0 0 5px rgba(201,165,90,0.45))" }} />
                </div>
                <h3 className="font-cormorant text-ivory leading-tight mb-3" style={{ fontSize: "clamp(1.5rem, 2.5vw, 1.85rem)" }}>
                  Reserva por WhatsApp
                </h3>
                <p className="text-ivory/65 text-[14px] lg:text-[15px] font-sans leading-[1.7] mb-5">
                  Contacta directamente con nuestro equipo. Confirmamos tu cita al instante. Respuesta en menos de 2 horas.
                </p>
                <div className="border-t border-gold/15 pt-4">
                  <p className="text-gold text-[11px] font-sans font-semibold tracking-[0.22em] uppercase mb-3">¿Lista para reservar?</p>
                  <a
                    href={WA("Hola, me gustaría reservar una cita y recibir asesoramiento personalizado.")}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-[10px] font-sans font-semibold tracking-[0.18em] uppercase text-gold border border-gold/35 px-5 py-3 hover:bg-gold hover:text-luxury transition-all duration-300"
                  >
                    Abrir WhatsApp
                    <ArrowRight size={12} strokeWidth={1.5} />
                  </a>
                </div>
              </div>
            </FadeUp>

          </div>

          {/* Main CTA row */}
          <FadeUp>
            <div className="flex flex-col sm:flex-row gap-4 items-center justify-center">
              <a
                href={WA("Hola, me gustaría reservar una cita y recibir asesoramiento personalizado.")}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-gold text-[11px] px-14 py-4"
              >
                Reservar por WhatsApp
              </a>
              <a
                href="tel:972554427"
                className="flex items-center gap-2.5 hover:text-gold transition-colors duration-300 text-[12px] font-sans tracking-[0.18em] uppercase"
                style={{ color: "rgba(248,245,239,0.82)" }}
              >
                <Phone size={14} strokeWidth={1.5} className="text-gold" />
                972 55 44 27
              </a>
            </div>
          </FadeUp>
        </div>
        <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold/20 to-transparent" />
      </section>

      {/* ══════════════════════════════════════════════════
          §8  TESTIMONIALS
      ══════════════════════════════════════════════════ */}
      <section className="bg-rich py-8 lg:py-12">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-14">
          <div className="text-center mb-6">
            <FadeUp>
              <p className="section-label mb-3">Opiniones Verificadas</p>
              <h2
                className="font-cormorant font-light leading-[0.88]"
                style={{ fontSize: "clamp(2.5rem, 5.5vw, 4.25rem)" }}
              >
                <span style={{ color: "#FFFFFF" }}>Lo que dicen</span><br />
                <em
                  className="font-playfair italic"
                  style={{
                    color: "#C9A55A",
                    filter: "drop-shadow(0 0 8px rgba(201,165,90,0.35))",
                    fontSize: "clamp(2.7rem, 6vw, 4.6rem)",
                  }}
                >
                  nuestras clientas.
                </em>
              </h2>
            </FadeUp>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {reviews.map((r, i) => (
              <FadeUp key={r.author} delay={i * 0.09}>
                <div className="card-dark p-6 h-full flex flex-col hover:translate-y-[-2px] transition-transform duration-500 hover:border-gold/25">
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-3">
                      <div
                        className="w-10 h-10 rounded-full flex items-center justify-center text-[12px] font-sans font-bold text-white shrink-0"
                        style={{ backgroundColor: r.color, boxShadow: "0 0 0 2px rgba(201,165,90,0.2)" }}
                      >
                        {r.initials}
                      </div>
                      <div>
                        <p className="text-ivory/95 text-[13px] font-sans font-medium leading-none">{r.author}</p>
                        <p className="text-ivory/50 text-[12px] font-sans mt-0.5">{r.origin}</p>
                      </div>
                    </div>
                    <GoogleG />
                  </div>
                  <div className="flex gap-0.5 mb-4">
                    {[...Array(r.rating)].map((_, j) => (
                      <Star key={j} size={12} fill="#C9A55A" stroke="none" style={{ filter: "drop-shadow(0 0 3px rgba(201,165,90,0.5))" }} />
                    ))}
                  </div>
                  <p className="text-ivory/75 text-[14px] font-sans leading-[1.75] flex-1">{r.text}</p>
                  <p className="text-ivory/35 text-[11px] font-sans mt-4">{r.date}</p>
                </div>
              </FadeUp>
            ))}
          </div>

          <FadeUp>
            <div className="flex items-center justify-center gap-6 mt-5 pt-5 border-t border-ivory/[0.05]">
              <div className="flex gap-0.5">
                {[...Array(5)].map((_, j) => (
                  <Star key={j} size={14} fill="#C9A55A" stroke="none" style={{ filter: "drop-shadow(0 0 3px rgba(201,165,90,0.5))" }} />
                ))}
              </div>
              <p className="text-ivory/50 font-sans text-[14px]">
                <span className="text-ivory/85 font-medium">4.8 / 5</span>
                {" "}· Más de 83 reseñas verificadas en Google
              </p>
            </div>
          </FadeUp>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════
          §9  FAQ
      ══════════════════════════════════════════════════ */}
      <section className="bg-luxury py-9 lg:py-16">
        <div className="max-w-[860px] mx-auto px-6 lg:px-14">
          <div className="text-center mb-7">
            <FadeUp>
              <p className="section-label mb-4">Preguntas Frecuentes</p>
              <h2
                className="font-cormorant font-light text-ivory leading-[0.9]"
                style={{ fontSize: "clamp(2.25rem, 5vw, 3.75rem)" }}
              >
                Resolvemos todas<br />
                <em className="font-playfair italic text-gold">tus dudas.</em>
              </h2>
            </FadeUp>
          </div>
          <div className="mb-8">
            {faqItems.map((item, i) => <FAQItem key={i} q={item.q} a={item.a} index={i} />)}
          </div>
          <FadeUp>
            <div className="text-center">
              <p className="text-ivory/40 font-sans text-[14px] mb-5">
                ¿Tienes más preguntas? Respondemos en minutos.
              </p>
              <a href={WA("Hola, tengo una pregunta sobre vuestros servicios de extensiones.")} target="_blank" rel="noopener noreferrer" className="btn-outline-ivory">
                Preguntar por WhatsApp
              </a>
            </div>
          </FadeUp>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════
          §10 CONTACT / MAP
      ══════════════════════════════════════════════════ */}
      <section className="bg-rich pt-5 pb-9 lg:pt-10 lg:pb-16">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-14">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
            <FadeUp>
              <p className="section-label mb-4">Visítanos</p>
              <h2
                className="font-cormorant font-light text-ivory leading-[0.9] mb-7"
                style={{ fontSize: "clamp(2.25rem, 5vw, 3.75rem)" }}
              >
                Bienvenida a<br />
                <em className="font-playfair italic text-gold">nuestro salón.</em>
              </h2>
              <ul className="space-y-5 mb-8">
                {[
                  { icon: <MapPin size={20} strokeWidth={1.75} />, main: "Carrer Major, 116", sub: "17700 La Jonquera, Girona", note: "5 min de la frontera francesa" },
                  { icon: <Phone size={20} strokeWidth={1.75} />, main: "972 55 44 27", sub: "Llamadas y WhatsApp", href: "tel:972554427" },
                  { icon: <Clock size={20} strokeWidth={1.75} />, main: "Lun – Vie: 09:00 – 18:00", sub: "Sábado: 09:00 – 14:00 · Dom: Cerrado" },
                ].map((item, i) => (
                  <li key={i} className="flex gap-4 items-start">
                    <div className="w-10 h-10 border border-gold/25 flex items-center justify-center shrink-0" style={{ color: "#C9A55A", filter: "drop-shadow(0 0 4px rgba(201,165,90,0.35))" }}>
                      {item.icon}
                    </div>
                    <div className="pt-1">
                      {item.href
                        ? <a href={item.href} className="text-ivory/90 font-sans text-[16px] hover:text-gold transition-colors">{item.main}</a>
                        : <p className="text-ivory/90 font-sans text-[16px]">{item.main}</p>
                      }
                      <p className="text-ivory/60 font-sans text-[14px] mt-0.5">{item.sub}</p>
                      {item.note && <p className="text-ivory/45 font-sans text-[13px] mt-0.5">{item.note}</p>}
                    </div>
                  </li>
                ))}
              </ul>
              <div className="flex flex-wrap gap-3">
                <a href={WA()} target="_blank" rel="noopener noreferrer" className="btn-gold">
                  Reservar por WhatsApp
                </a>
                <a href="tel:972554427" className="btn-outline-ivory">
                  <Phone size={13} strokeWidth={1.5} />
                  Llamar ahora
                </a>
              </div>
            </FadeUp>

            <FadeIn delay={0.2}>
              {/* Pull map up to align with left text block top */}
              <div className="-mt-1 lg:-mt-4 w-full lg:w-[110%]">
                {/* Outer luxury frame */}
                <div
                  className="relative overflow-hidden"
                  style={{
                    border: "1px solid rgba(201,165,90,0.22)",
                    boxShadow: "0 0 0 1px rgba(201,165,90,0.06), 0 20px 50px rgba(0,0,0,0.50)",
                    borderRadius: "1px",
                  }}
                >
                  {/* Subtle gold corner brackets */}
                  <div className="absolute top-0 left-0 w-5 h-5 border-t border-l border-gold/45 z-10 pointer-events-none" />
                  <div className="absolute top-0 right-0 w-5 h-5 border-t border-r border-gold/45 z-10 pointer-events-none" />
                  <div className="absolute bottom-0 left-0 w-5 h-5 border-b border-l border-gold/45 z-10 pointer-events-none" />
                  <div className="absolute bottom-0 right-0 w-5 h-5 border-b border-r border-gold/45 z-10 pointer-events-none" />

                  <div className="relative w-full aspect-[4/3] lg:min-h-[500px] overflow-hidden">
                    {/* Iframe oversized vertically to push Google UI out of the clipping area */}
                    <iframe
                      src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2960.1!2d2.8874!3d42.4241!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2sCarrer+Major+116+La+Jonquera!5e0!3m2!1ses!2ses!4v1234567890"
                      width="100%"
                      height="120%"
                      className="absolute inset-0 -top-[10%]"
                      style={{ border: 0, filter: "grayscale(1) brightness(0.42) contrast(1.12) sepia(0.10)" }}
                      allowFullScreen
                      loading="lazy"
                      referrerPolicy="no-referrer-when-downgrade"
                      title="Tentacion Extensions La Jonquera Girona"
                    />
                    {/* Edge vignette */}
                    <div
                      className="absolute inset-0 pointer-events-none z-[1]"
                      style={{ background: "radial-gradient(ellipse at center, transparent 48%, rgba(8,6,4,0.55) 100%)" }}
                    />
                    {/* Top mask — covers Google map controls */}
                    <div
                      className="absolute top-0 left-0 right-0 h-12 pointer-events-none z-[2]"
                      style={{ background: "linear-gradient(to bottom, rgba(8,6,4,0.82) 0%, rgba(8,6,4,0.20) 70%, transparent 100%)" }}
                    />
                    {/* Bottom mask — covers Google logo */}
                    <div
                      className="absolute bottom-0 left-0 right-0 h-12 pointer-events-none z-[2]"
                      style={{ background: "linear-gradient(to top, rgba(8,6,4,0.82) 0%, rgba(8,6,4,0.20) 70%, transparent 100%)" }}
                    />
                  </div>
                </div>

                <p className="text-ivory/30 text-[10px] font-sans mt-2.5 tracking-[0.18em] text-center uppercase">
                  AP-7 Salida La Jonquera · 5 min frontera
                </p>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════
          §11 FINAL CTA
      ══════════════════════════════════════════════════ */}
      <section className="relative overflow-hidden py-28 lg:py-44 grain" style={{ background: "#0D0804" }}>
        {/* Real CTA background photo */}
        <Image
          src="/images/tentacion/cta-bg.png"
          alt="Extensiones de pelo premium Tentacion"
          fill
          unoptimized
          className="object-cover object-top"
          sizes="100vw"
        />
        <div className="absolute inset-0 pointer-events-none z-[1]" aria-hidden style={{ background: "linear-gradient(to bottom, rgba(0,0,0,0.65) 0%, rgba(8,5,3,0.82) 100%)" }} />
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold/30 to-transparent z-[2] pointer-events-none" />
        <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold/20 to-transparent z-[2] pointer-events-none" />

        <div className="relative z-[10] max-w-[800px] mx-auto px-6 text-center">
          <FadeUp>
            <p className="section-label mb-7">Reserva tu Cita</p>
          </FadeUp>
          <FadeUp delay={0.1}>
            <h2
              className="font-cormorant font-light text-ivory leading-[0.88]"
              style={{ fontSize: "clamp(3.25rem, 8vw, 6.5rem)" }}
            >
              Tu cabello,
              <br />
              <em className="font-playfair italic text-gold-gradient">tu máxima expresión.</em>
            </h2>
          </FadeUp>
          <FadeUp delay={0.2}>
            <p className="text-ivory/55 font-sans text-[16px] leading-[1.75] mt-6 mb-12 max-w-sm mx-auto">
              Primera consulta gratuita y sin compromiso.
              El salón de referencia en extensiones premium de Girona.
            </p>
          </FadeUp>
          <FadeUp delay={0.32}>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href={WA()}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-gold text-[11px] px-16 py-[17px]"
              >
                Reservar Ahora por WhatsApp
              </a>
              <a href="tel:972554427" className="btn-outline-ivory">
                <Phone size={13} strokeWidth={1.5} />
                972 55 44 27
              </a>
            </div>
          </FadeUp>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════
          SERVICE MODAL
      ══════════════════════════════════════════════════ */}
      <AnimatePresence>
        {selectedSvc && (
          <>
            {/* Backdrop */}
            <motion.div
              key="modal-backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.35 }}
              onClick={() => setSelectedSvc(null)}
              className="fixed inset-0 z-[60] bg-black/80 backdrop-blur-sm"
              aria-hidden
            />

            {/* Modal card */}
            <motion.div
              key="modal-card"
              initial={{ opacity: 0, scale: 0.93, y: 32 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              transition={{ duration: 0.48, ease: EASE }}
              className="fixed inset-0 z-[61] flex items-center justify-center p-4 sm:p-6 pointer-events-none"
            >
              <div
                className="relative w-full max-w-[900px] max-h-[92vh] overflow-y-auto bg-luxury border border-ivory/[0.09] shadow-[0_40px_100px_rgba(0,0,0,0.8)] pointer-events-auto"
                role="dialog"
                aria-modal="true"
                aria-label={selectedSvc.title}
              >
                {/* Close button — highly visible */}
                <button
                  onClick={() => setSelectedSvc(null)}
                  className="absolute top-4 right-4 z-20 w-11 h-11 border border-ivory/20 bg-luxury/80 backdrop-blur-sm flex items-center justify-center text-ivory/60 hover:text-gold hover:border-gold/50 transition-all duration-250"
                  aria-label="Cerrar"
                >
                  <X size={17} strokeWidth={1.5} />
                </button>

                {/* Gold top accent line */}
                <div className="h-px bg-gradient-to-r from-transparent via-gold/50 to-transparent" />

                <div className="grid grid-cols-1 md:grid-cols-2">
                  {/* Image panel — with stronger luxury overlay */}
                  <div className="relative aspect-[4/3] md:aspect-auto md:min-h-[460px] overflow-hidden bg-rich">
                    <Image
                      src={selectedSvc.img}
                      alt={selectedSvc.title}
                      fill
                      unoptimized
                      className="object-cover object-center"
                      sizes="(max-width: 768px) 100vw, 430px"
                    />
                    {/* Multi-layer luxury overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent" />
                    <div className="absolute inset-0 bg-gradient-to-r from-black/20 to-transparent" />
                    {/* Service name watermark on image */}
                    <div className="absolute bottom-5 left-5">
                      <p className="text-ivory/60 font-cormorant italic text-[1.1rem] tracking-wide">{selectedSvc.title}</p>
                      <div className="w-8 h-px bg-gold/50 mt-1" />
                    </div>
                  </div>

                  {/* Content panel */}
                  <div className="p-8 lg:p-10 flex flex-col">
                    <p className="section-label mb-3">{selectedSvc.sub}</p>
                    <h3
                      className="font-cormorant font-light text-ivory leading-tight mb-4"
                      style={{ fontSize: "clamp(2rem, 4vw, 3rem)" }}
                    >
                      {selectedSvc.title}
                    </h3>

                    {/* Gold rule */}
                    <div className="w-12 h-px bg-gold/40 mb-5" />

                    {/* Description */}
                    <p className="text-ivory/65 font-sans text-[15px] leading-[1.75] mb-5 flex-1">
                      {selectedSvc.desc}
                    </p>

                    {/* Diagnosis badge */}
                    <div className="flex items-center gap-2.5 mb-5 p-3 border border-gold/15 bg-gold/[0.04]">
                      <Check size={13} strokeWidth={2} className="text-gold shrink-0" />
                      <span className="text-ivory/70 font-sans text-[13px] tracking-[0.05em]">
                        Incluye diagnóstico gratuito
                      </span>
                    </div>

                    {/* Duration + Price */}
                    <div className="border border-ivory/[0.07] mb-6 grid grid-cols-2">
                      <div className="p-4 border-r border-ivory/[0.07]">
                        <p className="text-ivory/30 text-[9px] font-sans tracking-[0.22em] uppercase mb-1.5">Duración aproximada</p>
                        <p className="text-ivory/85 font-cormorant text-[1.25rem] leading-tight">{selectedSvc.duration}</p>
                      </div>
                      <div className="p-4">
                        <p className="text-ivory/30 text-[9px] font-sans tracking-[0.22em] uppercase mb-1.5">Precio</p>
                        <p className="text-gold font-cormorant font-normal text-[1.6rem] leading-none">{selectedSvc.price}</p>
                      </div>
                    </div>

                    {/* WhatsApp CTA — service-specific message */}
                    <a
                      href={WA(selectedSvc.waMsg)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-gold w-full justify-center"
                    >
                      Reservar {selectedSvc.title}
                    </a>
                    <button
                      onClick={() => setSelectedSvc(null)}
                      className="mt-3 text-ivory/25 hover:text-ivory/50 text-[11px] font-sans tracking-[0.15em] uppercase transition-colors duration-200"
                    >
                      Cerrar
                    </button>
                  </div>
                </div>

                {/* Gold bottom accent */}
                <div className="h-px bg-gradient-to-r from-transparent via-gold/25 to-transparent" />
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
