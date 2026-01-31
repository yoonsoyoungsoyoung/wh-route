'use client';

import React from 'react';
import { Country, EligibilityStatus, Program } from './types';
import { formatKoDate } from '@/lib/age';
import { remainingToMaxAge, lastEligibleDateEstimate } from '@/lib/eligibility';

type ComputedCountry = {
  country: Country;
  program: Program | null;
  status: EligibilityStatus;
};

export type HoverSelectHandlers = {
  selectedId: string | null;
  hoveredId: string | null;
  onHover: (id: string | null) => void;
  onSelect: (id: string) => void;
};

export function MapAndListDesktop({
  items,
  age,
  birthISO,
  atISO,
  hoverSelect,
  onAddToRoute,
  onOpenDetail,
}: {
  items: ComputedCountry[];
  age: number | null;
  birthISO: string;
  atISO: string;
  hoverSelect: HoverSelectHandlers;
  onAddToRoute: (id: string) => void;
  onOpenDetail: (id: string) => void;
}) {
  return (
    <section className="hidden gap-4 px-4 pb-6 lg:grid lg:grid-cols-[minmax(0,1.1fr),minmax(0,1.1fr)]">
      <CountryList
        items={items}
        age={age}
        birthISO={birthISO}
        atISO={atISO}
        hoverSelect={hoverSelect}
        onAddToRoute={onAddToRoute}
        onOpenDetail={onOpenDetail}
      />
      <WorldMap items={items} hoverSelect={hoverSelect} />
    </section>
  );
}

export function MapAndListMobile({
  items,
  age,
  birthISO,
  atISO,
  hoverSelect,
  onAddToRoute,
  onOpenDetail,
  tab,
  onChangeTab,
}: {
  items: ComputedCountry[];
  age: number | null;
  birthISO: string;
  atISO: string;
  hoverSelect: HoverSelectHandlers;
  onAddToRoute: (id: string) => void;
  onOpenDetail: (id: string) => void;
  tab: 'map' | 'list';
  onChangeTab: (t: 'map' | 'list') => void;
}) {
  return (
    <section className="lg:hidden px-4 pb-6">
      <div className="mb-3 inline-flex rounded-2xl bg-white p-1 ring-1 ring-slate-200">
        {(['map', 'list'] as const).map((t) => (
          <button
            key={t}
            type="button"
            onClick={() => onChangeTab(t)}
            className={`px-3 py-1.5 text-xs rounded-xl ${
              tab === t ? 'bg-slate-900 text-white' : 'text-slate-700 hover:bg-slate-50'
            }`}
          >
            {t === 'map' ? '지도' : '리스트'}
          </button>
        ))}
      </div>
      {tab === 'map' ? (
        <WorldMap items={items} hoverSelect={hoverSelect} />
      ) : (
        <CountryList
          items={items}
          age={age}
          birthISO={birthISO}
          atISO={atISO}
          hoverSelect={hoverSelect}
          onAddToRoute={onAddToRoute}
          onOpenDetail={onOpenDetail}
        />
      )}
    </section>
  );
}

function statusTone(status: EligibilityStatus): { chip: string; dot: string } {
  if (status === 'eligible') return { chip: 'bg-emerald-100 text-emerald-800 ring-emerald-200', dot: 'fill-emerald-500' };
  if (status === 'ineligible') return { chip: 'bg-rose-100 text-rose-800 ring-rose-200', dot: 'fill-rose-500' };
  return { chip: 'bg-amber-100 text-amber-900 ring-amber-200', dot: 'fill-amber-500' };
}

function labelApplyType(type: Program['applyType']): string {
  const map: Record<Program['applyType'], string> = {
    always: '상시',
    embassy_notice: '대사관 공지',
    immigration_notice: '이민청 공지',
    border_notice: '국경/입국 공지',
    lottery: '추첨/쿼터',
  };
  return map[type] ?? type;
}

function labelStudyLimit(limit: Program['studyLimit']): string {
  switch (limit.type) {
    case 'none':
      return '제한 없음';
    case 'max_months':
      return `최대 ${limit.months}개월`;
    case 'conditional':
      return '조건부(상세 확인)';
    case 'check_official':
      return '공식 안내 확인';
    default:
      return '확인 필요';
  }
}

function Badge({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-flex items-center rounded-full bg-slate-50 px-2.5 py-1 text-[11px] font-medium text-slate-700 ring-1 ring-slate-200">
      {children}
    </span>
  );
}

