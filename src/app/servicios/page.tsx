import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { Check, ArrowRight, Phone } from "lucide-react";

export const metadata: Metadata = {
  title: "Servicios de Extensiones de Pelo Premium | Tentacion Extensions La Jonquera",
  description:
    "Extensiones Tape-In, Queratina, Nano Rings, Botox Capilar, Coloración y más. Servicios premium de peluquería en La Jonquera, Girona. Reserva tu cita ahora.",
  keywords: [
    "extensiones de pelo La Jonquera",
    "extensiones queratina Girona",
    "tape-in extensiones Girona",
    "nano rings La Jonquera",
    "botox capilar Girona",
    "coloración premium Girona",
    "peluquería extensiones Figueres",
  ],
};

const WHATSAPP = "34972554427";
const WA = (msg: string) =>
  `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(msg)}`;

/* ─── Service Data ────────────────────────────────────────────────────────── */
/*
 * Image assignment — every service has a UNIQUE photo:
 *   service-tape.png     → Tape-In
 *   service-keratin.png  → Queratina
 *   service-nano.png     → Nano Rings
 *   service-botox.png    → Botox Capilar
 *   gallery-04.png       → Alisado  (long straight silk blonde hair)
 *   gallery-03.png       → Tratamientos Capilares  (rich-color extensions)
 *   service-balayage.png → Coloración Premium
 *   gallery-02.png       → Balayage & Mechas  (labelled "Balayage Premium")
 *   service-corte.png    → Corte Mujer
 *   service-eventos.png  → Peinados y Eventos
 */

const extensiones = [
  {
    id: "tape-in",
    num: "01",
    title: "Tape-In",
    subtitle: "La técnica más demandada",
    desc: "Extensiones adhesivas de aplicación rápida y resultado absolutamente natural. Perfectas para añadir longitud y volumen sin daño capilar. Reutilizables hasta 3 veces con el mantenimiento adecuado.",
    duration: "2 – 3 horas",
    price: "Desde €180",
    img: "/images/tentacion/service-tape.png",
    waMsg: "Hola, me gustaría reservar una cita para Tape-In. ¿Tenéis disponibilidad esta semana?",
    benefits: [
      "Aplicación sin calor ni productos químicos",
      "Indetectables al tacto y a la vista",
      "Reutilizables hasta 3 veces",
    ],
  },
  {
    id: "queratina",
    num: "02",
    title: "Queratina / Fusión",
    subtitle: "Máxima durabilidad natural",
    desc: "Técnica de fusión mechón a mechón con queratina caliente. El método más duradero del mercado: hasta 4 meses con mantenimiento. Integración completamente indetectable con cualquier tipo de cabello.",
    duration: "3 – 5 horas",
    price: "Desde €250",
    img: "/images/tentacion/service-keratin.png",
    waMsg: "Hola, me gustaría reservar una cita para Queratina. ¿Tenéis disponibilidad esta semana?",
    benefits: [
      "Duración de 3 a 4 meses",
      "Mayor naturalidad en el movimiento",
      "Apta para cabello rizado y liso",
    ],
  },
  {
    id: "nano-rings",
    num: "03",
    title: "Nano Rings",
    subtitle: "Sin adhesivos ni calor",
    desc: "Micro-anillos de aluminio de última generación. La técnica más delicada y discreta, ideal para cabello fino o sensible. No utiliza adhesivos ni calor, por lo que preserva la máxima salud capilar.",
    duration: "3 – 4 horas",
    price: "Desde €220",
    img: "/images/tentacion/service-nano.png",
    waMsg: "Hola, me gustaría reservar una cita para Nano Rings. ¿Tenéis disponibilidad esta semana?",
    benefits: [
      "Sin calor ni adhesivos",
      "Ideal para cabello fino y sensible",
      "Fácil mantenimiento y reposición",
    ],
  },
];

