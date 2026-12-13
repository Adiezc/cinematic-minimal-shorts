import React from 'react';
import {useCurrentFrame, useVideoConfig} from 'remotion';
import {theme} from '../theme';
import {prog, lerp} from '../easing';

export type SmallPos = 'above-left' | 'above-right' | 'below-left' | 'below-right' | 'above-center' | 'below-center';

/**
 * The signature text block of the style.
 *
 *  - `big`   = the 1–2 most important words. Bold sans (Inter 800) or bold italic serif (Playfair).
 *  - `small` = the rest of the line (≤ 5 words total), ~30% size, tucked into the gap above/below.
 *
 *          and to have your day          ← small, Inter 500, above-left
 *         wind down                      ← big, Playfair 700 italic
 *
 * Every word fades in, un-blurs and rises a few px. Nothing bounces. Nothing pops.
 */
export type TextBlock = {
  big: string;
  small?: string;
  serif?: boolean; // use the italic serif for the big words
  smallPos?: SmallPos;
  /** seconds (relative to the block's start) when the small / big words appear */
  smallAt?: number;
  bigAt?: number;
  /** draw an accent box behind the big word (use rarely: 1–2× per video) */
  highlight?: boolean;
  color?: string; // big colour
  smallColor?: string;
  size?: number; // override big size
  align?: 'center' | 'left' | 'right';
  /** small words to colour in the accent blue, e.g. ["write", "teach"] */
  accent?: string[];
};

const Word: React.FC<{children: string; start: number; style: React.CSSProperties}> = ({children, start, style}) => {
  const frame = useCurrentFrame();
  const t = prog(frame, start, theme.motion.wordIn);
  return (
    <span
      style={{
        display: 'inline-block',
        opacity: t,
        filter: `blur(${lerp(10, 0, t)}px)`,
        transform: `translateY(${lerp(12, 0, t)}px)`,
        whiteSpace: 'pre',
        ...style,
      }}
    >
      {children}
    </span>
  );
};

const words = (s: string) => s.split(/(\s+)/).filter((w) => w.length > 0);

export const CinematicText: React.FC<TextBlock & {style?: React.CSSProperties; dark?: boolean}> = ({
  big,
  small,
  serif,
  smallPos = 'above-left',
  smallAt = 0,
  bigAt,
  highlight,
  color,
  smallColor,
  size,
  align = 'center',
  accent = [],
  style,
  dark = true,
}) => {
  const {fps} = useVideoConfig();
  const frame = useCurrentFrame();
  const fg = color ?? (dark ? theme.color.white : theme.color.ink);
  const sfg = smallColor ?? fg;
  const bigStart = Math.round(((bigAt ?? (small ? 0.22 : 0)) as number) * fps);
  const smallStart = Math.round(smallAt * fps);
  const bigSize = size ?? (serif ? theme.text.bigSerif : theme.text.big);
  const smallStyle: React.CSSProperties = {
    fontFamily: theme.font.sans,
    fontWeight: 500,
    fontSize: Math.max(theme.text.small, bigSize * 0.3),
    letterSpacing: '-0.01em',
    color: sfg,
    lineHeight: 1.05,
  };
  const pos: Record<SmallPos, React.CSSProperties> = {
    'above-left': {bottom: '96%', left: '3%'},
    'above-right': {bottom: '96%', right: '3%'},
    'above-center': {bottom: '96%', left: 0, right: 0, textAlign: 'center'},
    'below-left': {top: '98%', left: '3%'},
    'below-right': {top: '98%', right: '3%'},
    'below-center': {top: '98%', left: 0, right: 0, textAlign: 'center'},
  };
  const hl = prog(frame, bigStart, 10);
  let i = 0;
  if (!big.trim() && small) {
    // a supporting line on its own (e.g. above a cycling word)
    return (
      <div style={{display: 'flex', justifyContent: 'center', ...style}}>
        <div style={{whiteSpace: 'nowrap'}}>
          {words(small).map((w, k) => (
            <Word key={k} start={smallStart + k * 2} style={{...smallStyle, fontSize: Math.max(theme.text.small, 48)}}>
              {w}
            </Word>
          ))}
        </div>
      </div>
    );
  }
  return (
    <div style={{display: 'flex', justifyContent: align === 'center' ? 'center' : align === 'left' ? 'flex-start' : 'flex-end', ...style}}>
      <div style={{position: 'relative', display: 'inline-block'}}>
        {small ? (
          <div style={{position: 'absolute', whiteSpace: 'nowrap', ...pos[smallPos]}}>
            {words(small).map((w) => (
              <Word
                key={`s${i}`}
                start={smallStart + (w.trim() ? i++ : i) * 3}
                style={accent.includes(w.trim().replace(/[.,!?]/g, '')) ? {...smallStyle, color: theme.color.accent, fontWeight: 600} : smallStyle}
              >
                {w}
              </Word>
            ))}
          </div>
        ) : null}
        {highlight ? (
          <div
            style={{
              position: 'absolute',
              left: '-4%',
              right: '-4%',
              top: '14%',
              bottom: '4%',
              background: theme.color.accent,
              opacity: 0.75,
              transform: `scaleX(${hl})`,
              transformOrigin: 'left center',
            }}
          />
        ) : null}
        <div
          style={{
            position: 'relative',
            fontFamily: serif ? theme.font.serif : theme.font.sans,
            fontStyle: serif ? 'italic' : 'normal',
            fontWeight: serif ? 700 : 800,
            fontSize: bigSize,
            letterSpacing: `${theme.text.tracking}em`,
            lineHeight: 0.92,
            color: fg,
            whiteSpace: 'nowrap',
            textShadow: dark ? '0 4px 30px rgba(0,0,0,0.35)' : 'none',
          }}
        >
          {words(big).map((w, k) => (
            <Word key={`b${k}`} start={bigStart + k * 3} style={{}}>
              {w}
            </Word>
          ))}
        </div>
      </div>
    </div>
  );
};
