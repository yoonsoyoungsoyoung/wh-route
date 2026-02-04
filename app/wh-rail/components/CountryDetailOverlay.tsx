'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { CountryData } from '../types';
import { convertToKRW, formatMoney  } from '../utils';

interface CountryDetailOverlayProps {
  country: CountryData;
  userBirthDate: string;
  onClose: () => void;
  onAdd: () => void;
}

const CountryDetailOverlay: React.FC<CountryDetailOverlayProps> = ({
  country,
  userBirthDate,
  onClose,
  onAdd,
}) => {
  const wageInKRW = convertToKRW(country.avgWage);

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95, x: -30 }}
      animate={{ opacity: 1, scale: 1, x: 0 }}
      exit={{ opacity: 0, scale: 0.95, x: -30 }}
      className="fixed inset-x-4 bottom-32 md:inset-x-auto md:top-28 md:left-10 z-[100] w-auto max-w-full md:w-[440px] glass-dark rounded-[2.5rem] md:rounded-[3.5rem] shadow-[0_50px_100px_rgba(0,0,0,0.9)] border border-white/5 flex flex-col max-h-[60vh] md:max-h-[72vh] overflow-hidden"
      role="dialog"
      aria-modal="true"
    >
      {/* Header */}
      <div className="p-6 md:p-8 border-b border-white/5">
        <div className="flex items-start justify-between gap-4">
          <div className="min-w-0">
            <div className="text-white font-black text-lg md:text-xl truncate">
              {country.countryNameKo}
            </div>
            <div className="text-white/40 font-extrabold text-[11px] md:text-[12px] mt-1">
              {country.countryCode} · 만 {country.ageMax}세 신청 가능
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="w-12 h-12 rounded-full bg-white/5 hover:bg-white/10 flex items-center justify-center text-white/40 hover:text-white transition-all border border-white/5 shadow-lg active:scale-90 shrink-0"
            aria-label="닫기"
          >
            ✕
          </button>
        </div>

        {country.description ? (
          <p className="mt-4 text-white/60 text-[12px] md:text-[13px] leading-relaxed">
            {country.description}
          </p>
        ) : null}
      </div>

      {/* Body */}
      <div className="p-6 md:p-8 overflow-y-auto">
        {/* Stats Grid */}
        <div className="grid grid-cols-2 gap-3 md:gap-4">
          <DataPoint label="평균 시급" value={formatMoney(country.avgWage)} />
          <DataPoint label="원화 환산" value={wageInKRW} />
          <DataPoint label="최소 나이" value={`만 ${country.ageMin}세`} />
          <DataPoint label="최대 나이" value={`만 ${country.ageMax}세`} />
        </div>

        {/* Social / Links (optional) */}
        <div className="mt-6 flex gap-3">
        {country.officialLinks?.overview ? (
            <SocialIcon href={country.officialLinks.overview} icon="ⓘ" bg="bg-white/5" />
            ) : null}
            {country.officialLinks?.apply ? (
            <SocialIcon href={country.officialLinks.apply} icon="⇢" bg="bg-white/5" />
            ) : null}

        </div>

        {/* Link Actions */}
        <div className="mt-6 flex gap-2">
          {country.officialLinks?.overview ? (
            <a
              href={country.officialLinks.overview}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 bg-white/5 hover:bg-white/10 border border-white/5 rounded-2xl py-4 text-[11px] md:text-[13px] font-black transition-all text-center text-white/60 flex items-center justify-center tracking-widest uppercase"
            >
              공식 가이드 보기
            </a>
          ) : (
            <div className="flex-1 bg-white/5 border border-white/5 rounded-2xl py-4 text-[11px] md:text-[13px] font-black text-center text-white/30 flex items-center justify-center tracking-widest uppercase">
              공식 링크 없음
            </div>
          )}
        </div>
      </div>

      {/* Footer Action */}
      <div className="p-6 md:p-8 pt-0">
        <button
          type="button"
          onClick={onAdd}
          className="w-full py-5 md:py-6 rounded-2xl md:rounded-[2.2rem] bg-white text-[#0a0a0a] font-black text-sm md:text-base shadow-[0_20px_50px_rgba(255,255,255,0.15)] transition-all active:scale-95 hover:brightness-110 shrink-0"
        >
          나의 여정 루트에 추가
        </button>
      </div>
    </motion.div>
  );
};

const DataPoint = ({ label, value }: { label: string; value: string }) => (
  <div className="bg-white/5 border border-white/5 rounded-2xl p-4">
    <div className="text-white/40 text-[10px] md:text-[11px] font-extrabold tracking-widest uppercase">
      {label}
    </div>
    <div className="mt-2 text-white text-[13px] md:text-[14px] font-black">{value}</div>
  </div>
);

const SocialIcon = ({ href, icon, bg }: { href: string; icon: string; bg: string }) => (
  <a
    href={href}
    target="_blank"
    rel="noopener noreferrer"
    className={`w-14 h-14 md:w-16 md:h-16 rounded-2xl ${bg} flex items-center justify-center text-[14px] md:text-[18px] font-black hover:scale-110 transition-transform border border-white/5 text-white/50 shadow-md`}
  >
    {icon}
  </a>
);

// function formatMoney(value: number | undefined) {
//   if (value == null) return '—';
//   // 숫자 단순 표시 (AUD 같은 단위는 타입에 맞춰 수정 가능)
//   return `${value.toLocaleString()} AUD`;
// }

export default CountryDetailOverlay;
