'use client';

import React from 'react';
import { formatKoDate } from '@/lib/age';

type SummaryBarProps = {
  nationalityLabel: string | null;
  birthISO: string | null;
  age: number | null;
  eligibleCount: number | null;
  atISO: string | null;
  lastAge30DeadlineISO: string | null;
};

export function SummaryBar({
  nationalityLabel,
  birthISO,
  age,
  eligibleCount,
  atISO,
  lastAge30DeadlineISO,
}: SummaryBarProps) {
  const hasCoreInput = nationalityLabel && birthISO && age != null && atISO;

  return (
    <div className="sticky top-0 z-30 border-b border-slate-200 bg-slate-50/80 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-2.5">
        <div className="flex min-w-0 flex-1 items-center gap-3">
          {hasCoreInput ? (
            <>
              <div className="truncate text-sm text-slate-700">
                <span className="font-medium text-slate-900">{nationalityLabel}</span>
                <span className="mx-1.5 text-slate-400">·</span>
                <span className="font-mono">{birthISO}</span>
                <span className="mx-1.5 text-slate-400">·</span>
                <span className="font-medium">만 {age}세</span>
                {eligibleCount != null && (
                  <>
                    <span className="mx-1.5 text-slate-400">·</span>
                    <span className="text-slate-700">가능 {eligibleCount}개국</span>
                  </>
                )}
              </div>
              <div className="hidden text-xs text-slate-500 sm:block">
                기준일 <span className="font-mono">{atISO}</span>
              </div>
            </>
          ) : (
            <div className="text-sm text-slate-600">
              <span className="font-medium text-slate-900">워홀 플래너</span>
              <span className="mx-1.5 text-slate-400">·</span>
              국적/생년월일을 입력하면, 나이 기준 가능한 국가와 종료일을 바로 보여드려요.
            </div>
          )}
        </div>

        <div className="flex flex-col items-end gap-0.5 text-right">
          {lastAge30DeadlineISO && age != null ? (
            <>
              <div className="text-xs text-slate-500">만 30세 기준 종료일(추정)</div>
              <div className="text-sm font-medium text-slate-900">{formatKoDate(lastAge30DeadlineISO)}</div>
            </>
          ) : (
            <div className="text-xs text-slate-500">10초 안에 “내 나이/가능국가/종료일”을 파악해보세요.</div>
          )}
        </div>
      </div>
    </div>
  );
}

