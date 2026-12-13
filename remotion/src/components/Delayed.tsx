import React from 'react';
import {Sequence} from 'remotion';

/** Re-bases the frame counter for children (a <Sequence> with no layout). */
export const Delayed: React.FC<{by: number; children: React.ReactNode; dur?: number}> = ({by, children, dur}) => (
  <Sequence from={by} durationInFrames={dur} layout="none">
    {children}
  </Sequence>
);