const tratamientos = [
  {
    id: "botox-capilar",
    num: "04",
    title: "Botox Capilar",
    subtitle: "Regeneración profunda",
    desc: "Tratamiento de reconstrucción intensiva que rellena, hidrata y alisa la fibra capilar desde el interior. Resultado inmediato: cabello suave, brillante y sin frizz. Perfecto antes o después de las extensiones.",
    duration: "1 – 2 horas",
    price: "Desde €90",
    img: "/images/tentacion/service-botox.png",
    waMsg: "Hola, me gustaría reservar una cita para Botox Capilar. ¿Tenéis disponibilidad esta semana?",
    benefits: [
      "Resultado liso e hidratado al instante",
      "Sin formol — seguro para el cabello",
      "Compatible con extensiones de pelo",
    ],
  },
  {
    id: "alisado",
    num: "05",
    title: "Alisado Profesional",
    subtitle: "Lisura duradera y saludable",
    desc: "Alisado semipermanente de alta gama con los mejores productos del mercado. Elimina el encrespamiento y reduce el volumen hasta 6 meses. Resultados graduales para un efecto completamente natural.",
    duration: "2 – 3 horas",
    price: "Desde €120",
    img: "/images/tentacion/gallery-04.png",
    waMsg: "Hola, me gustaría reservar una cita para Alisado Profesional. ¿Tenéis disponibilidad esta semana?",
    benefits: [
      "Duración de hasta 6 meses",
      "Eliminación total del frizz",
      "Apto para cabello teñido y con mechas",
    ],
  },
  {
    id: "tratamientos-capilares",
    num: "06",
    title: "Tratamientos Capilares",
    subtitle: "Nutrición y reparación",
    desc: "Tratamientos personalizados de nutrición profunda, hidratación y reparación. Formulados para potenciar la salud del cabello antes y después de las extensiones. Seleccionamos el protocolo perfecto para cada tipo de cabello.",
    duration: "45 – 90 min",
    price: "Desde €50",
    img: "/images/tentacion/gallery-03.png",
    waMsg: "Hola, me gustaría reservar una cita para Tratamiento Capilar. ¿Tenéis disponibilidad esta semana?",
    benefits: [
      "Protocolos personalizados por tipo de cabello",
      "Fórmulas de alta concentración sin sulfatos",
      "Potencia el brillo y la suavidad",
    ],
  },
];

const coloracion = [
  {
    id: "coloracion-premium",
    num: "07",
    title: "Coloración Premium",
    subtitle: "Color, matiz y corrección",
    desc: "Desde coloraciones naturales hasta correcciones de color complejas. Utilizamos las mejores marcas para garantizar tonos vibrantes, duraderos y respetuosos con la fibra capilar. Servicio disponible también sobre extensiones.",
    duration: "2 – 3 horas",
    price: "Desde €70",
    img: "/images/tentacion/service-balayage.png",
    waMsg: "Hola, me gustaría reservar una cita para Coloración Premium. ¿Tenéis disponibilidad esta semana?",
    benefits: [
      "Coloración 100% personalizada",
      "Compatible con extensiones de pelo",
      "Técnicas de corrección avanzadas",
    ],
  },
  {
    id: "balayage",
    num: "08",
    title: "Balayage & Mechas",
    subtitle: "Editorial · Babylights · Californianas",
    desc: "Técnicas avanzadas de iluminación para un efecto soleado, natural y degradado perfectamente integrado con tus extensiones. Nuestras coloristas especializadas logran resultados de revista.",
    duration: "3 – 4 horas",
    price: "Desde €100",
    img: "/images/tentacion/gallery-02.png",
    waMsg: "Hola, me gustaría reservar una cita para Balayage y Mechas. ¿Tenéis disponibilidad esta semana?",
    benefits: [
      "Efecto degradado absolutamente natural",
      "Perfecta integración con extensiones",
      "Técnica Balayage · Babylights · Californianas",
    ],
  },
];

const estilos = [
  {
    id: "corte-mujer",
    num: "09",
    title: "Corte Mujer",
    subtitle: "Diseño y precisión",
    desc: "Cortes de cabello femeninos de alta precisión. Desde melenas largas estructuradas hasta cortes modernos con capas. Estudiamos la forma del rostro y textura del cabello para el resultado más favorecedor.",
    duration: "45 – 75 min",
    price: "Desde €35",
    img: "/images/tentacion/service-corte.png",
    waMsg: "Hola, me gustaría reservar una cita para Corte de Cabello. ¿Tenéis disponibilidad esta semana?",
    benefits: [
      "Análisis previo de cara y cabello",
      "Técnicas de precisión avanzadas",
      "Asesoramiento de estilo personalizado",
    ],
  },
  {
    id: "peinados-eventos",
    num: "10",
    title: "Peinados y Eventos",
    subtitle: "Bodas · Noches especiales",
    desc: "Peinados de alta peluquería para bodas, comuniones, eventos y ocasiones especiales. Incluimos prueba previa y ajuste del resultado. También disponemos de packs completos novia con peluquería y maquillaje.",
    duration: "1 – 2 horas",
    price: "Desde €60",
    img: "/images/tentacion/service-eventos.png",
    waMsg: "Hola, me gustaría reservar una cita para Peinado/Evento. ¿Tenéis disponibilidad esta semana?",
    benefits: [
      "Prueba previa incluida (bodas)",
      "Pack novia completo disponible",
      "Ondas, recogidos y semi-recogidos",
    ],
  },
];

