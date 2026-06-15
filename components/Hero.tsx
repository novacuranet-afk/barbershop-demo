"use client";
import Image from "next/image";
import { motion } from "framer-motion";
import { Phone, ChevronDown } from "lucide-react";
import { business } from "@/lib/data";

export default function Hero() {
  return (
    <section className="relative h-screen min-h-[640px] flex items-center overflow-hidden">
      <Image
        src="https://images.unsplash.com/photo-1503951914875-452162b0f3f1?w=1920&q=85"
        alt="Black & Sharp Barbershop Heidelberg"
        fill
        className="object-cover object-center"
        priority
      />
      <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/70 to-black/30" />
      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />

      <div className="relative z-10 max-w-6xl mx-auto px-5 lg:px-10 w-full">
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }}
          className="inline-flex items-center gap-2 bg-[#C9A84C]/15 border border-[#C9A84C]/30 rounded-full px-4 py-1.5 mb-6">
          <span className="w-1.5 h-1.5 rounded-full bg-[#C9A84C]" />
          <span className="text-[#C9A84C] text-xs font-[family-name:var(--font-inter)] tracking-widest uppercase">
            Heidelbergs Premium Barbershop
          </span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
          className="font-[family-name:var(--font-bebas)] text-white leading-none mb-6"
          style={{ fontSize: "clamp(4rem, 12vw, 9rem)" }}
        >
          MEISTER<br />
          <span className="text-[#C9A84C]">DES</span><br />
          HANDWERKS
        </motion.h1>

        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.55 }}
          className="flex items-center gap-2 mb-4">
          <div className="flex gap-0.5">
            {[...Array(5)].map((_, i) => (
              <span key={i} className="text-[#C9A84C] text-lg">★</span>
            ))}
          </div>
          <span className="text-white/70 text-sm font-[family-name:var(--font-inter)]">
            {business.rating} · {business.reviews} Google-Bewertungen
          </span>
        </motion.div>

        <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.65 }}
          className="text-white/60 text-base sm:text-lg font-[family-name:var(--font-inter)] font-300 max-w-lg mb-10 leading-relaxed">
          {business.description}
        </motion.p>

        <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.8 }}
          className="flex flex-col sm:flex-row gap-4">
          <a href={`tel:${business.phone}`}
            className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-[#C9A84C] text-[#0A0A0A] font-[family-name:var(--font-inter)] font-600 text-sm rounded-full hover:bg-[#E2C06A] transition-colors shadow-lg shadow-yellow-900/20">
            <Phone size={15} />
            Jetzt anrufen
          </a>
          <a href="#leistungen"
            className="inline-flex items-center justify-center gap-2 px-8 py-4 border border-white/25 text-white font-[family-name:var(--font-inter)] text-sm rounded-full hover:bg-white/10 transition-colors">
            Leistungen ansehen
          </a>
        </motion.div>
      </div>

      <motion.a href="#leistungen" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.2 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-white/30 hover:text-white/60 transition-colors">
        <motion.div animate={{ y: [0, 6, 0] }} transition={{ repeat: Infinity, duration: 2 }}>
          <ChevronDown size={22} />
        </motion.div>
      </motion.a>
    </section>
  );
}
