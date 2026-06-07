import { create } from "zustand";
import type { EventCategory, SeerahEvent } from "@/data/seerah-events";

interface SeerahState {
  activeEvent: SeerahEvent | null;
  setActiveEvent: (event: SeerahEvent | null) => void;

  activeEra: string | null;
  setActiveEra: (era: string | null) => void;

  isMapReady: boolean;
  setMapReady: (ready: boolean) => void;

  searchQuery: string;
  setSearchQuery: (query: string) => void;

  filterEra: string | null;
  setFilterEra: (era: string | null) => void;

  filterCategory: EventCategory | null;
  setFilterCategory: (category: EventCategory | null) => void;

  clearFilters: () => void;
}

export const useSeerahStore = create<SeerahState>((set) => ({
  activeEvent: null,
  setActiveEvent: (event) => set({ activeEvent: event }),

  activeEra: null,
  setActiveEra: (era) => set({ activeEra: era }),

  isMapReady: false,
  setMapReady: (ready) => set({ isMapReady: ready }),

  searchQuery: "",
  setSearchQuery: (query) => set({ searchQuery: query }),

  filterEra: null,
  setFilterEra: (era) => set({ filterEra: era }),

  filterCategory: null,
  setFilterCategory: (category) => set({ filterCategory: category }),

  clearFilters: () => set({ searchQuery: "", filterEra: null, filterCategory: null }),
}));
