function assertISODateOnly(dateISO: string, label: string) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(dateISO)) {
    throw new Error(`${label} must be ISO date-only 'YYYY-MM-DD'`);
  }
}

function parseISODateOnly(dateISO: string, label: string): { y: number; m: number; d: number } {
  assertISODateOnly(dateISO, label);
  const y = Number(dateISO.slice(0, 4));
  const m = Number(dateISO.slice(5, 7));
  const d = Number(dateISO.slice(8, 10));

  // Basic range checks (keeps functions predictable)
  if (!Number.isFinite(y) || !Number.isFinite(m) || !Number.isFinite(d)) {
    throw new Error(`${label} is not a valid date`);
  }
  if (m < 1 || m > 12) throw new Error(`${label} month out of range`);
  if (d < 1 || d > 31) throw new Error(`${label} day out of range`);

  return { y, m, d };
}

export function ageAt(birthISO: string, atISO: string): number {
  const b = parseISODateOnly(birthISO, "birthISO");
  const a = parseISODateOnly(atISO, "atISO");

  let age = a.y - b.y;
  if (a.m < b.m || (a.m === b.m && a.d < b.d)) age--;
  return age;
}

export function formatYMD(date: Date): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, "0");
  const d = String(date.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

export function formatKoDate(dateISO: string): string {
  const { y, m, d } = parseISODateOnly(dateISO, "dateISO");
  return `${y}년 ${m}월 ${d}일`;
}

