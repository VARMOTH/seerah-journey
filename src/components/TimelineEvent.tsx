"use client";

import { useRef, useEffect, useCallback, useState, type KeyboardEvent, type MouseEvent } from "react";
import { motion, useInView } from "framer-motion";
import { type SeerahEvent, getCategoryConfig } from "@/data/seerah-events";
import { useSeerahStore } from "@/store/useSeerahStore";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { scrollToCenter } from "@/lib/utils";

interface Props {
  event: SeerahEvent;
  index: number;
}

export default function TimelineEvent({ event, index }: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const { activeEvent, setActiveEvent, setActiveEra } = useSeerahStore();
  const reducedMotion = useReducedMotion();
  const [copied, setCopied] = useState(false);

  const isInView = useInView(ref, {
    margin: "-42% 0px -42% 0px",
  });

  const isActive = activeEvent?.id === event.id;
  const category = getCategoryConfig(event.category);

  useEffect(() => {
    if (isInView) {
      setActiveEvent(event);
      setActiveEra(event.era);
    }
  }, [isInView, event, setActiveEvent, setActiveEra]);

  const handleSelect = useCallback(() => {
    setActiveEvent(event);
    setActiveEra(event.era);
    if (ref.current) scrollToCenter(ref.current);
  }, [event, setActiveEvent, setActiveEra]);

  const handleKeyDown = useCallback(
    (e: KeyboardEvent) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        handleSelect();
      }
    },
    [handleSelect]
  );

  const handleShare = useCallback(
    async (e: MouseEvent) => {
      e.stopPropagation();
      const url = `${window.location.origin}${window.location.pathname}?event=${event.id}`;
      try {
        await navigator.clipboard.writeText(url);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
      } catch {
        /* clipboard unavailable */
      }
    },
    [event.id]
  );

  const cardMotion = reducedMotion
    ? {}
    : {
        initial: { opacity: 0, x: 40, y: 10 },
        whileInView: { opacity: 1, x: 0, y: 0 },
        viewport: { once: true, margin: "-15%" },
        transition: { duration: 0.6, delay: index * 0.02, ease: [0.21, 0.47, 0.32, 0.98] as const },
      };

  return (
    <article
      ref={ref}
      id={`event-${event.id}`}
      className="relative flex items-start gap-5 w-full group/event"
      aria-current={isActive ? "step" : undefined}
    >
      <div className="flex flex-col items-center flex-shrink-0 pt-6" aria-hidden="true">
        <motion.div
          initial={reducedMotion ? false : { scale: 0 }}
          whileInView={reducedMotion ? {} : { scale: 1 }}
          viewport={{ once: true, margin: "-20%" }}
          transition={{ duration: 0.4, type: "spring", stiffness: 300 }}
        >
          <div
            className="w-4 h-4 rounded-full border-[2.5px] transition-all duration-500"
            style={{
              borderColor: isActive ? category.color : `${category.color}80`,
              background: isActive ? `${category.color}50` : `${category.color}20`,
              boxShadow: isActive
                ? `0 0 20px ${category.color}60, 0 0 40px ${category.color}20`
                : "none",
              transform: isActive ? "scale(1.3)" : "scale(1)",
            }}
          />
        </motion.div>
        <div
          className="w-px flex-1 mt-2 transition-opacity duration-500"
          style={{
            background: `linear-gradient(to bottom, ${category.color}40, transparent)`,
            opacity: 0.6,
          }}
        />
      </div>

      <motion.div {...cardMotion} className="flex-1 min-w-0 pb-10">
        <div
          role="button"
          tabIndex={0}
          aria-label={`${event.titleAr} — ${event.dateHijri}`}
          className={`p-5 rounded-2xl transition-all duration-500 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-heritage-400/50 ${isActive ? "glass-card-active" : "glass-card"}`}
          onClick={handleSelect}
          onKeyDown={handleKeyDown}
        >
          <div className="flex items-start justify-between gap-2 mb-3">
            <div
              className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-semibold"
              style={{
                background: `${category.color}12`,
                color: category.color,
                border: `1px solid ${category.color}25`,
              }}
            >
              <span aria-hidden="true">{category.icon}</span>
              <span>{category.label}</span>
            </div>
            <button
              type="button"
              onClick={handleShare}
              className="text-xs text-heritage-600 hover:text-heritage-300 transition-colors px-2 py-0.5 rounded-md hover:bg-white/5 shrink-0"
              aria-label={copied ? "تم نسخ الرابط" : "مشاركة الحدث"}
              title="نسخ رابط الحدث"
            >
              {copied ? "✓ نُسخ" : "↗ مشاركة"}
            </button>
          </div>

          <h3
            className="font-arabic text-lg font-bold mb-2 leading-relaxed transition-colors duration-300"
            style={{ color: isActive ? "#F0D78F" : "#F9EDCC" }}
          >
            {event.titleAr}
          </h3>

          <div className="flex items-center gap-2 mb-3 flex-wrap">
            <time className="text-xs px-2 py-0.5 rounded-md bg-heritage-800/60 text-heritage-300 font-medium">
              {event.dateHijri}
            </time>
            <time className="text-xs px-2 py-0.5 rounded-md bg-heritage-800/40 text-heritage-500">
              {event.dateCE}
            </time>
          </div>

          <p className="text-heritage-400 text-sm leading-[1.9]">{event.descriptionAr}</p>

          {event.locationName && (
            <div className="flex items-center gap-2 mt-3">
              <span
                className="text-xs flex items-center gap-1 transition-colors duration-300"
                style={{ color: isActive ? "#C9A84C" : "#7D6830" }}
              >
                <span aria-hidden="true">📍</span>
                {event.locationName}
              </span>
              {isActive && !reducedMotion && (
                <motion.span
                  initial={{ opacity: 0, x: -8 }}
                  animate={{ opacity: 1, x: 0 }}
                  className="text-xs text-heritage-400"
                >
                  ← يُعرض على الخريطة
                </motion.span>
              )}
            </div>
          )}

          {event.sources && event.sources.length > 0 && (
            <details className="mt-4 group/sources">
              <summary className="text-xs text-heritage-500 cursor-pointer hover:text-heritage-300 transition-colors list-none flex items-center gap-1">
                <span className="group-open/sources:rotate-90 transition-transform inline-block" aria-hidden="true">
                  ▸
                </span>
                المصادر ({event.sources.length})
              </summary>
              <ul className="mt-2 space-y-1 pr-3">
                {event.sources.map((source) => (
                  <li key={`${source.title}-${source.reference}`} className="text-xs text-heritage-600">
                    <span className="text-heritage-400">{source.title}</span>
                    {source.reference && (
                      <span className="text-heritage-700"> — {source.reference}</span>
                    )}
                  </li>
                ))}
              </ul>
            </details>
          )}
        </div>
      </motion.div>
    </article>
  );
}