/* ─── Service Card Component ─────────────────────────────────────────────── */
function ServiceCard({ svc, reverse = false }: {
  svc: typeof extensiones[0];
  reverse?: boolean;
}) {
  return (
    <article
      id={svc.id}
      className="grid grid-cols-1 lg:grid-cols-2 gap-0 group"
    >
      {/* Image — unique per service */}
      <div className={`relative aspect-[4/3] lg:aspect-auto lg:min-h-[440px] overflow-hidden bg-rich ${reverse ? "order-2 lg:order-2" : "order-2 lg:order-1"}`}>
        <Image
          src={svc.img}
          alt={`${svc.title} — Tentacion Extensions La Jonquera`}
          fill
          unoptimized
          className="object-cover object-center group-hover:scale-[1.04] transition-transform duration-700"
          sizes="(max-width: 1024px) 100vw, 50vw"
        />
        {/* Subtle dark overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/25 via-transparent to-transparent" />
        {/* Service number watermark */}
        <div className="absolute top-5 left-5">
          <span className="font-sans text-[10px] text-ivory/30 tracking-[0.3em]">{svc.num}</span>
        </div>
      </div>

      {/* Content */}
      <div className={`bg-luxury border-b border-ivory/[0.05] p-10 lg:p-14 flex flex-col justify-center ${reverse ? "order-1 lg:order-1" : "order-1 lg:order-2"}`}>
        <p className="section-label mb-3">{svc.subtitle}</p>
        <h2
          className="font-cormorant font-light text-ivory leading-tight mb-5"
          style={{ fontSize: "clamp(2rem, 3.5vw, 3rem)" }}
        >
          {svc.title}
        </h2>

        {/* Gold rule */}
        <div className="w-10 h-px bg-gold/40 mb-5" />

        <p className="text-ivory/68 font-sans text-[16px] leading-[1.78] mb-6">
          {svc.desc}
        </p>

        <ul className="space-y-3 mb-7">
          {svc.benefits.map((b) => (
            <li key={b} className="flex items-start gap-3">
              <Check size={12} className="text-gold shrink-0 mt-[4px]" strokeWidth={2.5} />
              <span className="text-ivory/65 text-[15px] font-sans leading-snug">{b}</span>
            </li>
          ))}
        </ul>

        <div className="grid grid-cols-2 border border-ivory/[0.08] mb-7">
          <div className="p-4 border-r border-ivory/[0.08]">
            <p className="text-ivory/40 text-[9px] font-sans tracking-[0.22em] uppercase mb-1.5">Duración</p>
            <p className="text-ivory/85 font-cormorant text-[1.25rem] leading-tight">{svc.duration}</p>
          </div>
          <div className="p-4">
            <p className="text-ivory/40 text-[9px] font-sans tracking-[0.22em] uppercase mb-1.5">Precio</p>
            <p className="text-gold font-cormorant font-normal text-[1.6rem] leading-tight">{svc.price}</p>
          </div>
        </div>

        <a
          href={WA(svc.waMsg)}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-gold self-start"
        >
          Reservar {svc.title}
          <ArrowRight size={14} strokeWidth={1.5} />
        </a>
      </div>
    </article>
  );
}

/* ─── Category Header ────────────────────────────────────────────────────── */
function CategoryHeader({ label, title }: { label: string; title: React.ReactNode }) {
  return (
    <div className="py-12 px-6 lg:px-14 border-b border-ivory/[0.06]">
      <div className="max-w-[1400px] mx-auto">
        <p className="section-label mb-4">{label}</p>
        <h2
          className="font-cormorant font-light text-ivory leading-[0.9]"
          style={{ fontSize: "clamp(2.25rem, 5vw, 3.75rem)" }}
        >
          {title}
        </h2>
      </div>
    </div>
  );
}

