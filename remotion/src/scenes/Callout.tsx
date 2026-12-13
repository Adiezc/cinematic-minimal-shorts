import React from 'react';
import {AbsoluteFill, Img, useCurrentFrame, useVideoConfig} from 'remotion';
import {SceneShell, At, Entrance} from '../components/SceneShell';
import {PaperBackground, PaperGrain} from '../components/Texture';
import {CinematicText, TextBlock} from '../components/CinematicText';
import {DuotoneImage, src} from '../components/Duotone';
import {Arrow} from '../components/Arrow';
import {Delayed} from '../components/Delayed';
import {prog, lerp} from '../easing';

/**
 * Principle 9 – object / character callout.
 * One element (a person, a photo, an object) with a rough reveal, a short label and a thin
 * hand-drawn arrow pointing at it. Several images = they reveal one after another, slightly
 * rotated, like prints dropped on a table (e.g. "photos of him" for a personal story).
 */
export type CalloutProps = {
  images: string[];
  duotone?: boolean; // true = blue illustration look, false = textured photo prints
  label?: TextBlock & {at?: number; x?: number; y?: number};
  arrow?: {d: string; at?: number};
  tone?: 'white' | 'black';
  stagger?: number; // seconds between images
  entrance?: Entrance;
};

export const Callout: React.FC<CalloutProps> = ({images, duotone = false, label, arrow, tone = 'white', stagger = 0.5, entrance = 'slide-up'}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const dark = tone === 'black';
  const n = images.length;
  return (
    <SceneShell entrance={entrance}>
      <PaperBackground tone={tone} />
      {images.map((im, i) => {
        const start = Math.round(i * stagger * fps) + 4;
        const t = prog(frame, start, 12);
        const rot = n > 1 ? (i - (n - 1) / 2) * 5 : 0;
        const ox = n > 1 ? (i - (n - 1) / 2) * 150 : 0;
        const oy = n > 1 ? Math.abs(i - (n - 1) / 2) * 40 : 0;
        // rough "torn" reveal: a circular clip that grows from the centre
        const clip = `circle(${lerp(0, 75, t)}% at 50% 55%)`;
        const w = n > 1 ? 560 : 760;
        const h = n > 1 ? 700 : 940;
        return (
          <div
            key={i}
            style={{
              position: 'absolute',
              left: 540 - w / 2 + ox,
              top: 1060 - h / 2 + oy,
              width: w,
              height: h,
              transform: `rotate(${rot}deg) scale(${lerp(1.08, 1, t)})`,
              clipPath: clip,
              filter: `blur(${lerp(6, 0, t)}px)`,
            }}
          >
            {duotone ? (
              <DuotoneImage id={`callout-${i}`} file={im} fadeBottom={false} style={{inset: 0}} />
            ) : (
              <AbsoluteFill style={{background: '#ddd', boxShadow: '0 30px 80px rgba(0,0,0,0.35)', padding: 18}}>
                <Img src={src(im)} style={{width: '100%', height: '100%', objectFit: 'cover', filter: 'grayscale(0.85) contrast(1.1) sepia(0.15)'}} />
                <PaperGrain strength={0.14} />
              </AbsoluteFill>
            )}
          </div>
        );
      })}
      {arrow ? <Arrow d={arrow.d} start={Math.round((arrow.at ?? 0.6) * fps)} color={dark ? '#fff' : '#111'} /> : null}
      {label ? (
        <Delayed by={Math.round((label.at ?? 0.3) * fps)}>
          <At x={label.x ?? 50} y={label.y ?? 20}>
            <CinematicText {...label} dark={dark} />
          </At>
        </Delayed>
      ) : null}
    </SceneShell>
  );
};
