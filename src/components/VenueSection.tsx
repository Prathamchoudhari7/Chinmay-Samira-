import { CalendarPlus, MapPin } from "lucide-react";
import SceneReveal from "@/components/SceneReveal";
import { Diya, LotusDivider, VineDivider } from "@/components/ornaments/Ornaments";
import { ArchCrown } from "@/components/ornaments/SceneArt";
import { googleCalendarUrl, wedding } from "@/data/wedding";

/**
 * Scene 05 — Venue, framed by a cusped temple arch with a marigold toran.
 * Decorative only: NICO HALL itself is never illustrated.
 */
export default function VenueSection() {
  const { name, addressLines, city, postalCode, mapsUrl } = wedding.venue;
  const { dayOfWeek, dateLabel, timeLabel } = wedding.event;

  return (
    <SceneReveal scene="05" className="scene relative pb-12" labelledBy="venue-title">
      <VineDivider className="mx-auto mb-7 w-[min(84cqi,22rem)]" data-draw />

      <div className="venue-arch" data-reveal>
        <ArchCrown className="venue-arch__crown" />

        <p className="eyebrow">Wedding Venue</p>
        <h2 id="venue-title" className="display mt-2 text-[clamp(1.9rem,9.5cqi,2.4rem)] tracking-[0.14em] text-maroon">
          {name}
        </h2>
        <address className="mx-auto mt-3 max-w-[17rem] text-[1.04rem] not-italic leading-relaxed text-brown">
          {addressLines.map((line) => (
            <span key={line} className="block">
              {line}
            </span>
          ))}
          <span className="block">
            {city} – {postalCode}
          </span>
        </address>

        <LotusDivider className="mx-auto my-5 w-[min(52cqi,12rem)]" />

        <p className="display text-[1.2rem] text-brown">
          {dayOfWeek}, {dateLabel}
        </p>
        <p className="eyebrow mt-1 text-maroon">{timeLabel}</p>

        <div className="mx-auto mt-7 grid max-w-[16.5rem] gap-3">
          <a href={mapsUrl} target="_blank" rel="noopener noreferrer" className="action action--solid">
            <MapPin size={17} aria-hidden="true" />
            Get Directions
            <span className="sr-only"> (opens Google Maps)</span>
          </a>

          <details className="calendar-menu">
            <summary className="action w-full">
              <CalendarPlus size={17} aria-hidden="true" />
              Add to Calendar
            </summary>
            <div className="mt-2 flex flex-col items-center">
              <a href={googleCalendarUrl()} target="_blank" rel="noopener noreferrer" className="text-link inline-flex items-center text-maroon">
                Google Calendar
              </a>
              <a href="/invitation.ics" className="text-link inline-flex items-center text-maroon">
                Apple / iPhone Calendar (.ics)
              </a>
              <p className="mt-1 text-[0.82rem] leading-snug text-brown-soft">Saved with the {timeLabel} start time.</p>
            </div>
          </details>
        </div>

        <Diya className="venue-arch__diya left-3" />
        <Diya className="venue-arch__diya right-3" />
      </div>
    </SceneReveal>
  );
}
