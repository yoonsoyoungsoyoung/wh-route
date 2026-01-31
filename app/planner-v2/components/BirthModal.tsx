'use client'

interface BirthModalProps {
  birthDate: { year: string; month: string; day: string }
  setBirthDate: (date: { year: string; month: string; day: string }) => void
  onSubmit: () => void
}

export default function BirthModal({ birthDate, setBirthDate, onSubmit }: BirthModalProps) {
  const currentYear = new Date().getFullYear()
  
  const updateYear = (value: string) => {
    setBirthDate({ ...birthDate, year: value })
  }

  const updateMonth = (value: string) => {
    setBirthDate({ ...birthDate, month: value })
  }

  const updateDay = (value: string) => {
    setBirthDate({ ...birthDate, day: value })
  }

  const isValid = birthDate.year && birthDate.month && birthDate.day

  return (
    <div className="flex items-center justify-center min-h-screen px-4">
      <div className="w-full max-w-md">
        {/* 헤더 */}
        <div className="text-center mb-12">
          <p className="label mb-4">WH_Route</p>
          <h1 className="text-4xl font-bold mb-4">나의 워킹홀리데이 여정</h1>
          <p className="muted">현재 나이로 갈 수 있는 나라를 찾아보세요</p>
        </div>

        {/* 생년월일 입력 */}
        <div className="mb-8">
          <p className="label text-center mb-6">생년월일</p>
          <div className="flex gap-3 justify-center">
            {/* 연도 */}
            <div className="flex-1 max-w-[120px]">
              <input
                type="number"
                placeholder="연도"
                value={birthDate.year}
                onChange={(e) => updateYear(e.target.value)}
                min="1950"
                max={currentYear}
                className="w-full glass text-center py-4 px-4 focus:outline-none focus:ring-2 focus:ring-[var(--accent)] transition-all"
                style={{ borderRadius: '16px' }}
              />
            </div>

            {/* 월 */}
            <div className="flex-1 max-w-[100px]">
              <input
                type="number"
                placeholder="월"
                value={birthDate.month}
                onChange={(e) => updateMonth(e.target.value)}
                min="1"
                max="12"
                className="w-full glass text-center py-4 px-4 focus:outline-none focus:ring-2 focus:ring-[var(--accent)] transition-all"
                style={{ borderRadius: '16px' }}
              />
            </div>

            {/* 일 */}
            <div className="flex-1 max-w-[100px]">
              <input
                type="number"
                placeholder="일"
                value={birthDate.day}
                onChange={(e) => updateDay(e.target.value)}
                min="1"
                max="31"
                className="w-full glass text-center py-4 px-4 focus:outline-none focus:ring-2 focus:ring-[var(--accent)] transition-all"
                style={{ borderRadius: '16px' }}
              />
            </div>
          </div>
        </div>

        {/* 제출 버튼 */}
        <button
          onClick={onSubmit}
          disabled={!isValid}
          className={`pill w-full py-4 font-semibold transition-all ${
            isValid
              ? 'bg-white text-[var(--bg-0)] hover:scale-[1.02] shadow-lg'
              : 'glass opacity-40 cursor-not-allowed'
          }`}
        >
          나라 찾기
        </button>

        {/* 하단 텍스트 */}
        <p className="text-center text-xs muted mt-8">
          여러분의 여행 생활을 응원합니다 - 소영
        </p>
      </div>
    </div>
  )
}