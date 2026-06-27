import type { Metadata } from "next";
import { MapPin, Phone, Clock, Instagram } from "lucide-react";

export const metadata: Metadata = {
  title: "Contacto y Ubicación | Tentacion Extensions La Jonquera, Girona",
  description:
    "Salón Tentacion Extensions en Carrer Major 116, La Jonquera, Girona. Teléfono: 972 55 44 27. A 5 minutos de la frontera francesa. Reserva tu cita por WhatsApp.",
  keywords: [
    "peluquería La Jonquera contacto",
    "extensiones pelo Girona teléfono",
    "Tentacion Extensions dirección",
    "salón extensiones frontera francesa",
    "cómo llegar La Jonquera peluquería",
  ],
};

const WHATSAPP = "34972554427";
const WHATSAPP_MSG = encodeURIComponent(
  "Hola, me gustaría pedir cita para extensiones de pelo. ¿Tenéis disponibilidad?"
);

export default function ContactoPage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-luxury pt-36 pb-20 grain">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-14">
          <p className="section-label mb-6">Contacto y Ubicación</p>
          <h1
            className="font-cormorant font-light text-ivory leading-[0.88]"
            style={{ fontSize: "clamp(3rem, 8vw, 6rem)" }}
          >
            Visítanos en<br />
            <em className="font-playfair italic text-gold">La Jonquera.</em>
          </h1>
          <p className="mt-6 text-ivory/45 font-sans text-[15px] leading-relaxed max-w-lg">
            Estamos en Carrer Major, 116 — a 5 minutos de la frontera francesa
            y con fácil acceso desde toda la provincia de Girona.
          </p>
        </div>
      </section>

      {/* Contact info + map */}
      <section className="bg-rich sp">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-14">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
            {/* Info */}
            <div>
              <div className="space-y-8 mb-12">
                <div className="flex gap-5">
                  <div className="w-10 h-10 border border-gold/20 flex items-center justify-center shrink-0">
                    <MapPin size={15} className="text-gold" strokeWidth={1.5} />
                  </div>
                  <div>
                    <p className="text-ivory/40 text-[10px] font-sans tracking-[0.25em] uppercase mb-2">Dirección</p>
                    <p className="text-ivory/85 font-sans text-[15px]">Carrer Major, 116</p>
                    <p className="text-ivory/55 font-sans text-[14px]">17700 La Jonquera, Girona</p>
                    <p className="text-ivory/30 font-sans text-[12px] mt-1">A 5 minutos de la frontera francesa · AP-7 salida La Jonquera</p>
                  </div>
                </div>

                <div className="flex gap-5">
                  <div className="w-10 h-10 border border-gold/20 flex items-center justify-center shrink-0">
                    <Phone size={15} className="text-gold" strokeWidth={1.5} />
                  </div>
                  <div>
                    <p className="text-ivory/40 text-[10px] font-sans tracking-[0.25em] uppercase mb-2">Teléfono y WhatsApp</p>
                    <a
                      href="tel:972554427"
                      className="text-ivory/85 font-sans text-[15px] hover:text-gold transition-colors"
                    >
                      972 55 44 27
                    </a>
                    <p className="text-ivory/30 font-sans text-[12px] mt-1">Llamadas y mensajes WhatsApp · Respuesta en minutos</p>
                  </div>
                </div>

                <div className="flex gap-5">
                  <div className="w-10 h-10 border border-gold/20 flex items-center justify-center shrink-0">
                    <Clock size={15} className="text-gold" strokeWidth={1.5} />
                  </div>
                  <div>
                    <p className="text-ivory/40 text-[10px] font-sans tracking-[0.25em] uppercase mb-2">Horario de Apertura</p>
                    <div className="space-y-1">
                      <div className="flex justify-between gap-8">
                        <span className="text-ivory/55 font-sans text-[14px]">Lunes – Viernes</span>
                        <span className="text-ivory/85 font-sans text-[14px]">09:00 – 18:00</span>
                      </div>
                      <div className="flex justify-between gap-8">
                        <span className="text-ivory/55 font-sans text-[14px]">Sábado</span>
                        <span className="text-ivory/85 font-sans text-[14px]">09:00 – 14:00</span>
                      </div>
                      <div className="flex justify-between gap-8">
                        <span className="text-ivory/55 font-sans text-[14px]">Domingo</span>
                        <span className="text-ivory/30 font-sans text-[14px]">Cerrado</span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="flex gap-5">
                  <div className="w-10 h-10 border border-gold/20 flex items-center justify-center shrink-0">
                    <Instagram size={15} className="text-gold" strokeWidth={1.5} />
                  </div>
                  <div>
                    <p className="text-ivory/40 text-[10px] font-sans tracking-[0.25em] uppercase mb-2">Redes Sociales</p>
                    <a
                      href="https://www.instagram.com/tentacionextensions"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-ivory/85 font-sans text-[15px] hover:text-gold transition-colors"
                    >
                      @tentacionextensions
                    </a>
                    <p className="text-ivory/30 font-sans text-[12px] mt-1">Síguenos para ver resultados reales y novedades</p>
                  </div>
                </div>
              </div>

              {/* CTA buttons */}
              <div className="flex flex-wrap gap-3">
                <a
                  href={`https://wa.me/${WHATSAPP}?text=${WHATSAPP_MSG}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-gold"
                >
                  Reservar por WhatsApp
                </a>
                <a
                  href="tel:972554427"
                  className="btn-outline-ivory"
                >
                  <Phone size={14} strokeWidth={1.5} />
                  Llamar ahora
                </a>
              </div>
            </div>

            {/* Map */}
            <div>
              <div className="relative w-full aspect-[4/3] overflow-hidden border border-ivory/[0.06]">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2960.1!2d2.8874!3d42.4241!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2sCarrer+Major+116+La+Jonquera!5e0!3m2!1ses!2ses!4v1234567890"
                  width="100%"
                  height="100%"
                  style={{ border: 0, filter: "grayscale(1) brightness(0.55) contrast(1.15)" }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Mapa Tentacion Extensions La Jonquera Girona"
                />
              </div>
              <a
                href="https://maps.google.com/?q=Carrer+Major+116+La+Jonquera+Girona"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 mt-4 text-ivory/30 hover:text-gold text-[11px] font-sans tracking-[0.15em] uppercase transition-colors"
              >
                <MapPin size={12} strokeWidth={1.5} />
                Abrir en Google Maps
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* How to get here */}
      <section className="bg-luxury py-16 border-t border-ivory/[0.05]">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-14">
          <p className="section-label mb-10">Cómo Llegar</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                from: "Desde Girona",
                info: "Por la AP-7 Norte o por la N-II dirección La Jonquera. Aproximadamente 45 minutos.",
              },
              {
                from: "Desde Figueres",
                info: "Por la N-II dirección norte, 25 minutos. Fácil acceso directo.",
              },
              {
                from: "Desde Perpignan (Francia)",
                info: "Por la autopista A9 hasta el paso fronterizo del Pertus. 5 minutos desde la frontera.",
              },
              {
                from: "En transporte público",
                info: "Autobús desde Girona o Figueres con parada en La Jonquera. Consulta horarios en Moovit.",
              },
            ].map((item) => (
              <div key={item.from} className="border-t border-gold/20 pt-6">
                <p className="text-gold font-cormorant text-[1.1rem] mb-2">{item.from}</p>
                <p className="text-ivory/45 font-sans text-[13px] leading-relaxed">{item.info}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* International clients note */}
      <section className="bg-gold py-10">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-14 flex flex-col sm:flex-row items-center gap-4 justify-between">
          <p className="font-cormorant text-luxury text-[1.2rem] italic">
            Para nuestras clientas internacionales — A solo 5 minutos cruzando la frontera.
          </p>
          <a
            href={`https://wa.me/${WHATSAPP}?text=${encodeURIComponent("Hola, vengo desde Francia y me gustaría pedir cita para extensiones de pelo. ¿Tenéis disponibilidad?")}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 bg-luxury text-gold px-8 py-3 text-[10px] font-sans font-semibold tracking-[0.2em] uppercase hover:bg-ivory transition-colors duration-300 shrink-0"
          >
            Reservar Ahora
          </a>
        </div>
      </section>
    </>
  );
}
