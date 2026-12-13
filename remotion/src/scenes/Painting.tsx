import React from 'react';
import {AbsoluteFill, Img, useCurrentFrame, useVideoConfig, interpolate} from 'remotion';
import {SceneShell, At, Entrance} from '../components/SceneShell';
import {PaperGrain, Vignette} from '../components/Texture';
import {FocusMedia} from '../components/FocusMedia';
import {CinematicText, TextBlock} from '../components/CinematicText';
import {src} from '../components/Duotone';

/**
 * Principle 3 – painting animation.
 * A classical painting (public domain) that depicts the idea, with a rough paper/paint texture,
 * cinematic text placed in the empty area next to the main subject, revealed by a camera slide,
 * then a slow push-in toward the subject for the rest of the shot.
 */
export type PaintingProps = {
  image: string;
  focusX?: number; // subject position in % of the image (push-in target)
  focusY?: number;
  text?: TextBlock;
  textX?: number; // % of frame
  textY?: number;
  entrance?: Entrance;
  dark?: boolean; // text colour: white on dark paintings (default) / ink on light ones
};

export const Painting: React.FC<PaintingProps> = ({image, focusX = 50, focusY = 45, text, textX = 50, textY = 22, entrance = 'slide-up', dark = true}) => {
  const frame = useCurrentFrame();
  const {durationInFrames} = useVideoConfig();
  const push = interpolate(frame, [0, durationInFrames], [1.04, 1.14]);
  return (
    <SceneShell entrance={entrance}>
      <AbsoluteFill style={{transform: `scale(${push})`, transformOrigin: `${focusX}% ${focusY}%`}}>
        <FocusMedia blur={10} focusX={focusX} focusY={focusY}>
          <Img
            src={src(image)}
            style={{width: '100%', height: '100%', objectFit: 'cover', objectPosition: `${focusX}% ${focusY}%`, filter: 'saturate(0.85) contrast(1.05) sepia(0.12)'}}
          />
        </FocusMedia>
      </AbsoluteFill>
      <Vignette amount={0.6} />
      <PaperGrain strength={0.17} />
      {text ? (
        <At x={textX} y={textY}>
          <CinematicText {...text} dark={dark} />
        </At>
      ) : null}
    </SceneShell>
  );
};
