"use client";

import { ERAS, type EventCategory, getCategoryConfig } from "@/data/seerah-events";
import { useSeerahStore } from "@/store/useSeerahStore";

const ALL_CATEGORIES: EventCategory[] = [
  "REVELATION",
  "BATTLE",
  "MIGRATION",
  "TREATY",
  "SOCIAL",
  "MIRACLE",
  "OTHER",
];

interface Props {
  visibleCount: number;
  totalCount: number;
}

export default function EventFilters({ visibleCount, totalCount }: Props) {
  const {
    searchQuery,
    setSearchQuery,
    filterEra,
    setFilterEra,
    filterCategory,
    setFilterCategory,
    clearFilters,
  } = useSeerahStore();

  const hasFilters = searchQuery || filterEra || filterCategory;

  return (
    <div className="mb-8 space-y-4">
      {/* شريط البحث */}
      <div className="relative">
        <label htmlFor="event-search" className="sr-only">
          البحث في الأحداث
        </label>
        <input
          id="event-search"
          type="search"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="ابحث في الأحداث…"
          className="w-full px-4 py-2.5 pr-10 rounded-xl text-sm font-arabic transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-heritage-400/40"
          style={{
            background: "rgba(34, 34, 47, 0.55)",
            border: "1px solid rgba(85, 72, 34, 0.25)",
            color: "#F9EDCC",
          }}
        />
        <span
          className="absolute right-3 top-1/2 -translate-y-1/2 text-heritage-600 text-sm pointer-events-none"
          aria-hidden="true"
        >
          ⌕
        </span>
      </div>

      {/* فلاتر العصور */}
      <div className="flex items-center gap-2 flex-wrap" role="group" aria-label="تصفية حسب العصر">
        <button
          type="button"
          onClick={() => setFilterEra(null)}
          className={`px-3 py-1 rounded-full text-xs font-arabic transition-all duration-200 ${
            !filterEra
              ? "bg-heritage-400/20 text-heritage-200 border border-heritage-400/40"
              : "text-heritage-500 border border-transparent hover:text-heritage-300"
          }`}
        >
          الكل
        </button>
        {ERAS.map((era) => (
          <button
            key={era.id}
            type="button"
            onClick={() => setFilterEra(filterEra === era.id ? null : era.id)}
            className="px-3 py-1 rounded-full text-xs font-arabic transition-all duration-200"
            style={{
              background: filterEra === era.id ? `${era.color}20` : "transparent",
              color: filterEra === era.id ? era.color : "#7D6830",
              border: `1px solid ${filterEra === era.id ? `${era.color}50` : "transparent"}`,
            }}
          >
            {era.nameAr}
          </button>
        ))}
      </div>

      {/* فلاتر التصنيفات */}
      <div className="flex items-center gap-2 flex-wrap" role="group" aria-label="تصفية حسب التصنيف">
        {ALL_CATEGORIES.map((cat) => {
          const config = getCategoryConfig(cat);
          const isActive = filterCategory === cat;
          return (
            <button
              key={cat}
              type="button"
              onClick={() => setFilterCategory(isActive ? null : cat)}
              aria-label={config.label}
              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs transition-all duration-200"
              style={{
                background: isActive ? `${config.color}18` : "transparent",
                color: isActive ? config.color : "#7D6830",
                border: `1px solid ${isActive ? `${config.color}35` : "rgba(85,72,34,0.15)"}`,
              }}
            >
              <span aria-hidden="true">{config.icon}</span>
              {config.label}
            </button>
          );
        })}
      </div>

      {/* عداد النتائج */}
      <div className="flex items-center justify-between text-xs text-heritage-600">
        <span>
          {visibleCount === totalCount
            ? `${totalCount} حدث`
            : `${visibleCount} من ${totalCount} حدث`}
        </span>
        {hasFilters && (
          <button
            type="button"
            onClick={clearFilters}
            className="text-heritage-400 hover:text-heritage-200 transition-colors"
          >
            مسح الفلاتر
          </button>
        )}
      </div>
    </div>
  );
}
