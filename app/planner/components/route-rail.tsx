'use client';

import React, { useMemo } from 'react';
import { Country, Program } from './types';
import { ageAt, formatKoDate, formatYMD } from '@/lib/age';

type RouteStep = {
  country: Country;
  program: Program | null;
};

export type RouteRailProps = {
  steps: RouteStep[];
  birthISO: string | null;
  atISO: string | null;
  onAddStepById: (id: string) => void;
  onRemoveStepById: (id: string) => void;
};

export function RouteRail({ steps, birthISO, atISO, onAddStepById, onRemoveStepById }: RouteRailProps) {
  const timeline = useMemo(() => {
    if (!birthISO || !atISO) return [];
    try {
      const startDate = new Date(atISO);
      if (Number.isNaN(startDate.getTime())) return [];
      let cursor = startDate;
      const out: Array<{
        id: string;
        countryNameKo: string;
        startISO: string;
        startAge: number;
        exceeds30: boolean;
        exceeds35: boolean;
        stayMonths: number;
      }> = [];

      for (const step of steps) {
        const startISO = formatYMD(cursor);
        const startAge = ageAt(birthISO, startISO);
        const stayMonths = step.program?.maxStayMonths ?? 12;

        out.push({
          id: step.country.id,
          countryNameKo: step.country.countryNameKo,
          startISO,
          startAge,
          exceeds30: startAge >= 30,
          exceeds35: startAge >= 35,
          stayMonths,
        });

        // advance cursor by stayMonths (roughly)
        const next = new Date(cursor);
        next.setMonth(next.getMonth() + stayMonths);
        cursor = next;
      }

      return out;
    } catch {
      return [];
    }
  }, [steps, birthISO, atISO]);

  const hasWarning = timeline.some((t) => t.exceeds30);

  return (
    <section className="border-t border-slate-200 bg-slate-50/80">
      <div
        className="mx-auto flex max-w-7xl items-stretch gap-3 px-4 py-3"
        onDragOver={(e) => {
          if (e.dataTransfer.types.includes('text/wh-country-id')) {
            e.preventDefault();
          }
        }}
        onDrop={(e) => {
          const id = e.dataTransfer.getData('text/wh-country-id');
          if (id) {
            onAddStepById(id);
          }
        }}
      >
        <div className="hidden flex-col gap-1 text-xs text-slate-600 sm:flex">
          <div className="font-semibold text-slate-900">Route Rail</div>
          <div>카드를 드래그하거나 + 루트추가 버튼으로 워홀 루트를 설계해보세요.</div>
          <div className="flex items-center gap-2 text-[11px] text-slate-500">
            <span className="inline-flex items-center gap-1">
              <span className="h-1.5 w-4 rounded-full bg-sky-400" /> 만 30세 기준선
            </span>
            <span className="inline-flex items-center gap-1">
              <span className="h-1.5 w-4 rounded-full bg-rose-400" /> 만 35세 기준선
            </span>
          </div>
        </div>

        <div className="flex-1 overflow-x-auto">
          <div className="relative flex min-h-[80px] items-center gap-4">
            {/* baseline */}
            <div className="absolute inset-x-0 top-1/2 -translate-y-1/2 border-t border-dashed border-slate-300" />

            {timeline.length === 0 ? (
              <div className="relative ml-1 rounded-full border border-dashed border-slate-300 bg-white/60 px-3 py-2 text-xs text-slate-500">
                아직 루트가 비어 있어요. 국가 카드를 아래로 드래그하거나, 카드의 + 루트추가 버튼을 눌러보세요.
              </div>
            ) : (
              <>
                {timeline.map((step, index) => (
                  <div
                    key={step.id + index}
                    className={`relative flex min-w-[160px] flex-col rounded-2xl border bg-white px-3 py-2 text-xs shadow-sm ${
                      step.exceeds35
                        ? 'border-rose-400 ring-1 ring-rose-300'
                        : step.exceeds30
                        ? 'border-amber-400 ring-1 ring-amber-300'
                        : 'border-slate-200 ring-1 ring-slate-100'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <div className="truncate font-semibold text-slate-900">{step.countryNameKo}</div>
                      <button
                        type="button"
                        className="text-[10px] text-slate-400 hover:text-slate-600"
                        onClick={() => onRemoveStepById(step.id)}
                      >
                        제거
                      </button>
                    </div>
                    <div className="mt-1 flex items-center gap-2 text-[11px] text-slate-600">
                      <span className="font-mono text-[11px]">{formatKoDate(step.startISO)}</span>
                    </div>
                    <div className="mt-0.5 flex items-center gap-2 text-[11px]">
                      <span className="text-slate-500">시작 나이</span>
                      <span
                        className={`font-semibold ${
                          step.exceeds35
                            ? 'text-rose-600'
                            : step.exceeds30
                            ? 'text-amber-600'
                            : 'text-slate-900'
                        }`}
                      >
                        만 {step.startAge}세
                      </span>
                      <span className="text-slate-400">·</span>
                      <span className="text-slate-500">체류</span>
                      <span className="font-medium text-slate-900">{step.stayMonths}개월</span>
                    </div>
                  </div>
                ))}
              </>
            )}
          </div>
        </div>

        {hasWarning && (
          <div className="hidden max-w-[220px] flex-col justify-center rounded-xl bg-white/70 p-2.5 text-[11px] text-slate-700 ring-1 ring-amber-300 sm:flex">
            <div className="font-semibold text-amber-700">나이 기준 주의</div>
            <div className="mt-0.5">
              일부 스텝은 시작 시점에 만 30세/35세를 넘을 수 있어요. 실제 비자별 나이 기준을 반드시 다시 확인해 주세요.
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

