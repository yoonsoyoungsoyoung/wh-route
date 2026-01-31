'use client';

import React from 'react';
import { formatKoDate } from '@/lib/age';

export function UnderAgePanel({ turning18ISO }: { turning18ISO: string }) {
  return (
    <section className="mx-auto w-full max-w-3xl px-4 pb-10">
      <div className="rounded-2xl bg-white p-5 shadow-sm ring-1 ring-slate-200">
        <h2 className="text-lg font-semibold text-slate-900">아직 워홀 신청 가능 나이가 아니에요</h2>
        <p className="mt-1 text-sm text-slate-600">
          대부분의 워홀 프로그램은 만 18세부터 신청할 수 있어요. 아래 날짜 이후부터 국가 탐색과 계획 세우기가 가능해요.
        </p>

        <div className="mt-4 rounded-xl bg-slate-50 p-4 ring-1 ring-slate-200">
          <div className="text-xs text-slate-500">만 18세가 되는 날</div>
          <div className="mt-1 text-base font-semibold text-slate-900">{formatKoDate(turning18ISO)}</div>
        </div>

        <div className="mt-4 grid gap-3 md:grid-cols-2">
          <div className="rounded-xl border border-slate-200 bg-slate-50 p-3 text-sm">
            <div className="font-medium text-slate-900">지금 준비하면 좋은 것들</div>
            <ul className="mt-2 space-y-1.5 text-xs text-slate-600">
              <li>· 여권 발급/갱신 및 기본 서류 준비</li>
              <li>· 희망 국가의 워홀 조건과 어학 요구사항 확인</li>
              <li>· 저축 계획 세우기(체류비용, 항공권 등)</li>
              <li>· 영어/현지어 공부 계획 세우기</li>
            </ul>
          </div>

          <div className="rounded-xl border border-slate-200 bg-slate-50 p-3 text-sm">
            <div className="font-medium text-slate-900">앞으로 이 플래너로 할 수 있는 것</div>
            <ul className="mt-2 space-y-1.5 text-xs text-slate-600">
              <li>· 가능 국가/마감일 기준으로 최적의 루트 만들기</li>
              <li>· 각 도시의 일자리/시급/날씨 정보 비교(추가 예정)</li>
              <li>· 학생/취업/이민 루트와의 조합 시나리오 설계</li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

export function OverAgePanel() {
  return (
    <section className="mx-auto w-full max-w-4xl px-4 pb-10">
      <div className="rounded-2xl bg-white p-5 shadow-sm ring-1 ring-slate-200">
        <h2 className="text-lg font-semibold text-slate-900">워홀만이 답은 아니에요</h2>
        <p className="mt-1 text-sm text-slate-600">
          대부분의 워킹홀리데이 비자는 만 30~35세 사이에 나이 제한이 걸려 있어요. 대신 아래 루트들이 더 현실적인 선택지가
          될 수 있어요.
        </p>

        <div className="mt-4 grid gap-3 md:grid-cols-2">
          <AlternativeCard
            title="학생 비자"
            description="어학연수·전문학교·대학 과정을 통해 공부와 체류를 동시에 노릴 수 있는 루트예요."
            bullets={[
              '학업 기간 동안 합법적인 파트타임 근로 가능 국가 다수',
              '언어 + 학위/자격증을 함께 가져갈 수 있음',
              '워홀보다 비자 거절 리스크가 낮은 경우도 있음',
            ]}
          />
          <AlternativeCard
            title="취업·스폰서 비자"
            description="현지 회사의 오퍼나 스폰서를 기반으로 체류하는 루트예요."
            bullets={[
              '경력/전문성이 있을수록 유리',
              '일·커리어 중심의 장기 체류 전략',
              '초기 준비는 어렵지만, 정착에 가장 직접적인 루트',
            ]}
          />
          <AlternativeCard
            title="이민·영주권 루트"
            description="점수제/기술이민 등 장기 체류를 전제로 한 공식 이민 루트예요."
            bullets={[
              '연령, 학력, 경력, 언어 점수를 종합적으로 평가',
              '준비 기간이 길지만, 장기 플랜에 적합',
              '워홀보다 복잡하지만 안정성이 높은 편',
            ]}
          />
          <AlternativeCard
            title="단기 취업·인턴·리모트"
            description="워홀 대신 비교적 유연한 단기 체류/일 경험을 노리는 방식이에요."
            bullets={[
              '해외 인턴십/트레이니 프로그램',
              '리모트 근무 + 비자(디지털 노마드 등) 조합',
              '단기 연수·부트캠프 + 현지 경험',
            ]}
          />
        </div>

        <div className="mt-4 rounded-xl bg-slate-50 p-4 text-xs text-slate-600 ring-1 ring-slate-200">
          아래 링크들은 실제 공식 사이트/가이드로 연결될 예정이에요. 지금은 자리만 잡아두었어요.
          <div className="mt-2 flex flex-wrap gap-2">
            <PlaceholderLink>국가별 학생비자 가이드(예정)</PlaceholderLink>
            <PlaceholderLink>기술이민 점수 계산기(예정)</PlaceholderLink>
            <PlaceholderLink>해외 취업 플랫폼 큐레이션(예정)</PlaceholderLink>
          </div>
        </div>
      </div>
    </section>
  );
}

function AlternativeCard({
  title,
  description,
  bullets,
}: {
  title: string;
  description: string;
  bullets: string[];
}) {
  return (
    <div className="flex flex-col rounded-xl border border-slate-200 bg-slate-50 p-3 text-sm">
      <div className="font-semibold text-slate-900">{title}</div>
      <div className="mt-1 text-xs text-slate-600">{description}</div>
      <ul className="mt-2 space-y-1.5 text-xs text-slate-600">
        {bullets.map((b) => (
          <li key={b}>· {b}</li>
        ))}
      </ul>
      <div className="mt-2 text-[11px] text-slate-500">자세한 링크/조건은 추후 실제 자료로 연결될 예정입니다.</div>
    </div>
  );
}

function PlaceholderLink({ children }: { children: React.ReactNode }) {
  return (
    <button
      type="button"
      className="inline-flex items-center rounded-full border border-dashed border-slate-300 px-2.5 py-1 text-[11px] text-slate-600 hover:border-slate-400 hover:bg-slate-100"
    >
      {children}
    </button>
  );
}

