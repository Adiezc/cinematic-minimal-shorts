import React from 'react';
import {Composition} from 'remotion';
import {Main} from './Main';
import {theme} from './theme';
import {Edit} from './types';
import edit from './edit.json';
import demo from './demo.json';

export const Root: React.FC = () => (
  <>
    {/* Your video. The AI rewrites src/edit.json for each new clip. */}
    <Composition
      id="Main"
      component={Main}
      width={theme.width}
      height={theme.height}
      fps={theme.fps}
      durationInFrames={Math.round((edit as Edit).durationInSeconds * theme.fps)}
      defaultProps={{edit: edit as Edit}}
      calculateMetadata={({props}) => ({durationInFrames: Math.max(1, Math.round(props.edit.durationInSeconds * theme.fps))})}
    />
    {/* Every scene type, no footage needed. Open it in the Studio to see the style. */}
    <Composition
      id="Demo"
      component={Main}
      width={theme.width}
      height={theme.height}
      fps={theme.fps}
      durationInFrames={Math.round((demo as Edit).durationInSeconds * theme.fps)}
      defaultProps={{edit: demo as Edit}}
    />
  </>
);
