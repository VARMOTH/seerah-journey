"use client";

import { motion } from "framer-motion";
import dynamic from "next/dynamic";
import Timeline from "@/components/Timeline";
import { SEERAH_EVENTS, ERAS, getUniqueLocationCount } from "@/data/seerah-events";
import { toArabicNumerals } from "@/lib/utils";
import { useReducedMotion } from "@/hooks/useReducedMotion";

const MapView = dynamic(() => import("@/components/MapView"), {
  ssr: false,
  loading: () => (
    <div
      className="w-full h-full flex items-center justify-center"
      style={{ background: "#0A0A0F" }}
      role="status"
      aria-label="جاري تحميل الخريطة"
    >
      <div className="flex flex-col items-center gap-3">
        <div className="w-8 h-8 border-2 border-heritage-400 border-t-transparent rounded-full animate-spin" />
        <p className="text-heritage-500 text-sm font-arabic">جاري تحميل الخريطة…</p>
      </div>
    </div>
  ),
});

export default function HomePage() {
  const reducedMotion = useReducedMotion();
  const eventCount = SEERAH_EVENTS.length;
  const locationCount = getUniqueLocationCount();

  const fadeUp = (delay: number) =>
    reducedMotion
      ? {}
      : {
          initial: { opacity: 0, y: 20 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.8, delay },
        };

  return (
    <>
      <section
        id="hero"
        className="relative flex flex-col items-center justify-center text-center px-6 pt-20 pb-28 overflow-hidden min-h-[85vh]"
      >
        <div
          className="absolute top-[-200px] left-1/2 -translate-x-1/2 w-[800px] h-[800px] rounded-full pointer-events-none"
          style={{
            background: "radial-gradient(circle, rgba(201,168,76,0.07) 0%, transparent 65%)",
          }}
        />
        <div
          className="absolute bottom-[-150px] left-[-100px] w-[500px] h-[500px] rounded-full pointer-events-none"
          style={{
            background: "radial-gradient(circle, rgba(45,212,168,0.04) 0%, transparent 65%)",
          }}
        />

        <motion.p {...fadeUp(0.1)} className="font-arabic text-heritage-400 text-xl md:text-2xl mb-5">
          بِسْمِ اللَّهِ الرَّحْمَنِ الرَّحِيمِ
        </motion.p>

        <motion.h1
          {...(reducedMotion
            ? {}
            : {
                initial: { opacity: 0, y: 30 },
                animate: { opacity: 1, y: 0 },
                transition: { duration: 0.8, delay: 0.25 },
              })}
          className="font-arabic text-5xl md:text-7xl font-extrabold text-gradient-gold mb-5 leading-tight max-w-4xl"
        >
          السيرة النبوية الشريفة
        </motion.h1>

        <motion.p
          {...fadeUp(0.4)}
          className="text-heritage-400 text-base md:text-lg max-w-xl mb-10 leading-relaxed"
        >
          رحلة تفاعلية غامرة في حياة النبي محمد ﷺ.
          مرّر في الأحداث والخريطة تتحرك تلقائيًا إلى كل موقع تاريخي.
        </motion.p>

        <motion.div {...fadeUp(0.55)}>
          <a href="#seerah" className="btn-primary text-base">
            <span aria-hidden="true">☪</span> ابدأ الرحلة
          </a>
        </motion.div>

        <motion.div
          {...fadeUp(0.7)}
          className="flex items-center gap-10 mt-16 flex-wrap justify-center"
        >
          <Stat value={toArabicNumerals(23)} label="سنة من الوحي" />
          <Stat value={toArabicNumerals(eventCount)} label="حدثًا رئيسيًا" />
          <Stat value={toArabicNumerals(ERAS.length)} label="عصور تاريخية" />
          <Stat value={`+${toArabicNumerals(locationCount)}`} label="موقع على الخريطة" />
        </motion.div>

        {!reducedMotion && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 1.2 }}
            className="absolute bottom-8"
            aria-hidden="true"
          >
            <motion.div
              animate={{ y: [0, 8, 0] }}
              transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
              className="text-heritage-500 text-2xl"
            >
              ↓
            </motion.div>
          </motion.div>
        )}
      </section>

      <section id="seerah" className="relative">
        <div
          className="h-px w-full"
          style={{
            background: "linear-gradient(to left, transparent, #C9A84C40, transparent)",
          }}
        />

        <div className="seerah-experience">
          <div className="map-column">
            <MapView />
          </div>
          <div className="timeline-column">
            <Timeline />
          </div>
        </div>
      </section>
    </>
  );
}

function Stat({ value, label }: { value: string; label: string }) {
  return (
    <div className="text-center">
      <p className="text-2xl md:text-3xl font-arabic font-bold text-heritage-300">{value}</p>
      <p className="text-heritage-600 text-xs mt-1">{label}</p>
    </div>
  );
}