/* ─── Page ───────────────────────────────────────────────────────────────── */
export default function ServiciosPage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-luxury pt-36 pb-24 grain">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-14">
          <p className="section-label mb-6">Servicios Premium</p>
          <h1
            className="font-cormorant font-light text-ivory leading-[0.88]"
            style={{ fontSize: "clamp(3.5rem, 9vw, 7rem)" }}
          >
            Excelencia en
            <br />
            <em className="font-playfair italic text-gold">cada detalle.</em>
          </h1>
          <p className="mt-8 text-ivory/60 font-sans text-[15px] leading-relaxed max-w-lg">
            Descubre todos nuestros servicios de alta peluquería en La Jonquera.
            Desde extensiones de pelo natural hasta tratamientos regeneradores
            y coloración premium.
          </p>
        </div>
      </section>

      {/* ── §1 EXTENSIONES ── */}
      <section className="bg-luxury">
        <CategoryHeader
          label="Extensiones de Pelo Natural"
          title={<>El arte de<br /><em className="font-playfair italic text-gold">añadir vida a tu melena.</em></>}
        />
        <div className="divide-y divide-ivory/[0.05]">
          {extensiones.map((svc, i) => (
            <ServiceCard key={svc.id} svc={svc} reverse={i % 2 === 1} />
          ))}
        </div>
      </section>

      {/* ── §2 TRATAMIENTOS ── */}
      <section className="bg-rich">
        <CategoryHeader
          label="Tratamientos Capilares"
          title={<>Salud y belleza<br /><em className="font-playfair italic text-gold">desde la raíz.</em></>}
        />
        <div className="divide-y divide-ivory/[0.05]">
          {tratamientos.map((svc, i) => (
            <ServiceCard key={svc.id} svc={svc} reverse={i % 2 === 1} />
          ))}
        </div>
      </section>

      {/* ── §3 COLORACIÓN ── */}
      <section className="bg-luxury">
        <CategoryHeader
          label="Coloración & Mechas"
          title={<>Color que<br /><em className="font-playfair italic text-gold">define tu estilo.</em></>}
        />
        <div className="divide-y divide-ivory/[0.05]">
          {coloracion.map((svc, i) => (
            <ServiceCard key={svc.id} svc={svc} reverse={i % 2 === 1} />
          ))}
        </div>
      </section>

      {/* ── §4 ESTILISMO ── */}
      <section className="bg-rich">
        <CategoryHeader
          label="Corte & Estilismo"
          title={<>El toque final<br /><em className="font-playfair italic text-gold">de perfección.</em></>}
        />
        <div className="divide-y divide-ivory/[0.05]">
          {estilos.map((svc, i) => (
            <ServiceCard key={svc.id} svc={svc} reverse={i % 2 === 1} />
          ))}
        </div>
      </section>

      {/* ── §5 CONSULTA GRATUITA CTA ── */}
      <section className="bg-gold py-20">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-14 flex flex-col lg:flex-row items-center justify-between gap-8">
          <div>
            <p className="text-luxury/60 text-[10px] font-sans tracking-[0.3em] uppercase mb-2">Consulta Gratuita</p>
            <h2
              className="font-cormorant text-luxury leading-tight font-light"
              style={{ fontSize: "clamp(1.75rem, 4vw, 2.75rem)" }}
            >
              ¿No sabes qué técnica es la ideal para ti?
            </h2>
            <p className="text-luxury/60 font-sans text-[14px] mt-2 max-w-md">
              Pide una consulta gratuita. Nuestras expertas evaluarán tu cabello y te
              recomendarán el servicio perfecto para tu objetivo.
            </p>
          </div>
          <div className="flex flex-col sm:flex-row gap-3 shrink-0">
            <a
              href={WA("Hola, me gustaría reservar una consulta gratuita para extensiones de pelo. ¿Tenéis disponibilidad esta semana?")}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 bg-luxury text-gold px-10 py-4 text-[10px] font-sans font-semibold tracking-[0.2em] uppercase hover:bg-ivory transition-colors duration-300"
            >
              Consulta Gratuita por WhatsApp
            </a>
            <a
              href="tel:972554427"
              className="inline-flex items-center justify-center gap-2 border border-luxury/25 text-luxury/70 px-8 py-4 text-[10px] font-sans font-semibold tracking-[0.2em] uppercase hover:border-luxury hover:text-luxury transition-colors duration-300"
            >
              <Phone size={14} />
              972 55 44 27
            </a>
          </div>
        </div>
      </section>

      {/* ── §6 QUICK LINKS ── */}
      <section className="bg-luxury py-14 border-t border-ivory/[0.05]">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-14 flex flex-wrap gap-4 items-center justify-between">
          <p className="text-ivory/30 font-sans text-[13px]">
            Explora más sobre Tentacion Extensions
          </p>
          <div className="flex flex-wrap gap-3">
            <Link href="/galeria" className="btn-outline-ivory">
              Ver Galería
            </Link>
            <Link href="/faq" className="btn-outline-ivory">
              Preguntas Frecuentes
            </Link>
            <Link href="/contacto" className="btn-outline-ivory">
              Cómo Llegar
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
