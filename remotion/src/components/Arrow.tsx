import React from 'react';
import {useCurrentFrame} from 'remotion';
import {evolvePath} from '@remotion/paths';
import {prog} from '../easing';

/** Thin hand-drawn curved arrow used for callouts ("careers." ← arrow → blue dot). */
export const Arrow: React.FC<{
  d: string; // SVG path in a 1080x1920 space
  start: number; // frame
  dur?: number;
  color?: string;
  width?: number;
  head?: boolean;
}> = ({d, start, dur = 14, color = '#fff', width = 3, head = true}) => {
  const frame = useCurrentFrame();
  const t = prog(frame, start, dur);
  const {strokeDasharray, strokeDashoffset} = evolvePath(t, d);
  return (
    <svg viewBox="0 0 1080 1920" style={{position: 'absolute', inset: 0, width: '100%', height: '100%', overflow: 'visible'}}>
      <defs>
        <marker id="ah" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path d="M0,0 L10,5 L0,10" fill="none" stroke={color} strokeWidth="1.6" />
        </marker>
      </defs>
      <path
        d={d}
        fill="none"
        stroke={color}
        strokeWidth={width}
        strokeLinecap="round"
        strokeDasharray={strokeDasharray}
        strokeDashoffset={strokeDashoffset}
        markerEnd={head && t > 0.95 ? 'url(#ah)' : undefined}
      />
    </svg>
  );
};

/** Glowing accent dot (the "blue ball" / white marker dot). */
export const Dot: React.FC<{x: number; y: number; color?: string; r?: number; glow?: boolean; scale?: number}> = ({
  x,
  y,
  color = '#2F5BFF',
  r = 13,
  glow = true,
  scale = 1,
}) => (
  <div
    style={{
      position: 'absolute',
      left: x - r,
      top: y - r,
      width: r * 2,
      height: r * 2,
      borderRadius: '50%',
      background: `radial-gradient(circle at 35% 35%, #ffffff 0%, ${color} 45%)`,
      boxShadow: glow ? `0 0 18px 6px ${color}99, 0 0 60px 18px ${color}44` : 'none',
      transform: `scale(${scale})`,
    }}
  />
);
