'use client';

import React, { useMemo, useState } from "react";

/**
 * 워홀 나이/국적 기반 “가능 국가” 빠른 확인기 — MVP (데모)
 */

// 1) 국적 옵션
const NATIONALITIES = [
  { code: "KR", label: "대한민국" },
  { code: "JP", label: "일본" },
  { code: "TW", label: "대만" },
  { code: "HK", label: "홍콩" },
  { code: "US", label: "미국" },
  { code: "CA", label: "캐나다" },
  { code: "UK", label: "영국" },
  { code: "IE", label: "아일랜드" },
  { code: "FR", label: "프랑스" },
  { code: "DE", label: "독일" },
  { code: "ES", label: "스페인" },
  { code: "IT", label: "이탈리아" },
  { code: "AU", label: "호주" },
  { code: "NZ", label: "뉴질랜드" },
];

// 2) 워홀 데이터(예시)
const WORKING_HOLIDAY_DATA = [
  {
    country: "호주",
    countryCode: "AU",
    officialUrl: "(공식 링크로 교체)",
    programs: [{ nationalityCode: "KR", minAge: 18, maxAge: 30, notes: "예시" }],
  },
  {
    country: "뉴질랜드",
    countryCode: "NZ",
    officialUrl: "(공식 링크로 교체)",
    programs: [{ nationalityCode: "KR", minAge: 18, maxAge: 30, notes: "예시" }],
  },
  {
    country: "캐나다",
    countryCode: "CA",
    officialUrl: "(공식 링크로 교체)",
    programs: [{ nationalityCode: "KR", minAge: 18, maxAge: 30, notes: "예시" }],
  },
];

function calcAge(birthISO: string) {
  if (!birthISO) return null;
  const birth = new Date(birthISO);
  if (Number.isNaN(birth.getTime())) return null;
  const today = new Date();
  let age = today.getFullYear() - birth.getFullYear();
  const m = today.getMonth() - birth.getMonth();
  if (m < 0 || (m === 0 && today.getDate() < birth.getDate())) age--;
  return age;
}

function labelNationality(code: string) {
  return NATIONALITIES.find((n) => n.code === code)?.label || code;
}

function Badge({ tone = "gray", children }: { tone?: string; children: React.ReactNode }) {
  const tones: Record<string, string> = {
    green: "bg-green-100 text-green-800 ring-green-200",
    red: "bg-red-100 text-red-800 ring-red-200",
    yellow: "bg-yellow-100 text-yellow-900 ring-yellow-200",
    gray: "bg-slate-100 text-slate-700 ring-slate-200",
    blue: "bg-blue-100 text-blue-800 ring-blue-200",
  };
  return (
    <span
      className={`inline-flex items-center rounded-full px-2.5 py-1 text-xs font-medium ring-1 ring-inset ${
        tones[tone] || tones.gray
      }`}
    >
      {children}
    </span>
  );
}

export default function WorkingHolidayAgeCheckerMVP() {
  const [nationality, setNationality] = useState("KR");
  const [birth, setBirth] = useState("1997-10-13");
  const [onlyEligible, setOnlyEligible] = useState(true);

  const age = useMemo(() => calcAge(birth), [birth]);

  const results = useMemo(() => {
    const list = WORKING_HOLIDAY_DATA.map((c) => {
      const program = c.programs.find((p) => p.nationalityCode === nationality);
      if (!program || age == null) {
        return { ...c, status: "unknown", reason: "확인 필요", program: program || null };
      }
      const eligible = age >= program.minAge && age <= program.maxAge;
      return {
        ...c,
        status: eligible ? "eligible" : "ineligible",
        reason: eligible ? "가능(예시)" : "불가(예시)",
        program,
      };
    });

    return onlyEligible ? list.filter((x) => x.status === "eligible") : list;
  }, [age, nationality, onlyEligible]);

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 p-6">
      <div className="mx-auto max-w-3xl space-y-4">
        <h1 className="text-2xl font-semibold">워홀 나이 측정기 (MVP)</h1>

        <div className="rounded-2xl bg-transparent p-4 ring-1 ring-slate-200 space-y-3">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div>
              <div className="text-sm font-medium">국적</div>
              <select
                value={nationality}
                onChange={(e) => setNationality(e.target.value)}
                className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2 text-sm"
              >
                {NATIONALITIES.map((n) => (
                  <option key={n.code} value={n.code}>
                    {n.label}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <div className="text-sm font-medium">생년월일</div>
              <input
                type="date"
                value={birth}
                onChange={(e) => setBirth(e.target.value)}
                className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2 text-sm"
              />
            </div>

            <div className="flex flex-col justify-between">
              <div>
                <div className="text-sm font-medium">만 나이</div>
                <div className="mt-1 flex items-center gap-2">
                  <div className="text-2xl font-semibold">{age ?? "—"}</div>
                  <Badge tone="blue">{labelNationality(nationality)}</Badge>
                </div>
              </div>
              <label className="mt-2 flex items-center gap-2 text-sm">
                <input
                  type="checkbox"
                  checked={onlyEligible}
                  onChange={(e) => setOnlyEligible(e.target.checked)}
                />
                가능한 국가만 보기
              </label>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {results.map((r) => (
            <div key={r.countryCode} className="rounded-2xl bg-white p-4 ring-1 ring-slate-200">
              <div className="flex items-center justify-between">
                <div className="font-semibold">{r.country}</div>
                <Badge tone={r.status === "eligible" ? "green" : r.status === "ineligible" ? "red" : "yellow"}>
                  {r.reason}
                </Badge>
              </div>
              <div className="mt-2 text-xs text-slate-500">공식 링크: {r.officialUrl}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
