'use client';

import React, { useEffect, useState } from 'react';

type BirthInputProps = {
  value: string | null;
  onChange: (iso: string | null) => void;
  targetAge: 30 | 35;
  onChangeTargetAge: (v: 30 | 35) => void;
};

export function BirthInput({ value, onChange, targetAge, onChangeTargetAge }: BirthInputProps) {
  const [y, setY] = useState('');
  const [m, setM] = useState('');
  const [d, setD] = useState('');

  // value가 바깥에서 바뀌었을 때만 내부 상태를 동기화
  useEffect(() => {
    if (!value) {
      setY('');
      setM('');
      setD('');
      return;
    }
    const [yy, mm, dd] = value.split('-');
    setY(yy ?? '');
    setM(mm ?? '');
    setD(dd ?? '');
  }, [value]);

  function emitIfComplete(nextY: string, nextM: string, nextD: string) {
    if (nextY.length === 4 && nextM.length === 2 && nextD.length === 2) {
      onChange(`${nextY}-${nextM}-${nextD}`);
    }
  }

  return (
    <div className="mx-auto mt-5 flex max-w-xl flex-col items-center gap-3 px-4">
      <span className="text-slate-500 text-3xl">워킹홀리데이 나이 측정기</span>
      <div className="text-xs font-medium tracking-wide text-slate-300">생년월일</div>
      <div className="flex items-center gap-2 text-sm">
        <input
          type="text"
          inputMode="numeric"
          maxLength={4}
          placeholder="1997"
          className="w-20 rounded-2xl border border-slate-700/80 bg-slate-900/90 px-3 py-2 text-center text-sm text-slate-50 placeholder:text-slate-600 focus:border-amber-300 focus:outline-none focus:ring-1 focus:ring-amber-300"
          value={y}
          onChange={(e) => {
            const raw = e.target.value.replace(/\D/g, '').slice(0, 4);
            setY(raw);
            emitIfComplete(raw, m, d);
          }}
        />
        <span className="text-slate-500">/</span>
        <input
          type="text"
          inputMode="numeric"
          maxLength={2}
          placeholder="10"
          className="w-14 rounded-2xl border border-slate-700/80 bg-slate-900/90 px-3 py-2 text-center text-sm text-slate-50 placeholder:text-slate-600 focus:border-amber-300 focus:outline-none focus:ring-1 focus:ring-amber-300"
          value={m}
          onChange={(e) => {
            const raw = e.target.value.replace(/\D/g, '').slice(0, 2);
            setM(raw);
            emitIfComplete(y, raw, d);
          }}
        />
        <span className="text-slate-500">/</span>
        <input
          type="text"
          inputMode="numeric"
          maxLength={2}
          placeholder="13"
          className="w-14 rounded-2xl border border-slate-700/80 bg-slate-900/90 px-3 py-2 text-center text-sm text-slate-50 placeholder:text-slate-600 focus:border-amber-300 focus:outline-none focus:ring-1 focus:ring-amber-300"
          value={d}
          onChange={(e) => {
            const raw = e.target.value.replace(/\D/g, '').slice(0, 2);
            setD(raw);
            emitIfComplete(y, m, raw);
          }}
        />
      </div>

      <div className="mt-1 flex items-center gap-2 text-xs text-slate-400">
        <span className="mr-1 text-[11px] uppercase tracking-[0.16em] text-slate-500">Target Age</span>
        <button
          type="button"
          onClick={() => onChangeTargetAge(30)}
          className={`rounded-full px-3 py-1 text-[11px] font-medium ${
            targetAge === 30
              ? 'bg-amber-300 text-slate-900'
              : 'bg-slate-900/80 text-slate-200 ring-1 ring-slate-700/80'
          }`}
        >
          만 30
        </button>
        <button
          type="button"
          onClick={() => onChangeTargetAge(35)}
          className={`rounded-full px-3 py-1 text-[11px] font-medium ${
            targetAge === 35
              ? 'bg-amber-300 text-slate-900'
              : 'bg-slate-900/80 text-slate-200 ring-1 ring-slate-700/80'
          }`}
        >
          만 35
        </button>
      </div>
    </div>
  );
}

