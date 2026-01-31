'use client';

import React from 'react';
import Image from 'next/image';
import { TransformWrapper, TransformComponent } from 'react-zoom-pan-pinch';
import { Country, EligibilityStatus } from './types';

type Marker = {
  country: Country;
  status: EligibilityStatus;
};

type MapZoomProps = {
  markers: Marker[];
  onAddToRoute: (id: string) => void;
};

export function MapZoom({ markers, onAddToRoute }: MapZoomProps) {
  const width = 1200;
  const height = 700;

  return (
    <div className="relative h-[420px] w-full overflow-hidden rounded-[2.5rem] border border-slate-800/80 bg-slate-950/90 shadow-xl">
      <TransformWrapper
        initialScale={0.7}
        minScale={0.5}
        maxScale={2.5}
        wheel={{ step: 0.1 }}
        doubleClick={{ disabled: true }}
        limitToBounds={false}
      >
        <TransformComponent
          wrapperClass="!w-full !h-full"
          contentClass="relative !w-full !h-full"
        >
          <div className="relative h-full w-full">
            <Image
              src="/maps/world-dark-flat.svg"
              alt="세계 지도"
              fill
              priority
              sizes="100vw"
              className="object-cover"
            />

            <svg
              viewBox={`0 0 ${width} ${height}`}
              className="pointer-events-none absolute inset-0 h-full w-full"
            >
              {markers.map(({ country }) => {
                const x = Math.max(40, Math.min(width - 40, country.pin.x * width));
                const y = Math.max(40, Math.min(height - 40, country.pin.y * height));
                return (
                  <g key={country.id} transform={`translate(${x}, ${y})`}>
                    <rect
                      x={-26}
                      y={-18}
                      width={64}
                      height={24}
                      rx={999}
                      fill="#facc15"
                      className="drop-shadow-[0_0_8px_rgba(250,204,21,0.45)]"
                    />
                    <text
                      x={6}
                      y={-2}
                      fontSize="11"
                      fontWeight={700}
                      textAnchor="middle"
                      fill="#020617"
                    >
                      {country.countryCode}
                    </text>
                  </g>
                );
              })}
            </svg>

            {/* click overlay to add to route via airport code style pins */}
            <div className="pointer-events-auto absolute inset-0">
              <svg
                viewBox={`0 0 ${width} ${height}`}
                className="h-full w-full"
              >
                {markers.map(({ country }) => {
                  const x = Math.max(40, Math.min(width - 40, country.pin.x * width));
                  const y = Math.max(40, Math.min(height - 40, country.pin.y * height));
                  return (
                    <g
                      key={country.id}
                      transform={`translate(${x}, ${y})`}
                      onClick={() => onAddToRoute(country.id)}
                      style={{ cursor: 'pointer' }}
                    >
                      <circle
                        cx={0}
                        cy={12}
                        r={4}
                        fill="#facc15"
                        stroke="#0f172a"
                        strokeWidth={1.5}
                      />
                    </g>
                  );
                })}
              </svg>
            </div>
          </div>
        </TransformComponent>
      </TransformWrapper>
    </div>
  );
}

