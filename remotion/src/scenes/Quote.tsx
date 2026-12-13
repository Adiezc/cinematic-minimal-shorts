import React from 'react';
import {useCurrentFrame, useVideoConfig, Sequence} from 'remotion';
import {SceneShell, Entrance} from '../components/SceneShell';
import {PaperBackground} from '../components/Texture';
import {CinematicText, TextBlock} from '../components/CinematicText';
import {prog, lerp} from '../easing';
import {theme} from '../theme';

/**
 * Principle 6 – text-centric scene.
 * White or blue rough paper, two big serif quotation marks around the centre, cinematic text
 * written out line by line in the middle. Use for the thesis line / the last line of the video.
 */
export type QuoteProps = {
  tone?: 'white' | 'blue';
  lines: (TextBlock & {at: number})[]; // at = seconds after scene start
  marks?: boolean;
  entrance?: Entrance;
};

export const Quote: React.FC<QuoteProps> = ({tone = 'blue', lines, marks = true, entrance = 'zoom'}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const dark = tone === 'blue';
  const markColor = dark ? 'rgba(255,255,255,0.92)' : theme.color.accent;
  const m = prog(frame, 2, 12);
  const markStyle: React.CSSProperties = {
    position: 'absolute',
    fontFamily: theme.font.serif,
    fontStyle: 'italic',
    fontWeight: 700,
    fontSize: 230,
    lineHeight: 1,
    color: markColor,
    opacity: m,
    filter: `blur(${lerp(8, 0, m)}px)`,
  };
  const blockH = 210;
  const top = 960 - ((lines.length - 1) * blockH) / 2;
  return (
    <SceneShell entrance={entrance}>
      <PaperBackground tone={tone} rough />
      {marks ? (
        <>
          <div style={{...markStyle, left: 90, top: top - 260}}>“</div>
          <div style={{...markStyle, right: 90, top: top + (lines.length - 1) * blockH + 40}}>”</div>
        </>
      ) : null}
      {lines.map((l, i) => (
        <Sequence key={i} from={Math.round(l.at * fps)} layout="none">
          <div style={{position: 'absolute', left: 0, right: 0, top: top + i * blockH, transform: 'translateY(-50%)'}}>
            <CinematicText {...l} dark={dark} size={l.size ?? 112} />
          </div>
        </Sequence>
      ))}
    </SceneShell>
  );
};
