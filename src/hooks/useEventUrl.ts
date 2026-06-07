"use client";

import { useEffect, useRef } from "react";
import { SEERAH_EVENTS } from "@/data/seerah-events";
import { useSeerahStore } from "@/store/useSeerahStore";
import { scrollToCenter } from "@/lib/utils";

/** مزامنة الحدث النشط مع معامل URL ?event= */
export function useEventUrl() {
  const { activeEvent, setActiveEvent, setActiveEra } = useSeerahStore();
  const initialized = useRef(false);

  // قراءة الرابط عند التحميل
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const eventId = params.get("event");
    if (!eventId) {
      initialized.current = true;
      return;
    }

    const event = SEERAH_EVENTS.find((e) => e.id === eventId);
    if (event) {
      setActiveEvent(event);
      setActiveEra(event.era);

      requestAnimationFrame(() => {
        const el = document.getElementById(`event-${event.id}`);
        if (el) scrollToCenter(el);
      });
    }
    initialized.current = true;
  }, [setActiveEvent, setActiveEra]);

  // تحديث الرابط عند تغيير الحدث
  useEffect(() => {
    if (!initialized.current) return;

    const url = new URL(window.location.href);
    if (activeEvent) {
      url.searchParams.set("event", activeEvent.id);
    } else {
      url.searchParams.delete("event");
    }
    window.history.replaceState({}, "", url.toString());
  }, [activeEvent]);
}
