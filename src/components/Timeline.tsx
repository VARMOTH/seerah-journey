"use client";

import { useMemo, useRef } from "react";
import { motion, useInView } from "framer-motion";
import { SEERAH_EVENTS, ERAS } from "@/data/seerah-events";
import { useSeerahStore } from "@/store/useSeerahStore";
import { useEventUrl } from "@/hooks/useEventUrl";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import TimelineEvent from "./TimelineEvent";
import EventFilters from "./EventFilters";
import TimelineProgress from "./TimelineProgress";

export default function Timeline() {
  const headerRef = useRef<HTMLDivElement>(null);
  const headerInView = useInView(headerRef, { once: true, margin: "-60px" });
  const reducedMotion = useReducedMotion();
  const { activeEra, searchQuery, filterEra, filterCategory } = useSeerahStore();

  useEventUrl();

  const filteredEvents = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return SEERAH_EVENTS.filter((event) => {
      if (filterEra && event.era !== filterEra) return false;
      if (filterCategory && event.category !== filterCategory) return false;
      if (!query) return true;
      return (
        event.titleAr.includes(query) ||
        event.descriptionAr.includes(query) ||
        event.locationName?.includes(query) ||
        event.dateHijri.includes(query) ||
        event.dateCE.includes(query)
      );
    });
  }, [searchQuery, filterEra, filterCategory]);

  const motionProps = reducedMotion
    ? { initial: false, animate: {} }
    : {
        initial: { opacity: 0, y: 25 },
        animate: headerInView ? { opacity: 1, y: 0 } : {},
        transition: { duration: 0.7, ease: "easeOut" as const },
      };

  return (
    <div className="relative px-4 md:px-8 py-12">
      <TimelineProgress />

      <div ref={headerRef} className="mb-6">
        <motion.div {...motionProps}>
          <h2 className="font-arabic text-3xl lg:text-4xl font-bold text-gradient-gold mb-3">
            رحلة السيرة النبوية
          </h2>
          <p className="text-heritage-500 text-sm leading-relaxed max-w-lg">
            تجوّل في أبرز المحطات من حياة النبي محمد ﷺ.
            مرّر لاستكشاف الأحداث والخريطة تتحرك تلقائيًا.
          </p>
        </motion.div>

        <motion.div
          initial={reducedMotion ? false : { opacity: 0, y: 15 }}
          animate={reducedMotion || headerInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="flex items-center gap-4 mt-5 flex-wrap"
          role="list"
          aria-label="العصور التاريخية"
        >
          {ERAS.map((era) => (
            <div
              key={era.id}
              role="listitem"
              className="flex items-center gap-2 transition-all duration-500"
              style={{ opacity: !activeEra || activeEra === era.id ? 1 : 0.35 }}
            >
              <div
                className="w-2.5 h-2.5 rounded-full transition-all duration-500"
                style={{
                  background: era.color,
                  boxShadow: activeEra === era.id ? `0 0 12px ${era.color}70` : "none",
                  transform: activeEra === era.id ? "scale(1.3)" : "scale(1)",
                }}
                aria-hidden="true"
              />
              <span className="font-arabic text-heritage-300 text-sm">{era.nameAr}</span>
            </div>
          ))}
        </motion.div>
      </div>

      <EventFilters
        visibleCount={filteredEvents.length}
        totalCount={SEERAH_EVENTS.length}
      />

      <div className="relative" role="feed" aria-label="أحداث السيرة النبوية">
        {filteredEvents.length === 0 ? (
          <div className="text-center py-16 text-heritage-500 font-arabic">
            <p className="text-lg mb-2">لا توجد أحداث مطابقة</p>
            <p className="text-sm">جرّب تعديل البحث أو الفلاتر</p>
          </div>
        ) : (
          filteredEvents.map((event, i) => (
            <TimelineEvent key={event.id} event={event} index={i} />
          ))
        )}

        {filteredEvents.length > 0 && (
          <motion.div
            initial={reducedMotion ? false : { scale: 0, opacity: 0 }}
            whileInView={reducedMotion ? {} : { scale: 1, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, type: "spring" }}
            className="flex items-center gap-3 pt-4 pr-[3px]"
          >
            <div
              className="w-6 h-6 rounded-full flex items-center justify-center glow-pulse"
              style={{ background: "linear-gradient(135deg, #C9A84C, #7D6830)" }}
            >
              <span className="text-[10px]" aria-hidden="true">
                ☪
              </span>
            </div>
            <span className="text-heritage-500 text-xs font-arabic">
              صلى الله عليه وسلم
            </span>
          </motion.div>
        )}
      </div>
    </div>
  );
}
