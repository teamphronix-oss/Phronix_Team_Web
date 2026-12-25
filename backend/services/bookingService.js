import { getBusyTimes } from "../config/googleCalendar.js";
import { supabase } from "../config/supabase.js";

// Discovery call slots. All dates and times here are India time (IST, UTC+5:30).
export const TIME_SLOTS = ["10:00 AM", "11:30 AM", "02:00 PM", "03:30 PM", "05:00 PM", "06:30 PM"];

const CALL_MINUTES = 30;
const DAYS_OFFERED = 5;
const MAX_DAYS_AHEAD = 30;

// National holidays on fixed dates (MM-DD). Festivals that move each year, or
// extra days off, go in the BOOKING_HOLIDAYS env var: "2027-03-22,2027-10-29".
const FIXED_HOLIDAYS = ["01-01", "01-26", "05-01", "08-15", "10-02", "12-25"];
const EXTRA_HOLIDAYS = (process.env.BOOKING_HOLIDAYS || "")
  .split(",")
  .map((d) => d.trim())
  .filter(Boolean);

const DATE_RE = /^\d{4}-\d{2}-\d{2}$/;
const IST_OFFSET_MS = 5.5 * 60 * 60 * 1000;
const DAY_MS = 24 * 60 * 60 * 1000;

const istDate = (ms) => new Date(ms + IST_OFFSET_MS).toISOString().slice(0, 10);

function isWorkingDay(date) {
  const weekday = new Date(`${date}T00:00:00Z`).getUTCDay();
  return (
    weekday !== 0 &&
    weekday !== 6 &&
    !FIXED_HOLIDAYS.includes(date.slice(5)) &&
    !EXTRA_HOLIDAYS.includes(date)
  );
}

export function slotRange(date, time) {
  const [, hour, minute, period] = time.match(/^(\d{1,2}):(\d{2}) (AM|PM)$/);
  const hour24 = (Number(hour) % 12) + (period === "PM" ? 12 : 0);
  const start = new Date(`${date}T${String(hour24).padStart(2, "0")}:${minute}:00+05:30`);
  return { start, end: new Date(start.getTime() + CALL_MINUTES * 60 * 1000) };
}

// Working days a visitor can pick from, starting tomorrow.
export function upcomingDays(now = Date.now()) {
  const days = [];
  for (let i = 1; days.length < DAYS_OFFERED; i += 1) {
    const date = istDate(now + i * DAY_MS);
    if (isWorkingDay(date)) days.push(date);
  }
  return days;
}

// Returns why a slot can't be booked, or "" when it is valid.
export function slotError(date, time, now = Date.now()) {
  if (!DATE_RE.test(date) || !TIME_SLOTS.includes(time)) return "Please pick one of the listed times.";
  const parsed = new Date(`${date}T00:00:00Z`);
  if (Number.isNaN(parsed.getTime()) || parsed.toISOString().slice(0, 10) !== date) {
    return "Please pick a valid date.";
  }
  if (date <= istDate(now) || date > istDate(now + MAX_DAYS_AHEAD * DAY_MS)) {
    return "Please pick one of the listed days.";
  }
  if (!isWorkingDay(date)) return "We're closed that day. Please pick another.";
  return "";
}

async function bookedSlots(dates) {
  const { data, error } = await supabase
    .from("project_requests")
    .select("selected_date, selected_time, status")
    .in("selected_date", dates);
  if (error) throw error;
  return data.filter((r) => r.status !== "cancelled");
}

// { "2027-01-04": ["10:00 AM", ...] }: free times for each date, taking out
// calls already booked on the site and anything else in the team's calendar.
export async function freeSlots(dates) {
  const from = slotRange(dates[0], TIME_SLOTS[0]).start;
  const to = slotRange(dates[dates.length - 1], TIME_SLOTS[TIME_SLOTS.length - 1]).end;
  const [booked, busy] = await Promise.all([bookedSlots(dates), getBusyTimes(from, to)]);

  return Object.fromEntries(
    dates.map((date) => [
      date,
      TIME_SLOTS.filter((time) => {
        const { start, end } = slotRange(date, time);
        const isBooked = booked.some(
          (r) => String(r.selected_date).slice(0, 10) === date && r.selected_time === time
        );
        return !isBooked && !busy.some((b) => b.start < end && b.end > start);
      }),
    ])
  );
}

// Slots being booked right now, so two people pressing Confirm at the same
// moment can't both get through before the first call reaches the calendar.
const inProgress = new Set();

export async function withSlotReserved(date, time, book) {
  const key = `${date} ${time}`;
  const taken = Object.assign(new Error("That time has just been taken. Please pick another."), {
    status: 409,
  });
  if (inProgress.has(key)) throw taken;

  inProgress.add(key);
  try {
    const free = await freeSlots([date]);
    if (!free[date].includes(time)) throw taken;
    return await book();
  } finally {
    inProgress.delete(key);
  }
}
