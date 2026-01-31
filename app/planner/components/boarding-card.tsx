'use client';

import React from 'react';
import { Country } from './types';
import { formatKoDate } from '@/lib/age';

type BoardingCardProps = {
  age: number | null;
  eligibleCountries: Country[];
  targetAge: 30 | 35;
  lastDeadlineISO: string | null;
  onClickPrimary: () => void;
  onToggleList: () => void;
};

export function BoardingCard({
  age,
  eligibleCountries,
  targetAge,
  lastDeadlineISO,
  onClickPrimary,
  onToggleList,
}: BoardingCardProps) {
  const eligibleCount = eligibleCountries.length;

  return (
    <div className="relative mx-auto mt-6 w-full max-w-xl">
      {/* Minimal glass card */}
      <div className="glass p-5">
        <div className="flex items-start justify-between gap-4">
          <div className="min-w-0">
            <div className="label">Working Holiday</div>

            <div
              className="mt-2 text-4xl font-semibold"
              style={{ letterSpacing: '-0.02em', color: 'var(--text-0)' }}
            >
              {age != null ? (
                <>만 {age}세</>
              ) : (
                <span style={{ color: 'var(--text-2)' }} className="text-3xl">
                  만 n세
                </span>
              )}
            </div>

            <div className="mt-3 flex flex-wrap items-center gap-2">
              {/* Count pill: subtle green outline only */}
              <span
                className="pill inline-flex items-center gap-2 px-3 py-1 text-xs font-semibold"
                style={{
                  background: 'rgba(255,255,255,0.03)',
                  border: '1px solid rgba(46,229,157,0.28)',
                  color: 'var(--text-0)',
                }}
              >
                <span style={{ color: 'var(--accent)' }}>가능</span>
                {eligibleCount}개국
              </span>

              {/* Country codes: quiet chips */}
              <div className="flex flex-wrap items-center gap-1 text-xs">
                {eligibleCountries.slice(0, 6).map((c) => (
                  <span
                    key={c.id}
                    className="inline-flex items-center rounded-full px-2 py-0.5 text-[10px] font-medium"
                    style={{
                      background: 'rgba(255,255,255,0.04)',
                      border: '1px solid var(--border)',
                      color: 'var(--text-1)',
                    }}
                  >
                    {c.countryCode}
                  </span>
                ))}
                {eligibleCount > 6 && (
                  <span className="text-[10px]" style={{ color: 'var(--text-2)' }}>
                    +{eligibleCount - 6}
                  </span>
                )}
              </div>
            </div>
          </div>

          {/* Right column */}
          <div className="flex flex-col items-end gap-2 text-right">
            <div
              className="rounded-2xl px-3 py-2"
              style={{
                background: 'rgba(255,255,255,0.04)',
                border: '1px solid var(--border)',
              }}
            >
              <div className="label">Target</div>
              <div className="mt-0.5 text-[12px] font-semibold" style={{ color: 'var(--text-0)' }}>
                만 {targetAge} 종료(추정)
              </div>
              <div className="mt-0.5 text-[11px]" style={{ color: 'var(--text-1)' }}>
                {lastDeadlineISO ? formatKoDate(lastDeadlineISO) : '해당 기준의 프로그램이 없어요'}
              </div>

              {/* subtle green underline (very minimal accent) */}
              <div
                className="mt-2 h-px w-full"
                style={{ background: 'rgba(46,229,157,0.18)' }}
              />
            </div>

            {/* Primary button: white pill (clean) */}
            <button
              type="button"
              onClick={onClickPrimary}
              className="pill mt-1 inline-flex items-center justify-center px-4 py-2 text-xs font-semibold transition active:scale-[0.98]"
              style={{
                background: 'var(--text-0)',
                color: 'var(--bg-0)',
              }}
            >
              루트 만들기
            </button>

            {/* Secondary button: quiet ghost */}
            <button
              type="button"
              onClick={onToggleList}
              className="pill inline-flex items-center justify-center px-3 py-1.5 text-[11px] transition hover:opacity-90"
              style={{
                background: 'rgba(255,255,255,0.02)',
                border: '1px solid var(--border)',
                color: 'var(--text-1)',
              }}
            >
              국가 보기
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
