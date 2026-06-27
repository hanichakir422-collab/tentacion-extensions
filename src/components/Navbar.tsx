"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, Phone, ArrowRight } from "lucide-react";

const leftLinks = [
  { href: "/servicios", label: "Servicios" },
  { href: "/galeria", label: "Galería" },
];
const rightLinks = [
  { href: "/faq", label: "FAQ" },
  { href: "/contacto", label: "Contacto" },
];

const PHONE = "972554427";
const PHONE_DISPLAY = "972 55 44 27";
const WHATSAPP_NUMBER = "34972554427";
const WHATSAPP_MSG = encodeURIComponent(
  "Hola, me gustaría pedir cita para extensiones de pelo. ¿Tenéis disponibilidad?"
);

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 80);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => { setMobileOpen(false); }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [mobileOpen]);

  const isHome = pathname === "/";
  const isTransparent = isHome && !scrolled;

  const linkClass = (href: string) =>
    `text-[12px] font-sans font-semibold tracking-[0.16em] uppercase transition-all duration-300 ${
      pathname === href
        ? "text-gold"
        : isTransparent
        ? "text-ivory/80 hover:text-ivory"
        : "text-ivory/70 hover:text-ivory"
    }`;

  return (
    <>
      {/* ─── Desktop / Tablet Header ─────────────────────────────────── */}
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-700 ${
          scrolled
            ? "bg-luxury border-b border-ivory/[0.06]"
            : isHome
            ? "bg-transparent"
            : "bg-luxury/90 backdrop-blur-sm"
        }`}
      >
        <div className="relative flex items-center justify-between h-[72px] lg:h-[88px] px-6 lg:px-14">

          {/* ── Left nav (desktop) ── */}
          <nav className="hidden lg:flex items-center gap-10">
            {leftLinks.map((l) => (
              <Link key={l.href} href={l.href} className={linkClass(l.href)}>
                {l.label}
              </Link>
            ))}
          </nav>

          {/* ── Center logo (absolutely centered) ── */}
          <Link
            href="/"
            className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-[2%] lg:-translate-y-[15%] flex items-center select-none"
            aria-label="Tentacion Extensions — inicio"
          >
            <img
              src="/icons/logo.png"
              alt="Tentacion Extensions"
              className="w-[95px] h-[95px] lg:w-[118px] lg:h-[118px] object-contain drop-shadow-[0_0_14px_rgba(212,175,55,0.45)]"
            />
          </Link>

          {/* ── Right nav + CTA (desktop) ── */}
          <div className="hidden lg:flex items-center gap-8">
            {rightLinks.map((l) => (
              <Link key={l.href} href={l.href} className={linkClass(l.href)}>
                {l.label}
              </Link>
            ))}
            <a
              href={`https://wa.me/${WHATSAPP_NUMBER}?text=${WHATSAPP_MSG}`}
              target="_blank"
              rel="noopener noreferrer"
              className="ml-2 bg-gold text-luxury text-[10px] font-sans font-semibold tracking-[0.18em] uppercase px-6 py-3 hover:bg-ivory transition-colors duration-300"
            >
              Reservar
            </a>
          </div>

          {/* ── Mobile toggle ── */}
          <button
            className="lg:hidden ml-auto text-ivory p-1"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Menú"
          >
            {mobileOpen ? <X size={22} strokeWidth={1.5} /> : <Menu size={22} strokeWidth={1.5} />}
          </button>
        </div>
      </header>

      {/* ─── Mobile Menu ─────────────────────────────────────────────── */}
      <div
        className={`fixed inset-0 z-40 bg-luxury flex flex-col justify-between px-8 py-12 lg:hidden transition-all duration-500 ${
          mobileOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
      >
        {/* Top: logo */}
        <div className="flex items-center">
          <img
            src="/icons/logo.png"
            alt="Tentacion Extensions"
            className="w-[90px] h-[90px] object-contain drop-shadow-[0_0_12px_rgba(212,175,55,0.4)]"
          />
        </div>

        {/* Center: links */}
        <nav className="flex flex-col gap-1">
          {[...leftLinks, ...rightLinks].map((l, i) => (
            <Link
              key={l.href}
              href={l.href}
              className={`font-cormorant font-light leading-none py-4 border-b border-ivory/[0.07] transition-colors duration-200 flex items-center justify-between ${
                pathname === l.href ? "text-gold" : "text-ivory/80 hover:text-gold"
              }`}
              style={{ fontSize: "clamp(2rem, 8vw, 2.75rem)" }}
            >
              {l.label}
              <ArrowRight size={18} strokeWidth={1} className="text-gold/40" />
            </Link>
          ))}
        </nav>

        {/* Bottom: CTAs */}
        <div className="space-y-3">
          <a
            href={`https://wa.me/${WHATSAPP_NUMBER}?text=${WHATSAPP_MSG}`}
            target="_blank"
            rel="noopener noreferrer"
            className="block w-full text-center bg-gold text-luxury text-[11px] font-sans font-semibold tracking-[0.2em] uppercase py-4 hover:bg-ivory transition-colors"
          >
            Reservar por WhatsApp
          </a>
          <a
            href={`tel:${PHONE}`}
            className="flex items-center justify-center gap-2 text-ivory/30 text-xs font-sans hover:text-gold transition-colors"
          >
            <Phone size={13} strokeWidth={1.5} />
            {PHONE_DISPLAY}
          </a>
        </div>
      </div>
    </>
  );
}
