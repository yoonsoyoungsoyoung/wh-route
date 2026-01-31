import { ageAt } from "./age";

type YearMonthDay = { y: number; m: number; d: number };

function assertISODateOnly(dateISO: string, label: string) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(dateISO)) {
    throw new Error(`${label} must be ISO date-only 'YYYY-MM-DD'`);
  }
}

function parseISODateOnly(dateISO: string, label: string): YearMonthDay {
  assertISODateOnly(dateISO, label);
  const y = Number(dateISO.slice(0, 4));
  const m = Number(dateISO.slice(5, 7));
  const d = Number(dateISO.slice(8, 10));
  if (m < 1 || m > 12) throw new Error(`${label} month out of range`);
  if (d < 1 || d > 31) throw new Error(`${label} day out of range`);
  return { y, m, d };
}

function toUTCDate({ y, m, d }: YearMonthDay): Date {
  return new Date(Date.UTC(y, m - 1, d));
}

function addYearsUTC(dateUTC: Date, years: number): Date {
  const y = dateUTC.getUTCFullYear() + years;
  const m = dateUTC.getUTCMonth();
  const d = dateUTC.getUTCDate();
  const next = new Date(Date.UTC(y, m, d));

  // If the original day doesn't exist in the target year/month (e.g., Feb 29),
  // JS will overflow into next month. Clamp to last day of target month.
  if (next.getUTCMonth() !== m) {
    // day 0 of next month = last day of target month
    return new Date(Date.UTC(y, m + 1, 0));
  }
  return next;
}

function addDaysUTC(dateUTC: Date, days: number): Date {
  const next = new Date(dateUTC);
  next.setUTCDate(next.getUTCDate() + days);
  return next;
}

export function isEligible(age: number, ageMin: number, ageMax: number): boolean {
  return age >= ageMin && age <= ageMax;
}

/**
 * "나이 상한(ageMax)" 기준으로 남은 기간(대략)을 years, months로 반환.
 * 기준일 atISO에서 (ageMax+1)번째 생일까지 남은 기간을 (일 단위는 버리고) 내림 계산합니다.
 */
export function remainingToMaxAge(
  birthISO: string,
  ageMax: number,
  atISO: string
): { years: number; months: number } {
  const birth = parseISODateOnly(birthISO, "birthISO");
  const at = parseISODateOnly(atISO, "atISO");

  const cutoff = addYearsUTC(toUTCDate(birth), ageMax + 1); // turning ageMax+1
  const atDate = toUTCDate(at);

  if (atDate >= cutoff) return { years: 0, months: 0 };

  // Months difference, floored (ignoring partial month by day-of-month)
  let totalMonths = (cutoff.getUTCFullYear() - atDate.getUTCFullYear()) * 12;
  totalMonths += cutoff.getUTCMonth() - atDate.getUTCMonth();

  // If we're past the cutoff day-of-month within the month, subtract 1 month.
  if (atDate.getUTCDate() > cutoff.getUTCDate()) totalMonths -= 1;

  if (totalMonths < 0) totalMonths = 0;
  return { years: Math.floor(totalMonths / 12), months: totalMonths % 12 };
}

/**
 * 기본룰(추정): (ageMax+1)번째 생일의 전날을 반환
 */
export function lastEligibleDateEstimate(birthISO: string, ageMax: number): string {
  const birth = parseISODateOnly(birthISO, "birthISO");
  const birthUTC = toUTCDate(birth);
  const cutoffBirthday = addYearsUTC(birthUTC, ageMax + 1);
  const lastEligible = addDaysUTC(cutoffBirthday, -1);

  const y = lastEligible.getUTCFullYear();
  const m = String(lastEligible.getUTCMonth() + 1).padStart(2, "0");
  const d = String(lastEligible.getUTCDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

