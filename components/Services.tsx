"use client";
import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Clock } from "lucide-react";
import { business } from "@/lib/data";

export default function Services() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="leistungen" ref={ref} className="py-20 md:py-32 bg-[#0A0A0A]">
      <div className="max-w-6xl mx-auto px-5 lg:px-10">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}} className="mb-16">
          <p className="text-[#C9A84C] text-xs font-[family-name:var(--font-inter)] tracking-[0.3em] uppercase mb-4">
            Was wir anbieten
          </p>
          <h2 className="font-[family-name:var(--font-bebas)] text-white text-5xl sm:text-6xl tracking-wide">
            UNSERE LEISTUNGEN
          </h2>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {business.services.map((s, i) => (
            <motion.div
              key={s.name}
              initial={{ opacity: 0, y: 25 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: i * 0.1 }}
              className="bg-[#141414] border border-white/5 rounded-2xl p-6 hover:border-[#C9A84C]/30 transition-all group"
            >
              <div className="flex items-start justify-between mb-3">
                <h3 className="font-[family-name:var(--font-bebas)] text-white text-2xl tracking-wide group-hover:text-[#C9A84C] transition-colors">
                  {s.name}
                </h3>
                <span className="font-[family-name:var(--font-bebas)] text-[#C9A84C] text-2xl tracking-wide">
                  {s.price}
                </span>
              </div>
              <p className="text-white/45 text-sm font-[family-name:var(--font-inter)] font-300 mb-4 leading-relaxed">
                {s.desc}
              </p>
              <div className="flex items-center gap-1.5 text-white/25 text-xs font-[family-name:var(--font-inter)]">
                <Clock size={11} />
                {s.duration}
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div initial={{ opacity: 0 }} animate={inView ? { opacity: 1 } : {}} transition={{ delay: 0.6 }}
          className="mt-10 text-center">
          <a href={`tel:${business.phone}`}
            className="inline-flex items-center gap-2 px-8 py-4 bg-[#C9A84C] text-[#0A0A0A] font-[family-name:var(--font-inter)] font-600 text-sm rounded-full hover:bg-[#E2C06A] transition-colors">
            Termin vereinbaren — {business.phone}
          </a>
        </motion.div>
      </div>
    </section>
  );
}