function CountryList({
  items,
  age,
  birthISO,
  atISO,
  hoverSelect,
  onAddToRoute,
  onOpenDetail,
}: {
  items: ComputedCountry[];
  age: number | null;
  birthISO: string;
  atISO: string;
  hoverSelect: HoverSelectHandlers;
  onAddToRoute: (id: string) => void;
  onOpenDetail: (id: string) => void;
}) {
  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between gap-3">
        <div className="text-sm font-semibold text-slate-900">국가 리스트</div>
        <div className="text-xs text-slate-600">{items.length}개 국가</div>
      </div>
      <div className="grid grid-cols-1 gap-3 xl:grid-cols-2">
        {items.map(({ country, program, status }) => {
          const isSelected = hoverSelect.selectedId === country.id;
          const isHovered = hoverSelect.hoveredId === country.id;
          const tone = statusTone(status);

          const remaining =
            status !== 'unknown' && age != null && program
              ? remainingToMaxAge(birthISO, program.ageMax, atISO)
              : null;
          const lastEligible =
            status !== 'unknown' && program ? lastEligibleDateEstimate(birthISO, program.ageMax) : null;

          const mainStatus =
            status === 'eligible' ? '가능' : status === 'ineligible' ? '나이 초과/조건 미충족' : '확인 필요';

          return (
            <div
              key={country.id}
              className={`group relative flex flex-col rounded-2xl bg-white p-4 text-sm shadow-sm ring-1 transition ${
                isSelected || isHovered ? 'ring-slate-900' : 'ring-slate-200 hover:ring-slate-300'
              }`}
              onMouseEnter={() => hoverSelect.onHover(country.id)}
              onMouseLeave={() => hoverSelect.onHover(null)}
              draggable
              onDragStart={(e) => {
                e.dataTransfer.setData('text/wh-country-id', country.id);
                e.dataTransfer.effectAllowed = 'copyMove';
              }}
            >
              <div className="flex items-start justify-between gap-3">
                <div>
                  <div className="flex items-center gap-2">
                    <div className="font-semibold text-slate-900">{country.countryNameKo}</div>
                    <span className="text-[11px] text-slate-500">{country.countryCode}</span>
                  </div>
                  <div className="text-[11px] text-slate-500">{country.countryNameEn}</div>
                </div>
                <span
                  className={`inline-flex items-center rounded-full px-2.5 py-1 text-[11px] font-medium ring-1 ring-inset ${tone.chip}`}
                >
                  {mainStatus}
                </span>
              </div>

              <div className="mt-3 grid gap-1.5 text-xs text-slate-700">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-slate-500">남은 기간(대략)</span>
                  {remaining && lastEligible ? (
                    <>
                      <span className="font-semibold">
                        {remaining.years}년 {remaining.months}개월
                      </span>
                      <span className="text-slate-400">·</span>
                      <span className="text-slate-500">마지막 신청일(추정)</span>
                      <span className="font-medium">{formatKoDate(lastEligible)}</span>
                    </>
                  ) : (
                    <span className="text-slate-500">나이/국가 조건 확인이 더 필요해요.</span>
                  )}
                </div>

                {program && (
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-slate-500">최대 체류</span>
                    <span className="font-medium">{program.maxStayMonths}개월</span>
                    <span className="text-slate-400">·</span>
                    <span className="text-slate-500">연령 기준</span>
                    <span className="font-medium">
                      {program.ageMin}~{program.ageMax}세
                    </span>
                  </div>
                )}

                {program && (
                  <div className="flex flex-wrap items-center gap-2">
                    <Badge>{labelApplyType(program.applyType)}</Badge>
                    <Badge>학업: {labelStudyLimit(program.studyLimit)}</Badge>
                    <span className="text-[11px] text-slate-500">
                      업데이트: {formatKoDate(program.updatedAt)}
                    </span>
                  </div>
                )}
              </div>

              <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-xs">
                <div className="text-[11px] text-slate-500">
                  카드를 드래그해서 아래 루트 레일에 떨어뜨리거나, + 루트추가 버튼을 눌러보세요.
                </div>
                <div className="flex gap-1.5">
                  <button
                    type="button"
                    className="rounded-full border border-slate-200 px-2.5 py-1 text-[11px] text-slate-700 hover:bg-slate-50"
                    onClick={() => onOpenDetail(country.id)}
                  >
                    상세 보기
                  </button>
                  <button
                    type="button"
                    className="rounded-full bg-slate-900 px-2.5 py-1 text-[11px] font-medium text-white hover:bg-slate-800"
                    onClick={() => onAddToRoute(country.id)}
                  >
                    + 루트추가
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function WorldMap({
  items,
  hoverSelect,
}: {
  items: ComputedCountry[];
  hoverSelect: HoverSelectHandlers;
}) {
  const width = 1000;
  const height = 520;

  return (
    <div className="rounded-2xl bg-gradient-to-b from-slate-900 via-slate-900 to-slate-950 p-4 text-white shadow-sm">
      <div className="flex items-center justify-between gap-3">
        <div className="text-sm font-semibold">월드 맵</div>
        <div className="flex items-center gap-2 text-[11px] text-slate-300">
          <LegendDot colorClass="bg-emerald-400" label="가능" />
          <LegendDot colorClass="bg-rose-400" label="불가" />
          <LegendDot colorClass="bg-amber-300" label="확인 필요" />
        </div>
      </div>
      <div className="mt-3 overflow-hidden rounded-xl border border-slate-800 bg-slate-950/40">
        <svg
          viewBox={`0 0 ${width} ${height}`}
          className="h-[360px] w-full sm:h-[420px]"
          role="img"
          aria-label="워홀 국가 월드맵"
        >
          <defs>
            <radialGradient id="ocean" cx="50%" cy="35%" r="70%">
              <stop offset="0%" stopColor="#0f172a" />
              <stop offset="60%" stopColor="#020617" />
              <stop offset="100%" stopColor="#020617" />
            </radialGradient>
            <linearGradient id="land" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#4ade80" stopOpacity="0.2" />
              <stop offset="40%" stopColor="#22c55e" stopOpacity="0.15" />
              <stop offset="100%" stopColor="#22c55e" stopOpacity="0.1" />
            </linearGradient>
          </defs>

          <rect x="0" y="0" width={width} height={height} fill="url(#ocean)" />

          {/* world map blobs (abstract illustration) */}
          <g fill="url(#land)" stroke="rgba(15,23,42,0.2)" strokeWidth="1.5">
            <path d="M120 180C80 140 60 80 120 60C210 20 320 30 410 70C470 100 520 160 520 210C520 260 470 290 420 300C320 320 230 290 180 250C150 230 140 210 120 180Z" />
            <path d="M580 140C620 110 690 90 760 100C810 110 860 140 890 180C910 210 910 240 900 260C880 300 830 320 770 320C700 320 640 300 610 270C580 240 560 190 580 140Z" />
            <path d="M260 360C310 340 360 340 420 350C470 360 520 380 540 410C560 440 540 470 500 490C450 510 390 520 330 510C280 500 240 480 230 450C220 430 230 380 260 360Z" />
            <path d="M640 360C680 340 740 340 800 350C840 360 880 380 900 410C920 440 910 470 880 490C850 510 810 520 760 520C710 520 670 510 640 490C610 470 600 430 610 400C620 380 620 370 640 360Z" />
          </g>

          {/* subtle longitude/latitude lines */}
          <g stroke="rgba(148,163,184,0.15)" strokeWidth="0.8">
            {Array.from({ length: 7 }).map((_, i) => {
              const x = ((i + 1) / 8) * width;
              return <line key={`v-${x}`} x1={x} y1={0} x2={x} y2={height} />;
            })}
            {Array.from({ length: 4 }).map((_, i) => {
              const y = ((i + 1) / 5) * height;
              return <line key={`h-${y}`} x1={0} y1={y} x2={width} y2={y} />;
            })}
          </g>

          {/* markers */}
          {items.map(({ country, status }) => {
            const x = Math.max(30, Math.min(width - 30, country.pin.x * width));
            const y = Math.max(30, Math.min(height - 30, country.pin.y * height));
            const tone = statusTone(status);
            const isSelected = hoverSelect.selectedId === country.id;
            const isHovered = hoverSelect.hoveredId === country.id;

            const r = isSelected ? 11 : isHovered ? 10 : 8;
            const stroke =
              isSelected || isHovered ? 'rgba(248,250,252,1)' : 'rgba(148,163,184,0.8)';
            const strokeW = isSelected ? 3 : isHovered ? 2.5 : 2;

            return (
              <g
                key={country.id}
                onMouseEnter={() => hoverSelect.onHover(country.id)}
                onMouseLeave={() => hoverSelect.onHover(null)}
                onClick={() => hoverSelect.onSelect(country.id)}
                style={{ cursor: 'pointer' }}
              >
                <circle
                  cx={x}
                  cy={y}
                  r={r + 7}
                  fill="rgba(15,23,42,0.55)"
                  stroke="rgba(15,23,42,0.7)"
                  strokeWidth="2"
                />
                <circle cx={x} cy={y} r={r} className={tone.dot} stroke={stroke} strokeWidth={strokeW} />

                {(isSelected || isHovered) && (
                  <g transform={`translate(${x + 14}, ${y - 26})`}>
                    <rect
                      x={0}
                      y={0}
                      width={220}
                      height={52}
                      rx={12}
                      fill="rgba(15,23,42,0.96)"
                      stroke="rgba(148,163,184,0.8)"
                    />
                    <text
                      x={14}
                      y={18}
                      fontSize="13"
                      fill="white"
                      fontWeight={600}
                      dominantBaseline="hanging"
                    >
                      {country.countryNameKo}
                    </text>
                    <text x={14} y={34} fontSize="11" fill="rgba(148,163,184,0.9)">
                      {country.countryNameEn}
                    </text>
                  </g>
                )}
              </g>
            );
          })}
        </svg>
      </div>
    </div>
  );
}

function LegendDot({ colorClass, label }: { colorClass: string; label: string }) {
  return (
    <span className="inline-flex items-center gap-1">
      <span className={`inline-block h-1.5 w-1.5 rounded-full ${colorClass}`} />
      <span>{label}</span>
    </span>
  );
}

