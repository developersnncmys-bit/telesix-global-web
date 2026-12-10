"use client";

/**
 * Shared live singleton — the currently-active illustrative business
 * scenario on the hero globe. Written by `components/Globe3D.tsx`'s
 * event scheduler and read by display components (clock, future
 * side panels, etc.).
 *
 * Mutable by design — polling consumers avoid re-renders.
 */
export const ACTIVE_SCENARIO = {
  cityName: "Gurugram",
  cityLat: 28.46,
  cityLon: 77.03,
  capabilityKey: "digital" as string,
  request: "Workflow initiated",
  outcome: "Process automated",
  /** Offset relative to the sim time clock (which runs in NY hours). */
  utcOffsetHoursFromNY: 10.5,
};

/** Hard-coded UTC offsets relative to New York. DST approximated at
 *  northern-hemisphere standard for predictability. Gurugram, Bengaluru,
 *  Hyderabad and Mumbai all share IST (UTC+5:30) → +10.5 relative to NY. */
export const CITY_UTC_OFFSET_FROM_NY: Record<string, number> = {
  "New York":     0,
  "Toronto":      0,
  "Miami":        0,
  "London":       5,
  "Paris":        6,
  "Dubai":        9,
  "Johannesburg": 7,
  "Gurugram":    10.5,
  "Bengaluru":   10.5,
  "Hyderabad":   10.5,
  "Mumbai":      10.5,
  "Singapore":   13,
  "Tokyo":       14,
  "Sydney":      16,
};
