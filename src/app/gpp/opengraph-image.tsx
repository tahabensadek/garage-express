import { ImageResponse } from 'next/og'

export const runtime = 'edge'
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'
export const alt =
  'GPP · Grands Projets de Planchers · Planchers industriels au Québec'

export default function OgImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          background: '#F5F5F1',
          padding: '72px 80px',
          fontFamily: 'sans-serif',
          position: 'relative',
        }}
      >
        <div
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            width: 18,
            height: 630,
            background: '#2447C5',
            display: 'flex',
          }}
        />
        <div style={{ display: 'flex', alignItems: 'center', gap: 24 }}>
          <svg width="72" height="72" viewBox="0 0 44 44" fill="none">
            <path d="M22 2 L40 11 L22 20 L4 11 Z" fill="#2447C5" />
            <path d="M22 15 L40 24 L22 33 L4 24 Z" fill="#16191E" />
            <path
              d="M22 28 L40 37 L22 46 L4 37 Z"
              fill="#16191E"
              opacity="0.45"
            />
          </svg>
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              color: '#16191E',
            }}
          >
            <span style={{ fontSize: 40, fontWeight: 800, letterSpacing: -1 }}>
              GPP
            </span>
            <span style={{ fontSize: 16, letterSpacing: 4, color: '#3E434C' }}>
              GRANDS PROJETS DE PLANCHERS
            </span>
          </div>
        </div>
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            gap: 28,
            color: '#16191E',
          }}
        >
          <div
            style={{
              fontSize: 76,
              fontWeight: 800,
              letterSpacing: -3,
              lineHeight: 1.02,
              display: 'flex',
              flexDirection: 'column',
            }}
          >
            <span>Des planchers industriels</span>
            <span>à l&apos;échelle de vos chantiers.</span>
          </div>
          <div
            style={{
              fontSize: 22,
              letterSpacing: 3,
              color: '#3E434C',
              display: 'flex',
            }}
          >
            ÉPOXY 100 % SOLIDES · POLYASPARTIQUE · POLYURÉTHANE-CIMENT ·
            QUÉBEC
          </div>
        </div>
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            borderTop: '2px solid #16191E',
            paddingTop: 24,
            fontSize: 20,
            color: '#16191E',
          }}
        >
          <span>5 000 à 100 000+ pi² par projet</span>
          <span style={{ color: '#2447C5', fontWeight: 700 }}>
            Soumission chiffrée en 48 h
          </span>
        </div>
      </div>
    ),
    size
  )
}
