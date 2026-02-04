'use client';

import React, { useMemo } from 'react';
import { Reorder, AnimatePresence, motion } from 'framer-motion';
import { RouteStep, EligibilityStatus } from '../types';
import { COUNTRIES } from '../constants';
import { getInternationalAge, checkEligibility, getLastEligibleDate } from '../utils';

interface RouteRailProps {
  steps: RouteStep[];
  onUpdate: (steps: RouteStep[]) => void;
  userBirthDate: string;
}

type CalculatedStep = RouteStep & {
  country: (typeof COUNTRIES)[number];
  startAge: number;
  status: EligibilityStatus;
  lastApplyDate: string;
  year: number;
  month: number;
};

const RouteRail: React.FC<RouteRailProps> = ({ steps, onUpdate, userBirthDate }) => {
  const removeStep = (id: string) => onUpdate(steps.filter((s) => s.id !== id));

  const updateDuration = (id: string, months: number) => {
    onUpdate(steps.map((s) => (s.id === id ? { ...s, durationMonths: months } : s)));
  };

  const calculatedSteps = useMemo<CalculatedStep[]>(() => {
    const userAge = getInternationalAge(userBirthDate);

    // simulation start
    let currentSimulatedDate = new Date();
    if (userAge < 18) {
      currentSimulatedDate.setFullYear(currentSimulatedDate.getFullYear() + (18 - userAge));
    }

    return steps.map((step) => {
      const country = COUNTRIES.find((c) => c.id === step.countryId);
      if (!country) {
        throw new Error(`Country not found for countryId=${step.countryId}`);
      }

      const startAge = getInternationalAge(userBirthDate, currentSimulatedDate.toISOString());
      const status = checkEligibility(
        userBirthDate,
        country.ageMin,
        country.ageMax,
        currentSimulatedDate.toISOString(),
        country.id
      );

      const lastApplyDate = getLastEligibleDate(userBirthDate, country.ageMax);

      const year = currentSimulatedDate.getFullYear();
      const month = currentSimulatedDate.getMonth() + 1;

      const result: CalculatedStep = {
        ...step,
        country,
        startAge,
        status,
        lastApplyDate,
        year,
        month,
      };

      // advance for next step
      currentSimulatedDate = new Date(
        currentSimulatedDate.setMonth(currentSimulatedDate.getMonth() + step.durationMonths)
      );

      return result;
    });
  }, [steps, userBirthDate]);

  if (steps.length === 0) {
    return (
      <div className="p-5 rounded-[2.2rem] bg-white/5 border border-white/10 text-white/70">
        <div className="text-2xl mb-2">🛤️</div>
        <div className="font-black text-sm text-white">지도에서 국가를 선택하여</div>
        <div className="font-black text-sm text-white/70">나만의 루트를 완성하세요</div>
      </div>
    );
  }

  return (
    <div className="w-full">
      <Reorder.Group
        axis="y"
        values={steps}
        onReorder={onUpdate}
        className="flex flex-col gap-3"
      >
        <AnimatePresence initial={false}>
          {calculatedSteps.map((step, idx) => {
            const border =
              step.status === EligibilityStatus.PASS
                ? 'border-emerald-500/50'
                : step.status === EligibilityStatus.CHECK
                ? 'border-amber-500/50'
                : 'border-rose-500/50';

            return (
              <Reorder.Item
                key={step.id}
                value={steps.find((s) => s.id === step.id)!}
                className="relative group"
                initial={{ opacity: 0, x: -30 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, scale: 0.9 }}
              >
                {/* connection line */}
                {idx < calculatedSteps.length - 1 ? (
                  <div className="absolute left-6 top-16 bottom-[-12px] w-px bg-white/10" />
                ) : null}

                <div
                  className={[
                    'rounded-[2.2rem] bg-white/5 border border-white/10 p-5',
                    'backdrop-blur-xl shadow-[0_20px_50px_rgba(0,0,0,0.25)]',
                    'transition-all',
                    border,
                  ].join(' ')}
                >
                  {/* header */}
                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0">
                      <div className="flex items-center gap-3">
                        <div className="text-2xl">{step.country.emoji}</div>
                        <div className="min-w-0">
                          <div className="text-white font-black text-sm truncate">
                            {step.country.countryNameKo}
                          </div>
                          <div className="text-white/40 font-extrabold text-[11px] mt-1">
                            {step.year}년 {step.month}월 입국 예상
                          </div>
                        </div>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => removeStep(step.id)}
                      className="w-8 h-8 rounded-full bg-white/5 hover:bg-rose-500/20 hover:text-rose-500 flex items-center justify-center text-xs transition-all text-white/20 shrink-0"
                      aria-label="삭제"
                      title="삭제"
                    >
                      ✕
                    </button>
                  </div>

                  {/* meta */}
                  <div className="mt-4 grid grid-cols-2 gap-2 text-[11px] font-black">
                    <div className="text-white/60">예상 나이 만 {step.startAge}세</div>
                    <div className="text-white/40 text-right">
                      최대 {step.country.maxStayYears}년 가능
                    </div>
                  </div>

                  {/* duration */}
                  <div className="mt-4">
                    <label className="block text-[10px] font-extrabold tracking-widest uppercase text-white/30 mb-2">
                      duration
                    </label>
                    <select
                      value={step.durationMonths}
                      onChange={(e) => updateDuration(step.id, Number(e.target.value))}
                      className="w-full bg-[#151515] border border-white/10 rounded-xl px-4 py-2.5 text-[11px] font-black outline-none focus:ring-1 focus:ring-white/20 appearance-none text-white/70"
                    >
                      {[6, 12, 18, 24, 36]
                        .filter((m) => m <= step.country.maxStayYears * 12)
                        .map((m) => (
                          <option key={m} value={m}>
                            {m}개월 체류 ({Math.floor(m / 12)}년
                            {m % 12 > 0 ? ` ${m % 12}개월` : ''})
                          </option>
                        ))}
                    </select>
                  </div>
                </div>
              </Reorder.Item>
            );
          })}
        </AnimatePresence>
      </Reorder.Group>

      {/* Footer */}
      <motion.div
        className="mt-4 text-center text-white/30 font-black tracking-widest uppercase text-[11px]"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
      >
        Your Adventure Ends Here
      </motion.div>
    </div>
  );
};

export default RouteRail;
