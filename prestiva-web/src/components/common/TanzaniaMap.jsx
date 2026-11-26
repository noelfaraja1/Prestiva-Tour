import { motion } from 'framer-motion';
import { cx } from '../../utils/format.js';

/**
 * Stylised, interactive map of Tanzania (simplified outline, not for navigation).
 * Destinations are placed by longitude/latitude.
 */
const K = 40;
const px = ([lon, lat]) => [(lon - 29) * K, (-lat - 0.6) * K];

const OUTLINE = [
  [30.8, -1.0], [33.9, -1.0], [35.6, -2.0], [37.6, -3.0], [37.7, -3.6], [39.2, -4.7], [38.8, -6.0], [39.5, -6.9],
  [39.3, -8.0], [39.7, -9.9], [40.4, -10.5], [39.4, -11.0], [37.5, -11.6], [35.6, -11.5], [34.6, -11.1], [34.3, -10.0],
  [33.9, -9.5], [33.0, -9.4], [32.4, -9.0], [31.0, -8.6], [30.6, -8.0], [30.4, -7.0], [29.6, -5.6], [29.4, -4.5],
  [30.0, -4.0], [30.8, -3.3], [30.5, -2.4], [30.8, -1.0],
];
const PATH = `M${OUTLINE.map((p) => px(p).map((n) => n.toFixed(1)).join(',')).join('L')}Z`;

export default function TanzaniaMap({ points, active, onSelect, className }) {
  const [lvX, lvY] = px([32.9, -1.75]);
  const [zX, zY] = px([39.35, -6.1]);
  const [pX, pY] = px([39.75, -5.2]);
  return (
    <svg viewBox="0 0 480 460" className={cx('w-full', className)} role="group" aria-label="Map of Tanzania destinations">
      <defs>
        <linearGradient id="tz-land" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#123D70" />
          <stop offset="1" stopColor="#0A2342" />
        </linearGradient>
        <pattern id="tz-dots" width="10" height="10" patternUnits="userSpaceOnUse"><circle cx="1.5" cy="1.5" r="1" fill="#ffffff" opacity=".07" /></pattern>
      </defs>
      <motion.path d={PATH} fill="url(#tz-land)" stroke="#D4AF37" strokeOpacity=".55" strokeWidth="1.5"
        initial={{ pathLength: 0, opacity: 0 }} whileInView={{ pathLength: 1, opacity: 1 }} viewport={{ once: true }} transition={{ duration: 1.8, ease: 'easeInOut' }} />
      <path d={PATH} fill="url(#tz-dots)" />
      <ellipse cx={lvX} cy={lvY} rx="52" ry="30" fill="#1D5AA3" opacity=".55" />
      <text x={lvX} y={lvY + 4} textAnchor="middle" fontSize="9" fill="#cfe0f5" fontFamily="Inter">Lake Victoria</text>
      <ellipse cx={zX} cy={zY} rx="7" ry="13" fill="#123D70" stroke="#D4AF37" strokeOpacity=".6" />
      <ellipse cx={pX} cy={pY} rx="5" ry="10" fill="#123D70" stroke="#D4AF37" strokeOpacity=".4" />
      <text x="452" y="360" textAnchor="end" fontSize="10" fill="#9fb3cc" fontFamily="Inter" letterSpacing="2">INDIAN OCEAN</text>

      {points.map((p, i) => {
        const [x, y] = px(p.coords);
        const on = active === p.slug;
        return (
          <g key={p.slug} transform={`translate(${x} ${y})`} className="cursor-pointer" onClick={() => onSelect(p.slug)} onMouseEnter={() => onSelect(p.slug)}
            onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && onSelect(p.slug)} tabIndex={0} role="button" aria-pressed={on} aria-label={p.name}>
            <motion.circle r="14" fill="#D4AF37" initial={{ opacity: 0.35, scale: 0.6 }} animate={{ opacity: [0.35, 0, 0.35], scale: [0.6, 1.6, 0.6] }} transition={{ duration: 2.6, repeat: Infinity, delay: i * 0.3 }} />
            <motion.circle r={on ? 8 : 6} fill={on ? '#D4AF37' : '#ffffff'} stroke="#0A2342" strokeWidth="2.5" initial={{ scale: 0 }} whileInView={{ scale: 1 }} viewport={{ once: true }} transition={{ delay: 1 + i * 0.08, type: 'spring' }} />
            {on && (() => {
              const w = p.name.length * 6.2 + 18;
              const left = x + w + 14 > 480;
              return (
                <g>
                  <rect x={left ? -w - 12 : 12} y="-14" rx="8" height="26" width={w} fill="#ffffff" />
                  <text x={left ? -w - 3 : 21} y="3.5" fontSize="11" fontWeight="600" fill="#0A2342" fontFamily="Poppins">{p.name}</text>
                </g>
              );
            })()}
          </g>
        );
      })}
    </svg>
  );
}
