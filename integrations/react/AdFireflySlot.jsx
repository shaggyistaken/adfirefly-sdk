import { useEffect } from 'react';

const TAG_SRC = 'https://adfirefly.com/tag.js';

/**
 * Zero-CLS multi-size AdFirefly ad slot for React & Next.js (App Router or Pages).
 * Publishers keep a flat 80% of cleared ad spend (non-exclusive, zero tracking cookies).
 *
 * Usage:
 *   <AdFireflySlot publisherId="pub-xxxxxxxx" slot="in-article" size="728x90,300x250" floor={0.5} />
 */
export function AdFireflySlot({
  publisherId,
  slot = 'in-article',
  size = '300x250,728x90',
  format,
  floor = 0.5,
  refresh,
  className = 'adfirefly-slot',
}) {
  useEffect(() => {
    if (typeof document === 'undefined') return;
    if (document.querySelector(`script[src="${TAG_SRC}"]`)) return;
    const s = document.createElement('script');
    s.async = true;
    s.src = TAG_SRC;
    document.head.appendChild(s);
  }, []);

  const primary = String(size).split(',')[0].trim();
  const [w, h] = primary.split('x').map(Number);

  return (
    <ins
      className={className}
      data-publisher={publisherId}
      data-slot={slot}
      data-size={size}
      data-format={format || undefined}
      data-floor={Number(floor || 0).toFixed(2)}
      data-refresh={refresh && Number(refresh) >= 30 ? String(refresh) : undefined}
      style={
        w > 0 && h > 0
          ? { display: 'block', minHeight: `${h}px`, width: '100%', maxWidth: `${w}px`, marginInline: 'auto' }
          : { display: 'block' }
      }
    />
  );
}

export default AdFireflySlot;
