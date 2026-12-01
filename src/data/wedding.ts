/**
 * Single source of truth for all wedding information.
 *
 * Source: original invitation CWIE.pdf (2 pages). Only confirmed details
 * belong here — no surnames, family names, extra events, phone numbers or
 * photographs unless the couple provides them.
 */

export type Person = {
  readonly firstName: string;
  readonly role: "Groom" | "Bride";
};

/** A local artwork file in /public, or null while the artwork is missing. */
export type ArtAsset = {
  readonly src: `/${string}`;
  readonly width: number;
  readonly height: number;
  readonly alt: string;
} | null;

export type WeddingConfig = {
  readonly couple: {
    readonly groom: Person;
    readonly bride: Person;
    readonly displayName: string;
    readonly monogram: readonly [string, string];
  };
  readonly event: {
    /** Pre-formatted strings avoid locale/timezone hydration mismatches. */
    readonly dayOfWeek: string;
    readonly day: string;
    readonly month: string;
    readonly year: string;
    readonly dateLabel: string;
    readonly timeLabel: string;
    readonly timeShort: string;
    /** ISO 8601 with IST offset — countdown, <time>, calendar. */
    readonly isoDateTime: string;
    readonly timeZone: string;
    /** UTC form for calendar links: 18:00 IST = 12:30 UTC. */
    readonly utcStamp: string;
    /** End time has NOT been provided — calendar entries use the start only. */
    readonly endTimeConfirmed: false;
  };
  readonly venue: {
    readonly name: string;
    readonly addressLines: readonly string[];
    readonly city: string;
    readonly postalCode: string;
    readonly fullAddress: string;
    readonly mapsUrl: string;
  };
  /** Marathi blessings, in the order they appear on page 1 of CWIE.pdf. */
  readonly blessings: readonly string[];
  readonly divineBlessing: { readonly lead: string; readonly deity: string };
  readonly invitation: {
    readonly lead: string;
    readonly request: string;
    /** Full sentence (used for metadata and sharing). */
    readonly full: string;
  };
  readonly closing: {
    readonly lines: readonly string[];
    readonly signOff: string;
  };
  readonly tagline: string;
  /**
   * Background song (native HTML audio). Put an authorised MP3 at
   * public/audio/bol-halke-halke.mp3; until it exists the site stays silent
   * and no music button is shown.
   */
  readonly music: {
    readonly file: `/${string}`;
    /** Seconds into the track where playback begins (0 = from the start). */
    readonly startAt: number;
    readonly title: string;
    readonly film: string;
  };
  readonly assets: {
    /** Extracted from CWIE.pdf page 1 (transparent cut-out). */
    readonly divineArt: ArtAsset;
    /** Extracted from CWIE.pdf page 2 (Chakra · Namam · Shankha). */
    readonly sacredEmblem: ArtAsset;
  };
};

export const wedding: WeddingConfig = {
  couple: {
    groom: { firstName: "Chinmay", role: "Groom" },
    bride: { firstName: "Samira", role: "Bride" },
    displayName: "Chinmay & Samira",
    monogram: ["C", "S"],
  },
  event: {
    dayOfWeek: "Sunday",
    day: "13",
    month: "December",
    year: "2026",
    dateLabel: "13 December 2026",
    timeLabel: "6:00 PM IST",
    timeShort: "6:00 PM",
    isoDateTime: "2026-12-13T18:00:00+05:30",
    timeZone: "Asia/Kolkata",
    utcStamp: "20261213T123000Z",
    endTimeConfirmed: false,
  },
  venue: {
    name: "NICO HALL",
    addressLines: [
      "Naigaon Cross Road, Dadar,",
      "Wadala Udyog Bhavan, Dadar East,",
    ],
    city: "Mumbai",
    postalCode: "400031",
    fullAddress:
      "NICO HALL, Naigaon Cross Road, Dadar, Wadala Udyog Bhavan, Dadar East, Mumbai – 400031",
    mapsUrl: "https://maps.app.goo.gl/Rrr5GiBGqyq2FMfK7",
  },
  blessings: [
    "॥ श्री गणेशाय नमः ॥",
    "॥ श्री गजानन प्रसन्न ॥",
    "॥ श्री गांगेश्वर प्रसन्न ॥",
    "॥ श्री महालक्ष्मी प्रसन्न ॥",
    "॥ श्री ब्राह्मण देव प्रसन्न ॥",
    "॥ श्री स्वामी समर्थ ॥",
  ],
  divineBlessing: {
    lead: "With Divine Blessings of",
    deity: "Lord Venkateshwara",
  },
  invitation: {
    lead: "Together with their families",
    request:
      "cordially invite you to grace the auspicious occasion of their wedding.",
    full: "Together with their families, Chinmay & Samira cordially invite you to grace the auspicious occasion of their wedding.",
  },
  closing: {
    lines: [
      "Your presence will make our celebration even more special.",
      "We look forward to celebrating with you.",
    ],
    signOff: "With love,",
  },
  tagline: "A Celebration of Love",
  music: {
    file: "/audio/bol-halke-halke.mp3",
    startAt: 0,
    title: "Bol Na Halke Halke",
    film: "Jhoom Barabar Jhoom",
  },
  assets: {
    divineArt: {
      src: "/images/divine-blessings.webp",
      width: 748,
      height: 659,
      alt: "Hand-painted artwork of Lord Venkateshwara with his divine consort, framed within the sacred Namam",
    },
    sacredEmblem: {
      src: "/images/sacred-emblem.webp",
      width: 246,
      height: 89,
      alt: "Sacred Chakra, Namam and Shankha emblem",
    },
  },
};

export const siteMeta = {
  /** Canonical address used for sharing and link previews. */
  url: "https://chinmay-weds-samira.vercel.app/",
  title: "Chinmay & Samira | Wedding Invitation",
  description:
    "Together with their families, Chinmay and Samira invite you to celebrate their wedding on Sunday, 13 December 2026, at NICO HALL, Mumbai.",
  shareText:
    "Chinmay & Samira — Wedding Invitation\nSunday, 13 December 2026 · 6:00 PM IST\nNICO HALL, Dadar East, Mumbai",
} as const;

/** Google Calendar "add event" link. Start == end because no end time is confirmed. */
export function googleCalendarUrl(): string {
  const { event, venue, couple, invitation } = wedding;
  const params = new URLSearchParams({
    action: "TEMPLATE",
    text: `Wedding of ${couple.displayName}`,
    dates: `${event.utcStamp}/${event.utcStamp}`,
    ctz: event.timeZone,
    location: venue.fullAddress,
    details: `${invitation.full}\n\nDirections: ${venue.mapsUrl}`,
  });
  return `https://calendar.google.com/calendar/render?${params.toString()}`;
}
