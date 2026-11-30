// Helpers shared by the hero and the events section.

export const parseDate = (iso) => {
  const [y, m, d] = iso.split("-").map(Number);
  return new Date(y, m - 1, d);
};

export const formatDate = (d, opts) => d.toLocaleDateString("en-GB", opts);

// adds `d` (Date) and `upcoming`; upcoming first (soonest first), then past (latest first)
export const sortEvents = (list) => {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const withDates = list.map((e) => {
    const d = parseDate(e.date);
    return { ...e, d, upcoming: d >= today };
  });
  const up = withDates.filter((e) => e.upcoming).sort((a, b) => a.d - b.d);
  const past = withDates.filter((e) => !e.upcoming).sort((a, b) => b.d - a.d);
  return [...up, ...past];
};

// builds an .ics file so people can add an event to their calendar
export const icsFor = (e) => {
  const day = e.date.replace(/-/g, "");
  const t = (hm) => `${hm.replace(":", "")}00`;
  const esc = (s) => String(s).replace(/([,;\\])/g, "\\$1").replace(/\n/g, "\\n");
  const lines = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//IEEE WIE INSAT//Events//EN",
    "BEGIN:VEVENT",
    `UID:${e.id}@wie-insat`,
    `DTSTAMP:${new Date().toISOString().replace(/[-:]/g, "").split(".")[0]}Z`,
    `DTSTART:${day}T${t(e.start)}`,
    `DTEND:${day}T${t(e.end)}`,
    `SUMMARY:${esc(`${e.title}: ${e.subtitle}`)}`,
    `DESCRIPTION:${esc(`${e.description || ""}\n${e.link || ""}`)}`,
    e.link ? `URL:${e.link}` : null,
    "END:VEVENT",
    "END:VCALENDAR",
  ].filter(Boolean);
  return `data:text/calendar;charset=utf-8,${encodeURIComponent(lines.join("\r\n"))}`;
};

// academic year an event belongs to (September to August), e.g. "2026–27"
export const academicYear = (d) => {
  const y = d.getMonth() >= 8 ? d.getFullYear() : d.getFullYear() - 1;
  return `${y}–${String((y + 1) % 100).padStart(2, "0")}`;
};

// "21 Oct 2026" or "16 – 20 Oct 2022" or "5 Mar – 16 Apr 2025"
export const formatRange = (ev) => {
  const d = parseDate(ev.date);
  if (!ev.endDate) return formatDate(d, { day: "numeric", month: "short", year: "numeric" });
  const e = parseDate(ev.endDate);
  if (d.getMonth() === e.getMonth() && d.getFullYear() === e.getFullYear()) {
    return `${d.getDate()} – ${formatDate(e, { day: "numeric", month: "short", year: "numeric" })}`;
  }
  return `${formatDate(d, { day: "numeric", month: "short" })} – ${formatDate(e, { day: "numeric", month: "short", year: "numeric" })}`;
};
