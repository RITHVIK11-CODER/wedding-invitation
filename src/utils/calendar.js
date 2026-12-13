import { weddingData } from "../data/weddingData.js";

function escapeIcsText(value) {
  return String(value ?? "")
    .replace(/\\/g, "\\\\")
    .replace(/\r?\n/g, "\\n")
    .replace(/,/g, "\\,")
    .replace(/;/g, "\\;");
}

function formatUtcTimestamp(date) {
  const iso = date.toISOString();
  return iso.replace(/[-:]/g, "").replace(/\.\d{3}Z$/, "Z");
}

function parseIstDateTimeToUtc(dateStr, timeStr) {
  const [year, month, day] = dateStr.split("-").map(Number);
  const [hour, minute] = timeStr.split(":").map(Number);
  // IST is UTC+05:30
  const utcMs = Date.UTC(year, month - 1, day, hour, minute) - (5 * 60 + 30) * 60 * 1000;
  return new Date(utcMs);
}

export function hasConfirmedSchedule(event) {
  return Boolean(event && event.date && event.time);
}

export function createEventICS({ id, title, description, date, time, endTime }) {
  if (!date || !time) {
    return null;
  }

  const startUtc = parseIstDateTimeToUtc(date, time);
  const endUtc = endTime
    ? parseIstDateTimeToUtc(date, endTime)
    : new Date(startUtc.getTime() + 3 * 60 * 60 * 1000);

  const location = `${weddingData.venue.nameEn}, ${weddingData.venue.addressEn}`;
  const fullDescription = `${description}\nTime: ${time} IST (Asia/Kolkata)\nVenue: ${location}\nGoogle Maps: ${weddingData.venue.mapsUrl}\nHosts: ${weddingData.hosts.en}`;

  const lines = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Pilli Vari Pelli Pilupu//Wedding Invitation//EN",
    "CALSCALE:GREGORIAN",
    "METHOD:PUBLISH",
    "BEGIN:VEVENT",
    `UID:${id}-${date}@pillivaripellipilupu`,
    `DTSTAMP:${formatUtcTimestamp(new Date())}`,
    `DTSTART:${formatUtcTimestamp(startUtc)}`,
    `DTEND:${formatUtcTimestamp(endUtc)}`,
    `SUMMARY:${escapeIcsText(title)}`,
    `LOCATION:${escapeIcsText(location)}`,
    `DESCRIPTION:${escapeIcsText(fullDescription)}`,
    `URL:${weddingData.venue.mapsUrl}`,
    "STATUS:CONFIRMED",
    "END:VEVENT",
    "END:VCALENDAR",
  ];

  return lines.join("\r\n");
}

export function downloadEventICS(eventConfig) {
  const icsContent = createEventICS(eventConfig);
  if (!icsContent) {
    return false;
  }

  const blob = new Blob([icsContent], { type: "text/calendar;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = `${eventConfig.filename || eventConfig.id || "pilli-wedding"}.ics`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  setTimeout(() => URL.revokeObjectURL(url), 1000);
  return true;
}
