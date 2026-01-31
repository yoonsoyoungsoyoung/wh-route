'use client';

import React, { useState } from 'react';
import { NATIONALITIES } from './types';

type InputSectionProps = {
  nationality: string | null;
  birthISO: string | null;
  onChangeNationality: (code: string) => void;
  onChangeBirthISO: (iso: string) => void;
  onlyEligible: boolean;
  onChangeOnlyEligible: (v: boolean) => void;
  applyTypeFilter: 'all' | 'always' | 'embassy_notice' | 'immigration_notice' | 'border_notice' | 'lottery';
  onChangeApplyTypeFilter: (v: InputSectionProps['applyTypeFilter']) => void;
};

export function InputSection({
  nationality,
  birthISO,
  onChangeNationality,
  onChangeBirthISO,
  onlyEligible,
  onChangeOnlyEligible,
  applyTypeFilter,
  onChangeApplyTypeFilter,
}: InputSectionProps) {
  const [showAdvanced, setShowAdvanced] = useState(false);

  return (
    <section className="mx-auto w-full max-w-7xl px-4 pt-3 pb-4">
      <div className="rounded-2xl bg-white ring-1 ring-slate-200 p-4 md:p-5">
        <div className="grid grid-cols-1 gap-3 md:grid-cols-[minmax(0,1.2fr),minmax(0,1fr)] md:items-end">
          <div className="space-y-3">
            <div>
              <label className="text-xs font-medium text-slate-700">국적</label>
              <select
                value={nationality ?? ''}
                onChange={(e) => onChangeNationality(e.target.value)}
                className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2 text-sm focus:border-slate-400 focus:outline-none focus:ring-1 focus:ring-slate-300"
              >
                <option value="">국적 선택</option>
                {NATIONALITIES.map((n) => (
                  <option key={n.code} value={n.code}>
                    {n.label} ({n.code})
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="text-xs font-medium text-slate-700">생년월일</label>
              <input
                type="date"
                value={birthISO ?? ''}
                onChange={(e) => onChangeBirthISO(e.target.value)}
                className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2 text-sm focus:border-slate-400 focus:outline-none focus:ring-1 focus:ring-slate-300"
              />
            </div>
          </div>

          <div className="flex flex-col items-stretch gap-3 md:items-end">
            <button
              type="button"
              onClick={() => setShowAdvanced((v) => !v)}
              className="inline-flex items-center justify-center rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-medium text-slate-700 shadow-sm hover:bg-slate-100"
            >
              고급 설정 {showAdvanced ? '숨기기' : '열기'}
            </button>
          </div>
        </div>

        {/* Advanced drawer */}
        <div
          className={`mt-3 overflow-hidden rounded-2xl border border-dashed border-slate-200 bg-slate-50 transition-all ${
            showAdvanced ? 'max-h-64 opacity-100' : 'max-h-0 opacity-0'
          }`}
        >
          {showAdvanced && (
            <div className="p-3 md:p-4 space-y-3 text-sm">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <label className="inline-flex items-center gap-2 text-xs text-slate-700">
                  <input
                    type="checkbox"
                    checked={onlyEligible}
                    onChange={(e) => onChangeOnlyEligible(e.target.checked)}
                  />
                  가능한 국가만 보기
                </label>
                <div className="text-[11px] text-slate-500">
                  고급 설정은 기본 플로우를 해치지 않도록 접어둔 상태로 시작해요.
                </div>
              </div>

              <div>
                <div className="mb-1 text-xs font-medium text-slate-700">신청 유형</div>
                <select
                  value={applyTypeFilter}
                  onChange={(e) => onChangeApplyTypeFilter(e.target.value as InputSectionProps['applyTypeFilter'])}
                  className="w-full rounded-xl border border-slate-200 px-3 py-2 text-xs focus:border-slate-400 focus:outline-none focus:ring-1 focus:ring-slate-300"
                >
                  <option value="all">전체</option>
                  <option value="always">상시</option>
                  <option value="embassy_notice">대사관 공지</option>
                  <option value="immigration_notice">이민청 공지</option>
                  <option value="border_notice">국경/입국 공지</option>
                  <option value="lottery">추첨/쿼터</option>
                </select>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

