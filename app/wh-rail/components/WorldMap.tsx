'use client'
import React, { useEffect, useMemo, useRef, useState } from 'react'
import { COUNTRIES } from '../constants' // 경로 확인 필요
import { CountryData, EligibilityStatus } from '../types' // 경로 확인 필요
import { checkEligibility } from '../utils' // 경로 확인 필요
import { motion } from 'framer-motion'

interface WorldMapProps {
  userBirthDate: string
  onSelect: (country: CountryData) => void
  selectedId?: string
  zoom: number
}


// SVG coordinate system
const W = 1280
const H = 720
const CENTER = { x: W / 2, y: H / 2 }

// Zoom constraints
const MIN_ZOOM = 1
const MAX_ZOOM = 2.0 // 줌 레벨을 조금 더 여유 있게 조정

const KOREA_COORDS: [number, number] = [127.0, 37.5]

const clamp = (n: number, min: number, max: number) => Math.max(min, Math.min(max, n))
const mod = (n: number, m: number) => ((n % m) + m) % m

export default function WorldMap({ userBirthDate, onSelect, selectedId, zoom }: WorldMapProps) {
  const [hoveredId, setHoveredId] = useState<string | null>(null)
  
  // pan state
  const [pan, setPan] = useState({ x: 0, y: 0 })

  const dragging = useRef(false)
  const dragStart = useRef<{ px: number; py: number; panX: number; panY: number } | null>(null)
  const containerRef = useRef<HTMLDivElement>(null)

  const constrainedZoom = clamp(zoom, MIN_ZOOM, MAX_ZOOM)

  // 1. 투영법 수정 (Miller Cylindrical Projection 적용)
  // 일반적인 평면 세계지도 SVG는 이 도법을 가장 많이 사용합니다.
  const project = (coords: [number, number]) => {
    const [lon, lat] = coords;
    
    // SVG 맵의 오차를 보정하기 위한 오프셋 (지도가 조금 쏠려있다면 이 값을 조절하세요)
    const X_OFFSET = -40; 
    const Y_OFFSET = 130; 
    
    // Longitude (X) - 선형
    const x = (lon + 180) * (W / 360) + X_OFFSET;

    // Latitude (Y) - Miller Projection Formula
    // 라디안 변환
    const latRad = (lat * Math.PI) / 180;
    // 밀러 도법 공식: 5/4 * ln(tan(pi/4 + 2/5 * lat))
    const miller = 1.25 * Math.log(Math.tan(Math.PI / 4 + 0.4 * latRad));
    // Y축 매핑 (SVG는 Y가 아래로 증가하므로 방향 반전 필요할 수 있음, 여기서는 90도 기준 선형 대신 밀러값 사용)
    // 일반적인 정규화: 위도 -90~90을 맵 높이에 매핑. 
    // 밀러 도법의 유효 범위는 대략 -2.3 ~ 2.3 정도입니다.
    const y = (H / 2) - (miller * (H / 4.6)) + Y_OFFSET; // 4.6은 스케일 팩터 (조정 가능)

    // 만약 위 공식이 너무 복잡하거나 맵과 안 맞으면 기존 선형 방식에서 Y_OFFSET만 아래처럼 크게 조정해보세요.
    // const y = (90 - lat) * (H / 180) + 70; 

    return { x, y }
  }

  const koreaPos = project(KOREA_COORDS)

  // 초기 로드 시 한국 중심으로 이동 (Y축은 0으로 리셋하여 지도 짤림 방지)
  useEffect(() => {
    setPan({
      x: CENTER.x - koreaPos.x,
      y: 0, // 초기 Y는 0으로 고정
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const statusColors = {
    [EligibilityStatus.PASS]: '#10b981',
    [EligibilityStatus.FAIL]: '#f43f5e',
    [EligibilityStatus.CHECK]: '#f59e0b',
  } as const

  const sortedCountries = useMemo(() => {
    return [...COUNTRIES].sort((a, b) => {
      if (a.id === hoveredId || a.id === selectedId) return 1
      if (b.id === hoveredId || b.id === selectedId) return -1
      return 0
    })
  }, [hoveredId, selectedId])

  const onPointerDown = (e: React.PointerEvent) => {
    const target = e.target as HTMLElement
    if (target?.closest?.('[data-marker="1"]')) return;
    (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId)
    dragging.current = true
    dragStart.current = {
      px: e.clientX,
      py: e.clientY,
      panX: pan.x,
      panY: pan.y,
    }
  }

  const onPointerMove = (e: React.PointerEvent) => {
    if (!dragging.current || !dragStart.current || !containerRef.current) return
    const rect = containerRef.current.getBoundingClientRect()

    const dxPx = e.clientX - dragStart.current.px
    const dyPx = e.clientY - dragStart.current.py

    const unitsPerPxX = W / rect.width
    const unitsPerPxY = H / rect.height

    const dx = (dxPx * unitsPerPxX) / constrainedZoom
    const dy = (dyPx * unitsPerPxY) / constrainedZoom

    // 2. Y축 드래그 제한 로직 개선 (Dynamic Bounds)
    // 줌 레벨에 따라 위아래로 움직일 수 있는 '여유 공간'을 계산합니다.
    // 줌이 1배율이면 여유공간은 0이 되어 Y축 드래그가 잠깁니다.
    // SVG 높이 H 기준, 줌이 커지면 보이는 영역은 H / zoom.
    // 따라서 가려지는 영역(움직일 수 있는 최대치)은 H - (H / zoom) 비례.
    // 패턴 이동 기준이므로 단순하게 계산:
    // 지도가 커진 만큼의 절반까지만 위아래로 이동 가능하게 설정
    
    // (현재 구현 방식인 패턴 이동에 맞춘 보정값)
    const maxPanY = (H * (constrainedZoom - 1)) / (2 * constrainedZoom); 
    // 혹은 더 단순하게, 줌 1일때 0, 줌 1.6일때 약 150 정도 허용
    const limitY = constrainedZoom === 1 ? 0 : 200 * (constrainedZoom - 1);

    setPan({
      x: dragStart.current.panX + dx, 
      y: clamp(dragStart.current.panY + dy, -limitY, limitY), // 동적 제한 적용
    })
  }

  const onPointerUp = () => {
    dragging.current = false
    dragStart.current = null
  }

  const zoomTransform = `translate(${CENTER.x},${CENTER.y}) scale(${constrainedZoom}) translate(${-CENTER.x},${-CENTER.y})`

  return (
    <div
      ref={containerRef}
      className="w-full h-full relative overflow-hidden select-none bg-[#1D1D1D]"
      style={{
        touchAction: 'none',
        cursor: dragging.current ? 'grabbing' : 'grab',
      }}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={onPointerUp}
      onPointerCancel={onPointerUp}
      onPointerLeave={onPointerUp}
    >
      <svg 
        viewBox={`0 0 ${W} ${H}`} // ViewBox 명시적 고정
        className="h-full w-full block"
        preserveAspectRatio="xMidYMid slice" // slice를 써서 화면을 꽉 채움
      >
        <defs>
          <pattern
            id="mapPattern"
            patternUnits="userSpaceOnUse"
            width={W}
            height={H}
            patternTransform={`translate(${pan.x}, ${pan.y})`}
          >
            <image
              href="/maps/world-dark-flat.svg"
              x="0"
              y="0"
              width={W}
              height={H}
              preserveAspectRatio="none"
            />
          </pattern>
        </defs>

        <g transform={zoomTransform}>
          <rect x="0" y="0" width={W} height={H} fill="url(#mapPattern)" opacity="0.95" pointerEvents="none" />

          {sortedCountries.map((c) => {
            const { x, y } = project(c.coordinates)
            const status = checkEligibility(userBirthDate, c.ageMin, c.ageMax, undefined, c.id)
            const isSelected = selectedId === c.id
            const isHovered = hoveredId === c.id
            const color = statusColors[status]

            const xWrapped = mod(x + pan.x, W)
            const yClamped = y + pan.y // clamp 제거: 위에서 pan.y를 제한했으므로 여기서는 그대로 렌더링하여 위치 정확도 유지

            // 화면 밖으로 너무 멀리 나간 마커는 렌더링 최적화 (선택사항)
            // if (yClamped < -100 || yClamped > H + 100) return null;

            return (
              <g
                key={c.id}
                data-marker="1"
                className="cursor-pointer"
                onClick={(e) => {
                  e.stopPropagation()
                  onSelect(c)
                }}
                onMouseEnter={() => setHoveredId(c.id)}
                onMouseLeave={() => setHoveredId(null)}
                // 3. 텍스트와 마커를 감싸는 그룹에 위치 지정
                transform={`translate(${xWrapped}, ${yClamped})`}
              >
                {isSelected && (
                   // 라인은 줌 레벨에 따라 두께 보정
                   // 주의: 라인은 좌표계가 달라서 여기 넣기보다 별도로 처리하거나, 
                   // 현재 구조상 복잡하므로 편의상 생략 혹은 기존 로직 유지
                   <></>
                )}

                {/* 핵심 수정: Counter-Scaling 그룹 (scale(1/zoom)) 안에
                    마커(foreignObject)와 텍스트(text)를 모두 넣습니다.
                    이렇게 하면 줌이 변해도 이 그룹 내부의 요소들은 항상 같은 픽셀 크기를 유지합니다.
                */}
                <g transform={`scale(${1 / constrainedZoom})`}>
                  
                  {/* Marker */}
                  <foreignObject x="-24" y="-24" width="48" height="48" className="overflow-visible">
                    <div className="w-full h-full flex items-center justify-center">
                      <motion.div
                        animate={{
                          scale: isHovered || isSelected ? 1.1 : 1.0, // 크기 변화를 줄임
                          borderColor: isHovered || isSelected ? 'rgb(255,255,255)' : 'rgba(255,255,255,0.1)',
                          boxShadow: isHovered || isSelected ? '0 15px 40px rgba(0,0,0,0.6)' : '0 4px 12px rgba(0,0,0,0.4)',
                        }}
                        transition={{ duration: 0.1 }}
                        className="relative w-12 h-12 rounded-2xl bg-[#1d1d1d] border flex items-center justify-center text-3xl"
                      >
                        <span className={isHovered || isSelected ? 'grayscale-0' : 'grayscale-[0.8]'}>{c.emoji}</span>
                        <div
                          className="absolute -top-1 -right-1 w-3 h-3 rounded-full border-2 border-[#1d1d1d]"
                          style={{ backgroundColor: color }}
                        />
                      </motion.div>
                    </div>
                  </foreignObject>

                  {/* Label - 이제 scale(1/zoom)의 영향을 받아 크기가 고정됨 */}
                  {isHovered && (
                    <g transform="translate(0, 36)" pointerEvents="none">
                      {/* <rect x="-40" y="-12" width="80" height="20" rx="4" fill="rgba(0,0,0,0.7)" /> */}
                      <text 
                        textAnchor="middle" 
                        fill="white" 
                        fontSize="12" 
                        fontWeight="bold" 
                        dy="4" // text vertical align correction
                      >
                        {c.countryNameKo}
                      </text>
                    </g>
                  )}
                </g> 
              </g>
            )
          })}
        </g>
      </svg>
    </div>
  )
}