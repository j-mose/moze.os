import { ImageResponse } from 'next/og';

export const runtime = 'edge';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';
export const alt = 'moze.dev — DevOps engineer at Massed Compute';

export default async function OG() {
  return new ImageResponse(
    (
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          width: '100%',
          height: '100%',
          background: '#0a0a0a',
          color: '#fafafa',
          padding: 80,
          fontFamily: 'monospace',
        }}
      >
        <div style={{ color: '#76b900', fontSize: 24, letterSpacing: 4 }}>$ moze --identity</div>
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <div style={{ fontSize: 76, lineHeight: 1.05, fontFamily: 'sans-serif' }}>
            DevOps engineer at Massed Compute.
          </div>
          <div style={{ fontSize: 28, color: '#a8a8a8', marginTop: 16 }}>
            Building self-healing automation for GPU cloud infrastructure.
          </div>
        </div>
        <div style={{ color: '#76b900', fontSize: 22 }}>moze.dev</div>
      </div>
    ),
    size,
  );
}
