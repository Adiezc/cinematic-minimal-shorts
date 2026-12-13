import React from 'react';
import {AbsoluteFill, useCurrentFrame, useVideoConfig} from 'remotion';
import {prog, lerp} from '../easing';
import {theme} from '../theme';

export type Entrance = 'slide-up' | 'slide-left' | 'slide-right' | 'zoom' | 'cut';

/**
 * Every visual scene enters with a short "camera slide": 14 frames, eased, with motion blur.
 * Exits are hard cuts (the next scene's entrance does the work).
 */
export const SceneShell: React.FC<{children: React.ReactNode; entrance?: Entrance; bg?: string}> = ({
  children,
  entrance = 'slide-up',
  bg = '#000',
}) => {
  const frame = useCurrentFrame();
  const {width, height} = useVideoConfig();
  const t = entrance === 'cut' ? 1 : prog(frame, 0, theme.motion.sceneIn);
  const dx = entrance === 'slide-left' ? lerp(width * 0.35, 0, t) : entrance === 'slide-right' ? lerp(-width * 0.35, 0, t) : 0;
  const dy = entrance === 'slide-up' ? lerp(height * 0.18, 0, t) : 0;
  const s = entrance === 'zoom' ? lerp(1.18, 1, t) : lerp(1.06, 1, t);
  const blur = lerp(18, 0, t);
  return (
    <AbsoluteFill style={{background: bg, overflow: 'hidden'}}>
      <AbsoluteFill style={{transform: `translate(${dx}px, ${dy}px) scale(${s})`, filter: blur > 0.3 ? `blur(${blur}px)` : undefined}}>
        {children}
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

/** Places an absolutely-positioned child at x%/y% of the frame, centred on that point. */
export const At: React.FC<{x: number; y: number; children: React.ReactNode; width?: number | string}> = ({x, y, children, width}) => (
  <div style={{position: 'absolute', left: `${x}%`, top: `${y}%`, transform: 'translate(-50%, -50%)', width}}>{children}</div>
);
