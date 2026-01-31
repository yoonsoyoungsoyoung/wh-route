import { useMemo } from 'react';
import { ageAt, formatYMD } from '@/lib/age';
import { isEligible, lastEligibleDateEstimate } from '@/lib/eligibility';
import { Country, DataShape, EligibilityStatus, Program } from './types';

export type PlannerComputed = {
  age: number | null;
  atISO: string;
  items: Array<{
    country: Country;
    program: Program | null;
    status: EligibilityStatus;
  }>;
  eligibleCount: number | null;
  lastAge30Deadline30ISO: string | null;
  lastAge30Deadline35ISO: string | null;
  isUnder18: boolean;
  isOver35: boolean;
  turning18ISO: string | null;
};

export function usePlannerModel(params: {
  data: DataShape;
  nationality: string | null;
  birthISO: string | null;
  onlyEligible: boolean;
  applyTypeFilter: 'all' | Program['applyType'];
}): PlannerComputed {
  const atISO = useMemo(() => formatYMD(new Date()), []);

  const age = useMemo(() => {
    if (!params.birthISO) return null;
    try {
      return ageAt(params.birthISO, atISO);
    } catch {
      return null;
    }
  }, [params.birthISO, atISO]);

  const { isUnder18, isOver35, turning18ISO } = useMemo(() => {
    if (!params.birthISO || age == null) {
      return { isUnder18: false, isOver35: false, turning18ISO: null as string | null };
    }
    const under = age < 18;
    const over = age > 35;

    let turning: string | null = null;
    try {
      const [y, m, d] = params.birthISO.split('-').map((x) => Number(x));
      const turningDate = new Date(y + 18, (m ?? 1) - 1, d ?? 1);
      turning = formatYMD(turningDate);
    } catch {
      turning = null;
    }

    return { isUnder18: under, isOver35: over, turning18ISO: turning };
  }, [params.birthISO, age]);

  const items = useMemo(() => {
    const base = params.data.countries.map((country) => {
      const program =
        params.nationality == null
          ? null
          : country.programs.find((p) => p.nationality === params.nationality) ?? null;

      if (!program || age == null) {
        return { country, program, status: 'unknown' as const };
      }

      if (params.applyTypeFilter !== 'all' && program.applyType !== params.applyTypeFilter) {
        return { country, program, status: 'unknown' as const };
      }

      const ok = isEligible(age, program.ageMin, program.ageMax);
      return { country, program, status: ok ? ('eligible' as const) : ('ineligible' as const) };
    });

    if (!params.onlyEligible) return base;
    return base.filter((x) => x.status === 'eligible');
  }, [params.data.countries, params.nationality, age, params.applyTypeFilter, params.onlyEligible]);

  const eligibleCount = useMemo(() => {
    if (age == null) return null;
    return items.filter((x) => x.status === 'eligible').length;
  }, [items, age]);

  const lastAge30Deadline30ISO = useMemo(() => {
    if (!params.birthISO || age == null) return null;

    // 해당 국적에 대해 ageMax=30인 프로그램이 하나라도 있으면 계산
    const has30 = params.data.countries.some((c) =>
      c.programs.some((p) => p.nationality === params.nationality && p.ageMax === 30)
    );
    if (!has30) return null;

    return lastEligibleDateEstimate(params.birthISO, 30);
  }, [params.birthISO, age, params.data.countries, params.nationality]);

  const lastAge30Deadline35ISO = useMemo(() => {
    if (!params.birthISO || age == null) return null;
    const has35 = params.data.countries.some((c) =>
      c.programs.some((p) => p.nationality === params.nationality && p.ageMax === 35)
    );
    if (!has35) return null;
    return lastEligibleDateEstimate(params.birthISO, 35);
  }, [params.birthISO, age, params.data.countries, params.nationality]);

  return {
    age,
    atISO,
    items,
    eligibleCount,
    lastAge30Deadline30ISO,
    lastAge30Deadline35ISO,
    isUnder18,
    isOver35,
    turning18ISO,
  };
}

