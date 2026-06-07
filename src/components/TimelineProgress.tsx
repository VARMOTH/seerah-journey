"use client";

import { SEERAH_EVENTS } from "@/data/seerah-events";
import { useSeerahStore } from "@/store/useSeerahStore";
import { toArabicNumerals } from "@/lib/utils";

export default function TimelineProgress() {
  const { activeEvent } = useSeerahStore();

  if (!activeEvent) return null;

  const currentIndex = SEERAH_EVENTS.findIndex((e) => e.id === activeEvent.id);
  const progress = ((currentIndex + 1) / SEERAH_EVENTS.length) * 100;

  return (
    <div
      className="sticky top-16 z-30 -mx-4 md:-mx-8 px-4 md:px-8 py-3 mb-6"
      style={{
        background: "rgba(5, 5, 7, 0.85)",
        backdropFilter: "blur(12px)",
        borderBottom: "1px solid rgba(85, 72, 34, 0.12)",
      }}
      role="progressbar"
      aria-valuenow={currentIndex + 1}
      aria-valuemin={1}
      aria-valuemax={SEERAH_EVENTS.length}
      aria-label={`التقدم في الرحلة: الحدث ${currentIndex + 1} من ${SEERAH_EVENTS.length}`}
    >
      <div className="flex items-center justify-between mb-2">
        <span className="text-xs text-heritage-500 font-arabic truncate max-w-[60%]">
          {activeEvent.titleAr}
        </span>
        <span className="text-xs text-heritage-400 font-arabic">
          {toArabicNumerals(currentIndex + 1)} / {toArabicNumerals(SEERAH_EVENTS.length)}
        </span>
      </div>
      <div
        className="h-1 rounded-full overflow-hidden"
        style={{ background: "rgba(85, 72, 34, 0.2)" }}
      >
        <div
          className="h-full rounded-full transition-all duration-500 ease-out"
          style={{
            width: `${progress}%`,
            background: "linear-gradient(to left, #C9A84C, #2DD4A8)",
          }}
        />
      </div>
    </div>
  );
}
