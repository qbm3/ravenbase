export const regions = ["Americas", "Europe", "Africa", "Asia Pacific"] as const;

export type Exchange = {
  city: string;
  venue: string;
  zone: string;
  /** Regular hours in local time, as minutes after midnight. */
  opens: number;
  closes: number;
  lon: number;
  lat: number;
  region: number;
};

const at = (h: number, m = 0) => h * 60 + m;

// Regular weekday sessions. Public holidays and lunch breaks are not included.
export const exchanges: Exchange[] = [
  { city: "New York", venue: "NYSE and Nasdaq", zone: "America/New_York", opens: at(9, 30), closes: at(16), lon: -74, lat: 40.7, region: 0 },
  { city: "Toronto", venue: "Toronto Stock Exchange", zone: "America/Toronto", opens: at(9, 30), closes: at(16), lon: -79.4, lat: 43.7, region: 0 },
  { city: "São Paulo", venue: "B3", zone: "America/Sao_Paulo", opens: at(10), closes: at(18), lon: -46.6, lat: -23.5, region: 0 },
  { city: "London", venue: "London Stock Exchange", zone: "Europe/London", opens: at(8), closes: at(16, 30), lon: -0.1, lat: 51.5, region: 1 },
  { city: "Frankfurt", venue: "Xetra", zone: "Europe/Berlin", opens: at(9), closes: at(17, 30), lon: 8.7, lat: 50.1, region: 1 },
  { city: "Paris", venue: "Euronext", zone: "Europe/Paris", opens: at(9), closes: at(17, 30), lon: 2.35, lat: 48.9, region: 1 },
  { city: "Lagos", venue: "Nigerian Exchange", zone: "Africa/Lagos", opens: at(10), closes: at(14, 30), lon: 3.4, lat: 6.5, region: 2 },
  { city: "Johannesburg", venue: "JSE", zone: "Africa/Johannesburg", opens: at(9), closes: at(17), lon: 28, lat: -26.2, region: 2 },
  { city: "Mumbai", venue: "NSE and BSE", zone: "Asia/Kolkata", opens: at(9, 15), closes: at(15, 30), lon: 72.8, lat: 19, region: 3 },
  { city: "Shanghai", venue: "Shanghai Stock Exchange", zone: "Asia/Shanghai", opens: at(9, 30), closes: at(15), lon: 121.5, lat: 31.2, region: 3 },
  { city: "Hong Kong", venue: "HKEX", zone: "Asia/Hong_Kong", opens: at(9, 30), closes: at(16), lon: 114.2, lat: 22.3, region: 3 },
  { city: "Tokyo", venue: "Tokyo Stock Exchange", zone: "Asia/Tokyo", opens: at(9), closes: at(15, 30), lon: 139.7, lat: 35.7, region: 3 },
  { city: "Sydney", venue: "ASX", zone: "Australia/Sydney", opens: at(10), closes: at(16), lon: 151.2, lat: -33.9, region: 3 },
];

const MINUTE = 60_000;
const DAY = 24 * 60 * MINUTE;
const formatters = new Map<string, Intl.DateTimeFormat>();

/** The wall-clock time in a zone, encoded as if it were UTC so it can be read with getUTC methods. */
function wallClock(zone: string, time: number) {
  let format = formatters.get(zone);
  if (!format) {
    format = new Intl.DateTimeFormat("en-US", {
      timeZone: zone, hourCycle: "h23", year: "numeric", month: "numeric", day: "numeric", hour: "numeric", minute: "numeric",
    });
    formatters.set(zone, format);
  }
  const part: Record<string, number> = {};
  for (const { type, value } of format.formatToParts(time)) part[type] = Number(value);
  return Date.UTC(part.year, part.month - 1, part.day, part.hour, part.minute);
}

/** The real moment at which a zone's clocks show the given wall-clock time. */
function moment(zone: string, wall: number) {
  const guess = wall - (wallClock(zone, wall) - wall);
  return guess - (wallClock(zone, guess) - wall);
}

export type Session = { open: boolean; status: string; localTime: string };

export function getSession(exchange: Exchange, now: number): Session {
  const { zone, opens, closes } = exchange;
  const minute = Math.floor(now / MINUTE) * MINUTE;
  const wall = wallClock(zone, minute);
  const localTime = new Date(wall).toISOString().slice(11, 16);
  const midnight = Math.floor(wall / DAY) * DAY;
  for (let d = 0; d < 8; d++) {
    const day = midnight + d * DAY;
    const weekday = new Date(day).getUTCDay();
    if (weekday === 0 || weekday === 6) continue;
    const start = moment(zone, day + opens * MINUTE);
    const end = moment(zone, day + closes * MINUTE);
    if (end <= minute) continue;
    const open = start <= minute;
    const left = Math.round(((open ? end : start) - minute) / MINUTE);
    const length = left < 60 ? `${left}m` : `${Math.floor(left / 60)}h ${left % 60}m`;
    return { open, status: `${open ? "Open, closes in" : "Closed, opens in"} ${length}`, localTime };
  }
  return { open: false, status: "Closed", localTime };
}
