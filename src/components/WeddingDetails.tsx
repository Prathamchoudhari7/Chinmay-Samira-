import SceneReveal from "@/components/SceneReveal";
import Countdown from "@/components/Countdown";
import { Diya, Lotus, Mandala, VineDivider } from "@/components/ornaments/Ornaments";
import { wedding } from "@/data/wedding";

/**
 * Scene 04 — The wedding day, set like page 2 of the printed patrika:
 * month above, day and time flanking the date, which sits on a gold mandala.
 */
export default function WeddingDetails() {
  const { dayOfWeek, day, month, year, timeShort, isoDateTime, dateLabel, timeLabel } = wedding.event;
  const side = "display border-y border-gold/80 py-1.5 text-[clamp(0.74rem,3.5cqi,0.92rem)] uppercase text-brown";

  return (
    <SceneReveal scene="04" className="scene relative pb-12" labelledBy="details-title">
      <VineDivider className="mx-auto mb-7 w-[min(84cqi,22rem)]" data-draw />

      <h2 id="details-title" className="eyebrow" data-reveal>
        The Wedding Day
      </h2>

      <time dateTime={isoDateTime} className="mt-5 block" data-reveal>
        <span className="sr-only">
          {dayOfWeek}, {dateLabel} at {timeLabel}
        </span>
        <span aria-hidden="true" className="display block text-[clamp(1rem,5cqi,1.25rem)] tracking-[0.5em] uppercase text-brown">
          {month}
        </span>
        <span aria-hidden="true" className="mt-1 grid grid-cols-[1fr_auto_1fr] items-center gap-2">
          <span className={`${side} tracking-[0.26em]`}>{dayOfWeek}</span>
          <span className="date-seal">
            <Mandala className="date-seal__mandala" />
            <span className="date-seal__day">{day}</span>
          </span>
          <span className={`${side} tracking-[0.16em]`}>At {timeShort}</span>
        </span>
        <span aria-hidden="true" className="display block text-[clamp(1.05rem,5.2cqi,1.3rem)] tracking-[0.55em] text-brown">
          {year}
        </span>
      </time>

      <div className="mt-5 flex items-end justify-center gap-3" data-reveal>
        <Diya className="w-8" />
        <Lotus className="w-16" />
        <Diya className="w-8" />
      </div>

      <div className="mt-8" data-reveal>
        <p className="display mb-4 text-[clamp(1.1rem,5cqi,1.3rem)] italic text-brown">Counting the auspicious moments</p>
        <Countdown />
      </div>
    </SceneReveal>
  );
}
