'use client';

import React from 'react';
import { Country, Program } from './types';
import { formatKoDate } from '@/lib/age';

type DetailPanelProps = {
  open: boolean;
  country: Country | null;
  program: Program | null;
  onClose: () => void;
};

export function DetailPanel({ open, country, program, onClose }: DetailPanelProps) {
  if (!open || !country) return null;

  return (
    <div className="fixed inset-0 z-40 flex justify-end">
      <div
        className="absolute inset-0 bg-slate-900/40"
        aria-hidden="true"
        onClick={onClose}
      />
      <aside className="relative flex h-full w-full max-w-md flex-col bg-white shadow-2xl">
        <header className="relative h-32 overflow-hidden bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white">
          <div className="absolute inset-0 opacity-30">
            <svg className="h-full w-full" viewBox="0 0 400 160" aria-hidden="true">
              <defs>
                <linearGradient id="detail-bg" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.6" />
                  <stop offset="50%" stopColor="#22c55e" stopOpacity="0.3" />
                  <stop offset="100%" stopColor="#eab308" stopOpacity="0.3" />
                </linearGradient>
              </defs>
              <circle cx="40" cy="40" r="80" fill="url(#detail-bg)" />
              <circle cx="260" cy="0" r="120" fill="url(#detail-bg)" />
              <circle cx="360" cy="120" r="90" fill="url(#detail-bg)" />
            </svg>
          </div>
          <div className="relative flex h-full items-end justify-between px-4 pb-3">
            <div>
              <div className="text-xs uppercase tracking-wide text-slate-200">워홀 국가 상세</div>
              <div className="mt-1 text-lg font-semibold">
                {country.countryNameKo}{' '}
                <span className="text-xs font-normal text-slate-200">({country.countryCode})</span>
              </div>
              <div className="text-xs text-slate-300">{country.countryNameEn}</div>
            </div>
            <button
              type="button"
              onClick={onClose}
              className="rounded-full bg-slate-900/70 p-1.5 text-xs text-slate-100 hover:bg-slate-800"
            >
              닫기
            </button>
          </div>
        </header>

        <div className="flex-1 overflow-y-auto px-4 py-3 text-sm text-slate-800">
          <Section title="신청 방법">
            <p className="text-xs text-slate-600">
              이 섹션에는 대사관/이민청/공식 워홀 사이트 기준의 실제 신청 절차가 요약될 예정입니다.
              지금은 자리만 잡아두었어요.
            </p>
          </Section>

          <Section title="최대 체류 / 학업 제한">
            {program ? (
              <ul className="space-y-1.5 text-xs text-slate-700">
                <li>· 최대 체류 기간: {program.maxStayMonths}개월 (프로그램 기준)</li>
                <li>· 연령 기준: 만 {program.ageMin}~{program.ageMax}세</li>
                <li>· 학업 제한: 프로그램/법령에 따라 상이 (상세 설명 예정)</li>
                <li>· 신청 유형: {program.applyType} (실제 표현은 로컬라이징할 예정)</li>
                <li>· 데이터 기준일: {formatKoDate(program.updatedAt)}</li>
              </ul>
            ) : (
              <p className="text-xs text-slate-600">
                해당 국적에 대한 상세 프로그램 데이터가 아직 없어요. 나중에 업데이트될 예정입니다.
              </p>
            )}
          </Section>

          <Section title="일자리 / 시급 (placeholder)">
            <PlaceholderText />
          </Section>

          <Section title="월별 날씨 (placeholder)">
            <PlaceholderText />
          </Section>

          <Section title="거리 / 한국인 비율 (placeholder)">
            <PlaceholderText />
          </Section>

          <Section title="이민 / 학생 / 취업 루트 (placeholder)">
            <PlaceholderText />
          </Section>
        </div>

        <footer className="border-t border-slate-200 bg-slate-50 px-4 py-3 text-xs text-slate-700">
          <div className="flex flex-col gap-2">
            <div>더 자세한 조건은 공식 사이트에서 반드시 다시 확인해 주세요.</div>
            <button
              type="button"
              className="inline-flex items-center justify-center rounded-xl bg-slate-900 px-3 py-2 text-xs font-medium text-white hover:bg-slate-800"
            >
              재외동포청 워홀 공식 사이트에서 더 자세히 보기 (링크 예정)
            </button>
          </div>
        </footer>
      </aside>
    </div>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="mb-3 rounded-xl bg-slate-50 p-3 ring-1 ring-slate-200">
      <h3 className="text-xs font-semibold text-slate-900">{title}</h3>
      <div className="mt-1.5">{children}</div>
    </section>
  );
}

function PlaceholderText() {
  return (
    <p className="text-xs text-slate-600">
      실제 데이터/그래프가 연결되면, 이 섹션에는 국가별 일자리, 평균 시급, 계절별 기온/강수량, 한국인 밀도, 이민/학생/취업
      루트 요약 등이 표시될 예정입니다.
    </p>
  );
}

