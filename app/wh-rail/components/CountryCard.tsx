'use client';

import React from 'react';
import { CountryData, EligibilityStatus } from '../types';
import { checkEligibility } from '../utils';

interface CountryCardProps {
  country: CountryData;
  userBirthDate: string;
  onDetail: () => void;
  onAdd: () => void;
  onMouseEnter?: () => void;
  onMouseLeave?: () => void;
}

const CountryCard: React.FC<CountryCardProps> = ({
  country,
  userBirthDate,
  onDetail,
  onAdd,
  onMouseEnter,
  onMouseLeave,
}) => {
  const status = checkEligibility(
    userBirthDate,
    country.ageMin,
    country.ageMax,
    undefined,
    country.id
  );

  const statusColor =
    status === EligibilityStatus.PASS
      ? 'text-emerald-600 bg-emerald-50'
      : status === EligibilityStatus.FAIL
      ? 'text-rose-600 bg-rose-50'
      : 'text-amber-600 bg-amber-50';

  const statusLabel =
    status === EligibilityStatus.PASS
      ? '신청 가능'
      : status === EligibilityStatus.FAIL
      ? '나이 초과'
      : '확인 필요';

  return (
    <div
      draggable={status !== EligibilityStatus.FAIL}
      onDragStart={(e) => e.dataTransfer.setData('countryId', country.id)}
      onMouseEnter={onMouseEnter}
      onMouseLeave={onMouseLeave}
      className="bg-white border-2 border-slate-100 rounded-[2.2rem] p-5 shadow-sm hover:shadow-xl hover:border-indigo-100 transition-all flex flex-col justify-between group cursor-grab active:cursor-grabbing min-h-[160px]"
    >
      {/* Top */}
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <div className="flex items-center gap-2">
            <span className="text-2xl leading-none">{country.emoji}</span>
            <div className="min-w-0">
              <div className="font-black text-slate-900 text-[13px] truncate">
                {country.countryNameKo}
              </div>
              <div className="text-[11px] text-slate-400 font-extrabold">
                {country.countryCode}
              </div>
            </div>
          </div>

          {country.description ? (
            <p className="mt-2 text-[11px] text-slate-500 leading-relaxed line-clamp-2">
              {country.description}
            </p>
          ) : null}
        </div>

        <span
          className={`shrink-0 ${statusColor} text-[10px] font-black px-2.5 py-1.5 rounded-full`}
        >
          {statusLabel}
        </span>
      </div>

      {/* Buttons */}
      <div className="mt-4 flex gap-2">
        <button
          type="button"
          onClick={onDetail}
          className="flex-1 bg-slate-50 hover:bg-slate-100 text-slate-600 font-black py-2.5 rounded-2xl text-[11px] transition-all relative overflow-hidden group/btn"
        >
          상세 정보
          <span className="ml-1 opacity-70">상세내용 보기 →</span>
        </button>

        <button
          type="button"
          onClick={onAdd}
          disabled={status === EligibilityStatus.FAIL}
          className="flex-1 bg-indigo-600 hover:bg-indigo-700 disabled:bg-slate-300 text-white font-black py-2.5 rounded-2xl text-[11px] transition-all shadow-lg shadow-indigo-100 active:scale-95"
        >
          여정에 추가
        </button>
      </div>
    </div>
  );
};

export default CountryCard;
