import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';

/**
 * Procedural paper grain. No image assets needed.
 * strength: 0.04 = light (b-roll), 0.10 = normal (paper bg), 0.18 = rough (quote / painting)
 * The seed changes every 2 frames so the grain "breathes" like film instead of sitting still.
 */
export const PaperGrain: React.FC<{strength?: number; dark?: boolean; animated?: boolean}> = ({
  strength = 0.1,
  dark = false,
  animated = true,
}) => {
  const frame = useCurrentFrame();
  const seed = animated ? Math.floor(frame / 2) % 50 : 1;
  const id = `grain-${seed}-${dark ? 'd' : 'l'}`;
  return (
    <AbsoluteFill style={{pointerEvents: 'none', mixBlendMode: dark ? 'screen' : 'multiply', opacity: strength * 4}}>
      <svg width="100%" height="100%">
        <filter id={id}>
          <feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="3" seed={seed} stitchTiles="stitch" />
          <feColorMatrix type="saturate" values="0" />
          <feComponentTransfer>
            <feFuncA type="linear" slope="0.55" />
          </feComponentTransfer>
        </filter>
        <rect width="100%" height="100%" filter={`url(#${id})`} />
      </svg>
      {/* large soft fibres = the "paper" part, not just noise */}
      <svg width="100%" height="100%" style={{position: 'absolute', inset: 0, opacity: 0.5}}>
        <filter id={`${id}-fibre`}>
          <feTurbulence type="fractalNoise" baseFrequency="0.012 0.04" numOctaves="2" seed={7} />
          <feColorMatrix type="saturate" values="0" />
        </filter>
        <rect width="100%" height="100%" filter={`url(#${id}-fibre)`} />
      </svg>
    </AbsoluteFill>
  );
};

/** Darkened edges. Used on every b-roll, painting and A-roll shot. */
export const Vignette: React.FC<{amount?: number; color?: string}> = ({amount = 0.55, color = '0,0,0'}) => (
  <AbsoluteFill
    style={{
      pointerEvents: 'none',
      background: `radial-gradient(ellipse 75% 62% at 50% 50%, rgba(${color},0) 45%, rgba(${color},${amount}) 100%)`,
    }}
  />
);

/** Flat paper background (white, black or blue) with grain + subtle light falloff. */
export const PaperBackground: React.FC<{tone: 'white' | 'black' | 'blue'; rough?: boolean}> = ({tone, rough}) => {
  const bg =
    tone === 'white'
      ? 'radial-gradient(ellipse at 50% 40%, #FAFAF8 0%, #EDEBE6 100%)'
      : tone === 'black'
        ? 'radial-gradient(ellipse at 50% 40%, #1A1A1D 0%, #0A0A0B 100%)'
        : 'radial-gradient(ellipse at 50% 45%, #1848FF 0%, #0734EB 45%, #031C93 100%)';
  return (
    <AbsoluteFill style={{background: bg}}>
      <PaperGrain strength={rough ? 0.16 : 0.09} dark={tone !== 'white'} />
    </AbsoluteFill>
  );
};

/**
 * Turns any SVG/HTML child into a rough, painted-looking version (displaced edges).
 * Wrap illustrations and paintings in it.
 */
export const PaintFilterDefs: React.FC<{id: string; scale?: number}> = ({id, scale = 6}) => (
  <svg width="0" height="0" style={{position: 'absolute'}}>
    <filter id={id}>
      <feTurbulence type="fractalNoise" baseFrequency="0.045" numOctaves="3" seed="3" result="n" />
      <feDisplacementMap in="SourceGraphic" in2="n" scale={scale} xChannelSelector="R" yChannelSelector="G" />
    </filter>
  </svg>
);
