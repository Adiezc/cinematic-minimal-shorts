import React from 'react';
import {AbsoluteFill, OffthreadVideo, Sequence, useVideoConfig} from 'remotion';
import {src} from '../components/Duotone';
import {PaperGrain, Vignette} from '../components/Texture';
import {CinematicText, TextBlock} from '../components/CinematicText';

export type Caption = TextBlock & {start: number; end: number; y?: number};

/**
 * Base layer: the talking-head clip, graded the "premium" way
 * (slightly desaturated, a touch of contrast, vignette, fine grain).
 * Audio always comes from here, even while a visual scene covers it.
 */
export const ARollVideo: React.FC<{file: string; grade?: boolean}> = ({file, grade = true}) => (
  <AbsoluteFill style={{background: '#000'}}>
    <OffthreadVideo
      src={src(file)}
      style={{
        width: '100%',
        height: '100%',
        objectFit: 'cover',
        filter: grade ? 'saturate(0.78) contrast(1.06) brightness(0.96)' : undefined,
      }}
    />
    {grade ? (
      <>
        <Vignette amount={0.45} />
        <PaperGrain strength={0.035} dark />
      </>
    ) : null}
  </AbsoluteFill>
);

/** A-roll captions: one cinematic text block at a time, centre-low of frame (~58% height). */
export const Captions: React.FC<{captions: Caption[]}> = ({captions}) => {
  const {fps} = useVideoConfig();
  return (
    <AbsoluteFill>
      {captions.map((c, i) => {
        const from = Math.round(c.start * fps);
        const dur = Math.max(1, Math.round((c.end - c.start) * fps));
        return (
          <Sequence key={i} from={from} durationInFrames={dur} layout="none">
            <div style={{position: 'absolute', left: 0, right: 0, top: `${c.y ?? 58}%`, transform: 'translateY(-50%)'}}>
              <CinematicText {...c} size={c.size ?? (c.serif ? 118 : 108)} />
            </div>
          </Sequence>
        );
      })}
    </AbsoluteFill>
  );
};
