import React from 'react';
import {AbsoluteFill, Audio, Sequence, useVideoConfig} from 'remotion';
import {Edit, Scene} from './types';
import {ARollVideo, Captions} from './scenes/ARoll';
import {Painting} from './scenes/Painting';
import {Broll} from './scenes/Broll';
import {Line} from './scenes/Line';
import {Quote} from './scenes/Quote';
import {CenterIllustration, SideIllustration} from './scenes/Illustration';
import {Callout} from './scenes/Callout';
import {Graph} from './scenes/Graph';
import {src} from './components/Duotone';

const renderScene = (s: Scene) => {
  switch (s.type) {
    case 'painting':
      return <Painting {...s.props} />;
    case 'broll':
      return <Broll {...s.props} />;
    case 'line':
      return <Line {...s.props} />;
    case 'quote':
      return <Quote {...s.props} />;
    case 'center-illustration':
      return <CenterIllustration {...s.props} />;
    case 'side-illustration':
      return <SideIllustration {...s.props} />;
    case 'callout':
      return <Callout {...s.props} />;
    case 'graph':
      return <Graph {...s.props} />;
  }
};

export const Main: React.FC<{edit: Edit}> = ({edit}) => {
  const {fps} = useVideoConfig();
  const covered = (t: number) => edit.scenes.some((s) => t >= s.start && t < s.end);
  const captions = edit.captions.filter((c) => !covered(c.start + 0.01));
  return (
    <AbsoluteFill style={{background: '#000'}}>
      {edit.aroll ? <ARollVideo file={edit.aroll} /> : null}
      <Captions captions={captions} />
      {edit.scenes.map((s, i) => (
        <Sequence key={i} from={Math.round(s.start * fps)} durationInFrames={Math.max(1, Math.round((s.end - s.start) * fps))} name={`${s.type} ${s.note ?? ''}`}>
          {renderScene(s)}
        </Sequence>
      ))}
      {edit.music ? <Audio src={src(edit.music)} volume={edit.musicVolume ?? 0.12} loop /> : null}
      {(edit.sfx ?? []).map((x, i) => (
        <Sequence key={`sfx${i}`} from={Math.round(x.at * fps)} layout="none">
          <Audio src={src(x.file)} volume={x.volume ?? 0.5} />
        </Sequence>
      ))}
    </AbsoluteFill>
  );
};
