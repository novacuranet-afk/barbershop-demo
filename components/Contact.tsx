"use client";
import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Phone, MapPin, Clock, ExternalLink } from "lucide-react";
import { business } from "@/lib/data";

export default function Contact() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="kontakt" ref={ref} className="py-20 md:py-32 bg-[#111111]">
      <div className="max-w-6xl mx-auto px-5 lg:px-10">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}} className="mb-14">
          <p className="text-[#C9A84C] text-xs font-[family-name:var(--font-inter)] tracking-[0.3em] uppercase mb-4">
            Wo du uns findest
          </p>
          <h2 className="font-[family-name:var(--font-bebas)] text-white text-5xl sm:text-6xl tracking-wide">
            KONTAKT & ANFAHRT
          </h2>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-10">
          <motion.div initial={{ opacity: 0, x: -20 }} animate={inView ? { opacity: 1, x: 0 } : {}} transition={{ delay: 0.1 }}
            className="space-y-5">
            <div className="bg-[#141414] border border-white/5 rounded-2xl p-6">
              <p className="text-[#C9A84C] text-xs font-[family-name:var(--font-inter)] tracking-widest uppercase mb-4">Adresse</p>
              <address className="not-italic">
                <div className="flex items-start gap-3">
                  <MapPin size={16} className="text-[#C9A84C] mt-0.5 shrink-0" />
                  <div>
                    <p className="text-white font-[family-name:var(--font-inter)] font-500">{business.name}</p>
                    <p className="text-white/55 text-sm font-[family-name:var(--font-inter)] font-300">{business.address}</p>
                  </div>
                </div>
              </address>
              <a href="https://maps.google.com/?q=Rohrbacher+Str+22+69115+Heidelberg" target="_blank" rel="noopener noreferrer"
                className="mt-4 inline-flex items-center gap-2 text-[#C9A84C] text-sm font-[family-name:var(--font-inter)] hover:text-[#E2C06A] transition-colors">
                <ExternalLink size={13} /> Route planen
              </a>
            </div>

            <div className="bg-[#141414] border border-white/5 rounded-2xl p-6">
              <p className="text-[#C9A84C] text-xs font-[family-name:var(--font-inter)] tracking-widest uppercase mb-4">Telefon</p>
              <a href={`tel:${business.phone}`} className="flex items-center gap-3 text-white hover:text-[#C9A84C] transition-colors">
                <Phone size={16} className="text-[#C9A84C]" />
                <span className="font-[family-name:var(--font-inter)] font-500 text-lg">{business.phone}</span>
              </a>
            </div>

            <div className="bg-[#141414] border border-white/5 rounded-2xl p-6">
              <p className="text-[#C9A84C] text-xs font-[family-name:var(--font-inter)] tracking-widest uppercase mb-4 flex items-center gap-2">
                <Clock size={12} /> Öffnungszeiten
              </p>
              <table className="w-full">
                <tbody>
                  {business.hours.map((h) => (
                    <tr key={h.day} className="border-b border-white/5 last:border-0">
                      <td className="py-2.5 text-white/50 text-sm font-[family-name:var(--font-inter)]">{h.day}</td>
                      <td className="py-2.5 text-right text-white text-sm font-[family-name:var(--font-inter)] font-500">
                        {h.time}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </motion.div>

          <motion.div initial={{ opacity: 0, x: 20 }} animate={inView ? { opacity: 1, x: 0 } : {}} transition={{ delay: 0.2 }}
            className="rounded-2xl overflow-hidden h-full min-h-[400px]">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2598.8!2d8.6821!3d49.4070!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x4797c10b6b3c0001%3A0x0!2sRohrbacher+Str.+22%2C+69115+Heidelberg!5e0!3m2!1sde!2sde!4v1"
              width="100%"
              height="100%"
              style={{ border: 0, minHeight: "400px" }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Black & Sharp Standort"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
