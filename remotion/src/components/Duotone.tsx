import React from 'react';
import {AbsoluteFill, Img, staticFile} from 'remotion';
import {theme} from '../theme';
import {PaperGrain} from './Texture';

export const src = (s: string) => (s.startsWith('http') || s.startsWith('data:') ? s : staticFile(s));

/**
 * The "blue illustration" look: any photo or cut-out → cobalt-blue ink on paper.
 * Pure CSS blend modes (works on local AND remote images):
 *   blue layer  +  grayscale photo (screen)  → darks become blue, lights become white
 *   whole group (multiply) onto the paper   → the white disappears into the page
 * Then grain on top and a bottom fade so it "bleeds" into the page.
 *
 * Best input: a subject on a plain light background, or a PNG cut-out.
 */
export const DuotoneImage: React.FC<{
  file: string;
  style?: React.CSSProperties;
  fadeBottom?: boolean;
  ink?: string;
  id?: string;
  fit?: 'contain' | 'cover';
}> = ({file, style, fadeBottom = true, ink = theme.color.accent, fit = 'cover'}) => {
  // soft 'bleeding' edges on all sides, heaviest at the bottom
  const mask = fadeBottom
    ? 'radial-gradient(ellipse 72% 70% at 50% 40%, black 50%, transparent 100%)'
    : 'radial-gradient(ellipse 85% 85% at 50% 50%, black 70%, transparent 100%)';
  return (
    <div style={{position: 'absolute', mixBlendMode: 'multiply', ...style, maskImage: mask, WebkitMaskImage: mask}}>
      <AbsoluteFill style={{isolation: 'isolate', background: ink}}>
        <Img
          src={src(file)}
          style={{
            width: '100%',
            height: '100%',
            objectFit: fit,
            filter: 'grayscale(1) contrast(1.35) brightness(1.08)',
            mixBlendMode: 'screen',
          }}
        />
      </AbsoluteFill>
      <PaperGrain strength={0.12} />
    </div>
  );
};
