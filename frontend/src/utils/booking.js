import siteConfig from "../data/siteConfig";

// Must match backend/services/bookingService.js, which has the final say.
export const TIME_SLOTS = ["10:00 AM", "11:30 AM", "02:00 PM", "03:30 PM", "05:00 PM", "06:30 PM"];
const FIXED_HOLIDAYS = ["01-01", "01-26", "05-01", "08-15", "10-02", "12-25"];
const DAYS_OFFERED = 5;

// `date` is a plain YYYY-MM-DD in India time. Reading and formatting it as UTC
// keeps the day the same wherever the visitor is.
function describeDay(date, slots) {
  const day = new Date(`${date}T00:00:00Z`);
  const format = (options) => day.toLocaleDateString("en-US", { timeZone: "UTC", ...options });
  return {
    date,
    slots,
    dayNum: day.getUTCDate(),
    dayName: format({ weekday: "short" }),
    monthDay: format({ month: "short", day: "numeric" }),
    fullDate: format({ weekday: "short", month: "short", day: "numeric" }),
  };
}

// Used if availability can't be loaded. The server still checks the slot when
// the visitor confirms.
function defaultDays() {
  const istNow = Date.now() + 5.5 * 60 * 60 * 1000;
  const days = [];
  for (let i = 1; days.length < DAYS_OFFERED; i += 1) {
    const day = new Date(istNow + i * 24 * 60 * 60 * 1000);
    const date = day.toISOString().slice(0, 10);
    const isWeekend = day.getUTCDay() === 0 || day.getUTCDay() === 6;
    if (!isWeekend && !FIXED_HOLIDAYS.includes(date.slice(5))) days.push(describeDay(date, TIME_SLOTS));
  }
  return days;
}

export async function fetchAvailableDays() {
  try {
    const res = await fetch(`${siteConfig.apiBaseUrl}/project-requests/availability`);
    if (!res.ok) throw new Error(`Availability: ${res.status}`);
    const data = await res.json();
    return data.days.map((d) => describeDay(d.date, d.slots));
  } catch (error) {
    console.error("Could not load available times:", error);
    return defaultDays();
  }
}
