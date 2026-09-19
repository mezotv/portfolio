"use client";

import { EventCard } from "@/components/sections/event-card";
import type { EventWithStatus } from "@/lib/events";

const EVENTS_DESCRIPTION = "Events I hosted or helped out at.";

export function Events({ events }: { events: EventWithStatus[] }) {
  return (
    <div className="flex w-full max-w-xl flex-col gap-6">
      <div className="flex flex-col gap-1">
        <h1 className="font-bold text-2xl">Events</h1>
        <p className="text-muted-foreground">{EVENTS_DESCRIPTION}</p>
      </div>
      <div className="flex flex-col gap-6">
        {events.map((event) => (
          <EventCard
            event={event}
            isPast={event.isPast}
            key={event.lumaEventId}
          />
        ))}
      </div>
    </div>
  );
}
