'use client'
import React, { useId } from 'react'

const W = 1280
const H = 720

export function WorldBackdrop({
  panX = 0,
  panY = 0,
  opacity = 0.95,
  className = '',
}: {
  panX?: number
  panY?: number
  opacity?: number
  className?: string
}) {
  const pid = useId()

  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      preserveAspectRatio="xMidYMid slice"
      className={className}
    >
      <defs>
        <pattern
          id={`mapPattern-${pid}`}
          patternUnits="userSpaceOnUse"
          width={W}
          height={H}
          patternTransform={`translate(${panX}, ${panY})`}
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

      <rect x="0" y="0" width={W} height={H} fill={`url(#mapPattern-${pid})`} opacity={opacity} />
    </svg>
  )
}
