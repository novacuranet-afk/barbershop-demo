"use client";
import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { business } from "@/lib/data";

export default function Reviews() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="bewertungen" ref={ref} className="py-20 md:py-32 bg-[#0A0A0A]">
      <div className="max-w-6xl mx-auto px-5 lg:px-10">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}} className="text-center mb-14">
          <p className="text-[#C9A84C] text-xs font-[family-name:var(--font-inter)] tracking-[0.3em] uppercase mb-4">
            Was Kunden sagen
          </p>
          <h2 className="font-[family-name:var(--font-bebas)] text-white text-5xl sm:text-6xl tracking-wide mb-4">
            BEWERTUNGEN
          </h2>
          <div className="flex items-center justify-center gap-3">
            <div className="flex gap-1">
              {[...Array(5)].map((_, i) => <span key={i} className="text-[#C9A84C] text-2xl">★</span>)}
            </div>
            <span className="text-white text-2xl font-[family-name:var(--font-bebas)] tracking-widest">{business.rating}</span>
            <span className="text-white/40 text-sm font-[family-name:var(--font-inter)]">· {business.reviews} Bewertungen auf Google</span>
          </div>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-5">
          {business.testimonials.map((t, i) => (
            <motion.div key={t.name}
              initial={{ opacity: 0, y: 25 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: i * 0.12 }}
              className="bg-[#141414] border border-white/5 rounded-2xl p-6">
              <div className="flex gap-0.5 mb-4">
                {[...Array(t.stars)].map((_, j) => <span key={j} className="text-[#C9A84C]">★</span>)}
              </div>
              <p className="text-white/65 text-sm font-[family-name:var(--font-inter)] font-300 leading-relaxed mb-5">
                „{t.text}"
              </p>
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-[#C9A84C]/20 flex items-center justify-center text-[#C9A84C] font-[family-name:var(--font-bebas)] text-lg">
                  {t.name[0]}
                </div>
                <span className="text-white text-sm font-[family-name:var(--font-inter)] font-500">{t.name}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
