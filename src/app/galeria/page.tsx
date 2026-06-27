import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Phone } from "lucide-react";

export const metadata: Metadata = {
  title: "Galería de Transformaciones | Tentacion Extensions La Jonquera",
  description:
    "Resultados reales de extensiones de pelo en La Jonquera, Girona. Transformaciones con Tape-In, Queratina y Nano Rings. Antes y después reales.",
  keywords: [
    "galería extensiones pelo Girona",
    "antes después extensiones La Jonquera",
    "resultados extensiones capilares",
    "fotos extensiones Tentacion",
  ],
};

const WHATSAPP = "34972554427";
const WHATSAPP_MSG = encodeURIComponent(
  "Hola, he visto vuestra galería y me gustaría pedir cita para extensiones de pelo. ¿Tenéis disponibilidad?"
);

const photos = [
  {
    src: "/images/tentacion/gallery-01.png",
    alt: "Coloración fucsia intensa extensiones pelo largo — Tentacion Extensions La Jonquera",
    label: "Coloración Premium",
    span: "row-span-2",
  },
  {
    src: "/images/tentacion/gallery-02.png",
    alt: "Balayage premium extensiones rizado castaño a rubio — Tentacion La Jonquera",
    label: "Balayage Premium",
    span: "",
  },
  {
    src: "/images/tentacion/gallery-03.png",
    alt: "Extensiones personalizadas con color — Peluquería Tentacion La Jonquera",
    label: "Extensiones · Color",
    span: "",
  },
  {
    src: "/images/tentacion/gallery-04.png",
    alt: "Extensiones rubio ceniza liso largo — Tentacion Extensions La Jonquera",
    label: "Resultado Seda",
    span: "row-span-2",
  },
  {
    src: "/images/tentacion/gallery-05.png",
    alt: "Coloración roja intensa extensiones rizadas — Tentacion Extensions",
    label: "Rojo Intenso",
    span: "",
  },
  {
    src: "/images/tentacion/gallery-06.png",
    alt: "Extensiones rubio rizado volumen natural — Tentacion Extensions",
    label: "Volumen Natural",
    span: "",
  },
];

export default function GaleriaPage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-luxury pt-36 pb-20 grain">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-14">
          <p className="section-label mb-6">Galería de Estilo</p>
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
            <h1
              className="font-cormorant font-light text-ivory leading-[0.88]"
              style={{ fontSize: "clamp(3rem, 8vw, 6rem)" }}
            >
              Resultados reales.<br />
              <em className="font-playfair italic text-gold">Máxima confianza.</em>
            </h1>
            <p className="text-ivory/45 font-sans text-[14px] leading-relaxed max-w-sm lg:mb-1">
              Cada imagen es una transformación real realizada en nuestro salón de La Jonquera.
              Sin filtros. Sin edición. Solo resultados.
            </p>
          </div>
        </div>
      </section>

      {/* Gallery grid */}
      <section className="bg-rich sp">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-14">
          {/* Masonry-style grid */}
          <div className="columns-1 sm:columns-2 md:columns-3 gap-4 space-y-4">
            {photos.map((photo, i) => (
              <div
                key={i}
                className={`break-inside-avoid group relative overflow-hidden ${
                  i === 0 || i === 3 ? "aspect-[3/4]" : "aspect-square"
                }`}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={photo.src}
                  alt={photo.alt}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                {/* Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-luxury/75 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                {/* Gold border on hover */}
                <div className="absolute inset-0 border border-gold/0 group-hover:border-gold/25 transition-all duration-500 pointer-events-none z-10" />
                <div className="absolute bottom-0 left-0 right-0 px-5 py-4 translate-y-full group-hover:translate-y-0 transition-transform duration-500 z-20"
                  style={{ background: "linear-gradient(to top, rgba(8,8,8,0.9) 0%, transparent 100%)" }}>
                  <div className="flex items-center gap-2">
                    <span className="block w-4 h-px bg-gold/70 shrink-0" />
                    <p className="text-ivory/95 font-cormorant text-[1.05rem] tracking-[0.04em]">{photo.label}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Instagram CTA */}
          <div className="mt-16 border border-ivory/[0.06] p-8 lg:p-12 flex flex-col lg:flex-row items-center justify-between gap-8">
            <div>
              <p className="section-label mb-3">Síguenos en Instagram</p>
              <h3
                className="font-cormorant font-light text-ivory"
                style={{ fontSize: "clamp(1.5rem, 3.5vw, 2.5rem)" }}
              >
                Más transformaciones en
                <em className="font-playfair italic text-gold ml-2">@tentacionextensions</em>
              </h3>
              <p className="text-ivory/40 font-sans text-[13px] mt-2">
                Publicamos resultados reales cada semana. Únete a nuestra comunidad.
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-3 shrink-0">
              <a
                href="https://www.instagram.com/tentacionextensions"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-gold"
              >
                Ver Instagram
                <ArrowRight size={14} strokeWidth={1.5} />
              </a>
              <a
                href={`https://wa.me/${WHATSAPP}?text=${WHATSAPP_MSG}`}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-outline-ivory"
              >
                Reservar Cita
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="bg-luxury py-20">
        <div className="max-w-[900px] mx-auto px-6 text-center">
          <p className="section-label mb-5">¿Lista para tu transformación?</p>
          <h2
            className="font-cormorant font-light text-ivory leading-[0.9] mb-8"
            style={{ fontSize: "clamp(2.5rem, 6vw, 4.5rem)" }}
          >
            Tú podrías ser<br />
            <em className="font-playfair italic text-gold">la siguiente.</em>
          </h2>
          <p className="text-ivory/45 font-sans text-[14px] mb-10 max-w-md mx-auto">
            Reserva tu cita de extensiones de pelo premium en La Jonquera.
            Primera consulta gratuita y sin compromiso.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href={`https://wa.me/${WHATSAPP}?text=${WHATSAPP_MSG}`}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-gold text-[11px] px-12 py-[16px]"
            >
              Reservar por WhatsApp
            </a>
            <a href="tel:972554427" className="btn-outline-ivory">
              <Phone size={14} strokeWidth={1.5} />
              972 55 44 27
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
