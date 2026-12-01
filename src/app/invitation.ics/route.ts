import { wedding } from "@/data/wedding";

/**
 * iCalendar file for iPhone / Outlook / Android calendar apps.
 * Static (no request data), so it is prerendered at build time.
 * No DTEND: the end time has not been confirmed, and RFC 5545 allows a
 * DATE-TIME DTSTART on its own.
 */

const escapeText = (value: string) =>
  value
    .replace(/\\/g, "\\\\")
    .replace(/;/g, "\\;")
    .replace(/,/g, "\\,")
    .replace(/\n/g, "\\n");

/** RFC 5545 line folding at 75 octets. */
function fold(line: string): string {
  const bytes = new TextEncoder().encode(line);
  if (bytes.length <= 75) return line;
  const decoder = new TextDecoder();
  const parts: string[] = [];
  let start = 0;
  let limit = 75;
  while (start < bytes.length) {
    let end = Math.min(start + limit, bytes.length);
    // Don't split inside a multi-byte UTF-8 sequence.
    while (end < bytes.length && (bytes[end] & 0xc0) === 0x80) end--;
    parts.push(decoder.decode(bytes.slice(start, end)));
    start = end;
    limit = 74; // continuation lines start with a space
  }
  return parts.join("\r\n ");
}

export function GET() {
  const { couple, event, venue, invitation } = wedding;
  const lines = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Chinmay and Samira//Wedding Invitation//EN",
    "CALSCALE:GREGORIAN",
    "METHOD:PUBLISH",
    "BEGIN:VEVENT",
    "UID:chinmay-samira-wedding-20261213@invitation",
    "DTSTAMP:20261201T000000Z",
    `DTSTART:${event.utcStamp}`,
    `SUMMARY:${escapeText(`Wedding of ${couple.displayName}`)}`,
    `LOCATION:${escapeText(venue.fullAddress)}`,
    `DESCRIPTION:${escapeText(`${invitation.full}\n\nDirections: ${venue.mapsUrl}`)}`,
    `URL:${venue.mapsUrl}`,
    "BEGIN:VALARM",
    "TRIGGER:-P1D",
    "ACTION:DISPLAY",
    `DESCRIPTION:${escapeText(`Tomorrow: Wedding of ${couple.displayName}`)}`,
    "END:VALARM",
    "END:VEVENT",
    "END:VCALENDAR",
  ];

  return new Response(lines.map(fold).join("\r\n") + "\r\n", {
    headers: {
      "Content-Type": "text/calendar; charset=utf-8",
      "Content-Disposition": 'attachment; filename="Chinmay-Samira-Wedding.ics"',
    },
  });
}
