import { ImageResponse } from 'next/og';

export const dynamic = 'force-static';
export const alt = 'NoqTech — software development company in Ghana';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

/** Social sharing card, generated at build time in brand colours. */
export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: '72px 80px',
          background: '#151722',
          color: '#ffffff',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 20 }}>
          <div
            style={{
              width: 72,
              height: 72,
              borderRadius: 18,
              background: 'linear-gradient(180deg, #5146e5, #2a2580)',
              display: 'flex',
              alignItems: 'flex-end',
              justifyContent: 'center',
            }}
          >
            <div style={{ width: 26, height: 42, borderRadius: '13px 13px 0 0', background: '#fff6dc', marginBottom: 12 }} />
          </div>
          <div style={{ fontSize: 40, fontWeight: 700, letterSpacing: -1 }}>NoqTech</div>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <div style={{ fontSize: 96, fontWeight: 800, letterSpacing: -4, lineHeight: 1 }}>Your work, organised.</div>
          <div style={{ marginTop: 28, fontSize: 32, color: 'rgba(255,255,255,0.72)' }}>
            Websites, apps and management systems — built in Ghana.
          </div>
        </div>
        <div style={{ display: 'flex', height: 10, width: 160, background: '#2a2580', borderRadius: 999 }} />
      </div>
    ),
    size,
  );
}
