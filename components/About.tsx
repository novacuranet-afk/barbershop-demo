"use client";
import { useRef } from "react";
import Image from "next/image";
import { motion, useInView } from "framer-motion";
import { business } from "@/lib/data";

export default function About() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="ueber-uns" ref={ref} className="py-20 md:py-32 bg-[#111111]">
      <div className="max-w-6xl mx-auto px-5 lg:px-10">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          <motion.div initial={{ opacity: 0, x: -30 }} animate={inView ? { opacity: 1, x: 0 } : {}} transition={{ duration: 0.7 }}
            className="relative">
            <div className="relative h-[480px] rounded-2xl overflow-hidden">
              <Image
                src="https://images.unsplash.com/photo-1585747860715-2ba37e788b70?w=800&q=80"
                alt="Black & Sharp Barbershop Innenraum"
                fill
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
            </div>
            <div className="absolute -bottom-5 -right-5 bg-[#C9A84C] text-[#0A0A0A] rounded-2xl p-5 font-[family-name:var(--font-bebas)]">
              <p className="text-4xl leading-none">2018</p>
              <p className="text-sm tracking-widest mt-1">SEIT</p>
            </div>
          </motion.div>

          <motion.div initial={{ opacity: 0, x: 30 }} animate={inView ? { opacity: 1, x: 0 } : {}} transition={{ duration: 0.7, delay: 0.15 }}>
            <p className="text-[#C9A84C] text-xs font-[family-name:var(--font-inter)] tracking-[0.3em] uppercase mb-4">
              Unsere Geschichte
            </p>
            <h2 className="font-[family-name:var(--font-bebas)] text-white text-5xl sm:text-6xl tracking-wide leading-tight mb-6">
              MEHR ALS NUR<br />
              <span className="text-[#C9A84C]">EIN HAARSCHNITT</span>
            </h2>
            <p className="text-white/55 font-[family-name:var(--font-inter)] font-300 leading-relaxed mb-8">
              Wir glauben, dass ein guter Haarschnitt mehr ist als Handwerk — er ist Ausdruck von Persönlichkeit.
              Seit 2018 schaffen wir im Herzen Heidelbergs einen Ort wo Männer sich wohlfühlen, gut behandelt werden
              und mit einem Ergebnis rausgehen das zu ihnen passt.
            </p>

            <div className="grid gap-4">
              {business.values.map((v, i) => (
                <motion.div key={v.title}
                  initial={{ opacity: 0, y: 15 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: 0.3 + i * 0.1 }}
                  className="flex items-start gap-4 bg-[#141414] border border-white/5 rounded-xl p-4">
                  <span className="text-2xl">{v.icon}</span>
                  <div>
                    <p className="font-[family-name:var(--font-bebas)] text-white text-xl tracking-wide mb-1">{v.title}</p>
                    <p className="text-white/45 text-sm font-[family-name:var(--font-inter)] font-300">{v.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
