import Link from "next/link";
import { MapPin, Phone, Clock, Instagram, Facebook, ExternalLink } from "lucide-react";

const WHATSAPP_NUMBER = "34972554427";
const WHATSAPP_MSG = encodeURIComponent(
  "Hola, me gustaría reservar una cita. ¿Tenéis disponibilidad esta semana?"
);
const MAPS_URL = "https://maps.google.com/?q=Carrer+Major+116+La+Jonquera+Girona+Spain";

export default function Footer() {
  return (
    <footer className="bg-luxury text-ivory/70">
      {/* Top border accent */}
      <div className="h-px bg-gradient-to-r from-transparent via-gold/40 to-transparent" />

      {/* Main footer content */}
      <div className="max-w-7xl mx-auto px-6 lg:px-12 py-7 lg:py-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 items-start">

          {/* Brand column */}
          <div className="lg:col-span-5">
            <div className="mb-5">
              <img
                src="/icons/logo.png"
                alt="Tentacion Extensions"
                className="w-[100px] h-auto object-contain"
              />
            </div>

            <p className="text-[14px] font-sans leading-[1.75] text-ivory/70 max-w-[320px] mb-5">
              Especialistas en extensiones de pelo natural en La Jonquera, Girona.
              Atendemos a clientes de Figueres, Girona y de toda la zona fronteriza.
            </p>

            <p className="text-[14px] font-cormorant italic text-gold/90">
              Para nuestras clientas internacionales — Justo al otro lado de la frontera.
            </p>

            {/* Divider */}
            <div className="h-px bg-ivory/[0.08] my-5 max-w-[320px]" />

            {/* Social links */}
            <div className="flex gap-3">
              {[
                { href: "https://www.instagram.com/tentacionextensions", icon: <Instagram size={14} />, label: "Instagram" },
                { href: "https://www.facebook.com/tentacionextensions", icon: <Facebook size={14} />, label: "Facebook" },
                { href: "https://www.tiktok.com/@tentacionextensions", icon: <span className="text-[10px] font-bold">TT</span>, label: "TikTok" },
              ].map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.label}
                  className="w-9 h-9 border border-ivory/10 flex items-center justify-center text-ivory/40 hover:border-gold/50 hover:text-gold transition-all duration-300"
                >
                  {s.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Nav column */}
          <div className="lg:col-span-2">
            <p className="section-label-light text-gold/75 mb-5">Menú</p>
            <ul className="space-y-3.5">
              {[
                { href: "/", label: "Inicio" },
                { href: "/servicios", label: "Servicios" },
                { href: "/galeria", label: "Galería" },
                { href: "/faq", label: "FAQ" },
                { href: "/contacto", label: "Contacto" },
              ].map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-[14px] font-sans font-medium text-ivory/75 hover:text-gold transition-colors duration-200"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact column */}
          <div className="lg:col-span-5">
            <p className="section-label-light text-gold/75 mb-5">Contacto</p>
            <ul className="space-y-5">
              <li className="flex gap-3.5 items-start">
                <MapPin size={17} strokeWidth={1.75} className="mt-0.5 shrink-0" style={{ color: "#C9A55A", filter: "drop-shadow(0 0 3px rgba(201,165,90,0.4))" }} />
                <div>
                  <p className="text-[15px] font-sans text-ivory/80 leading-relaxed">
                    Carrer Major, 116<br />17700 La Jonquera, Girona
                  </p>
                  <a
                    href={MAPS_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 mt-1 text-[12px] font-sans text-gold/70 hover:text-gold transition-colors duration-200 tracking-[0.1em] uppercase"
                  >
                    <ExternalLink size={10} strokeWidth={1.5} />
                    Ver en Google Maps
                  </a>
                </div>
              </li>
              <li className="flex gap-3.5 items-center">
                <Phone size={17} strokeWidth={1.75} className="shrink-0" style={{ color: "#C9A55A", filter: "drop-shadow(0 0 3px rgba(201,165,90,0.4))" }} />
                <a href="tel:972554427" className="text-[15px] font-sans text-ivory/80 hover:text-gold transition-colors">
                  972 55 44 27
                </a>
              </li>
              <li className="flex gap-3.5 items-center">
                <Instagram size={17} strokeWidth={1.75} className="shrink-0" style={{ color: "#C9A55A", filter: "drop-shadow(0 0 3px rgba(201,165,90,0.4))" }} />
                <a
                  href="https://www.instagram.com/tentacionextensions"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[15px] font-sans text-ivory/80 hover:text-gold transition-colors"
                >
                  @tentacionextensions
                </a>
              </li>
              <li className="flex gap-3.5 items-start">
                <Clock size={17} strokeWidth={1.75} className="mt-0.5 shrink-0" style={{ color: "#C9A55A", filter: "drop-shadow(0 0 3px rgba(201,165,90,0.4))" }} />
                <div className="text-[15px] font-sans text-ivory/80 leading-relaxed">
                  Lun – Vie: 09:00 – 18:00<br />
                  Sábado: 09:00 – 14:00<br />
                  Domingo: Cerrado
                </div>
              </li>
            </ul>

            <a
              href={`https://wa.me/${WHATSAPP_NUMBER}?text=${WHATSAPP_MSG}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 mt-7 text-[11px] font-sans font-semibold tracking-[0.2em] uppercase text-gold border border-gold/35 px-6 py-3.5 hover:bg-gold hover:text-luxury hover:border-gold transition-all duration-300"
            >
              Reservar por WhatsApp
            </a>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-ivory/5">
        <div className="max-w-7xl mx-auto px-6 lg:px-12 py-5 flex flex-col sm:flex-row items-center justify-between gap-2">
          <p className="text-[12px] font-sans text-ivory/35">
            © {new Date().getFullYear()} Peluqueria Tentacion Extensions · La Jonquera, Girona
          </p>
          <p className="text-[12px] font-sans text-ivory/25">
            Carrer Major 116 · 17700 · Tel. 972 55 44 27
          </p>
        </div>
      </div>
    </footer>
  );
}
