import React from 'react';
import {AbsoluteFill, Img, OffthreadVideo, useCurrentFrame, useVideoConfig, interpolate} from 'remotion';
import {SceneShell, At, Entrance} from '../components/SceneShell';
import {PaperGrain, Vignette} from '../components/Texture';
import {FocusMedia} from '../components/FocusMedia';
import {CinematicText, TextBlock} from '../components/CinematicText';
import {src} from '../components/Duotone';

/**
 * Principle 2 – b-roll with text.
 * Literal footage of what is being said + light paper texture + dark edges + blurred edges,
 * then cinematic text on top that describes the scene.
 */
export type BrollProps = {
  file: string; // .mp4/.mov/.webm or an image
  trimStart?: number; // seconds into the clip
  text?: TextBlock;
  textY?: number;
  focusX?: number;
  focusY?: number;
  bw?: boolean; // black & white footage reads more "philosophical"
  entrance?: Entrance;
};

export const Broll: React.FC<BrollProps> = ({file, trimStart = 0, text, textY = 50, focusX = 50, focusY = 45, bw = false, entrance = 'cut'}) => {
  const frame = useCurrentFrame();
  const {fps, durationInFrames} = useVideoConfig();
  const isVideo = /\.(mp4|mov|webm|m4v)$/i.test(file);
  const drift = interpolate(frame, [0, durationInFrames], [1.0, 1.07]);
  const filter = `${bw ? 'grayscale(1) ' : 'saturate(0.7) '}contrast(1.08) brightness(0.88)`;
  const media: React.CSSProperties = {width: '100%', height: '100%', objectFit: 'cover', filter};
  return (
    <SceneShell entrance={entrance}>
      <AbsoluteFill style={{transform: `scale(${drift})`}}>
        <FocusMedia blur={16} focusX={focusX} focusY={focusY}>
          {isVideo ? <OffthreadVideo src={src(file)} startFrom={Math.round(trimStart * fps)} muted style={media} /> : <Img src={src(file)} style={media} />}
        </FocusMedia>
      </AbsoluteFill>
      <Vignette amount={0.62} />
      <PaperGrain strength={0.08} dark />
      {text ? (
        <At x={50} y={textY}>
          <CinematicText {...text} />
        </At>
      ) : null}
    </SceneShell>
  );
};
