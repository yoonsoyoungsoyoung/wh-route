'use client';

import React from 'react';
import { Country, Program, EligibilityStatus } from './types';

type DrawerItem = {
  country: Country;
  program: Program | null;
  status: EligibilityStatus;
};

type CountryDrawerProps = {
  open: boolean;
  items: DrawerItem[];
  onClose: () => void;
};

export function CountryDrawer({ open, items, onClose }: CountryDrawerProps) {
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-40 flex flex-col justify-end">
      <div className="flex-1 bg-slate-900/50" onClick={onClose} aria-hidden="true" />
      <div className="max-h-[60vh] w-full rounded-t-3xl bg-slate-950/95 p-4 text-slate-50 shadow-2xl ring-1 ring-slate-800/80 backdrop-blur">
        <div className="mx-auto flex max-w-xl items-center justify-between pb-2">
          <div className="text-sm font-semibold">국가 보기</div>
          <button
            type="button"
            className="text-xs text-slate-400 hover:text-slate-100"
            onClick={onClose}
          >
            닫기
          </button>
        </div>

        <div className="mx-auto max-w-xl space-y-2 overflow-y-auto pb-1 pt-1">
          {items.map(({ country, program }) => (
            <div
              key={country.id}
              className="flex items-center justify-between rounded-2xl bg-slate-900/70 px-3 py-2 text-xs ring-1 ring-slate-700/80"
            >
              <div>
                <div className="font-semibold">{country.countryNameKo}</div>
                <div className="text-[11px] text-slate-400">{country.countryNameEn}</div>
              </div>
              <div className="text-right text-[11px] text-slate-300">
                <div className="font-medium">
                  {program ? `${program.maxStayMonths}개월` : '체류기간 정보 없음'}
                </div>
                <div className="text-slate-500">자세한 정보는 추후 추가 예정</div>
              </div>
            </div>
          ))}

          {items.length === 0 && (
            <div className="py-4 text-center text-xs text-slate-400">
              현재 조건에 해당하는 국가가 없어요. 생년월일이나 목표 기준을 조정해 보세요.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

