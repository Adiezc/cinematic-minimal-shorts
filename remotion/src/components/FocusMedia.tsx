import React from 'react';
import {AbsoluteFill} from 'remotion';

/**
 * Sharp centre, blurred edges: renders the media twice (blurred underneath, sharp on top with a
 * radial mask). Safer than backdrop-filter, which smears the frame edge.
 */
export const FocusMedia: React.FC<{children: React.ReactNode; blur?: number; focusX?: number; focusY?: number}> = ({
  children,
  blur = 14,
  focusX = 50,
  focusY = 45,
}) => {
  const mask = `radial-gradient(ellipse 62% 50% at ${focusX}% ${focusY}%, black 50%, transparent 100%)`;
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{filter: `blur(${blur}px)`, transform: 'scale(1.06)'}}>{children}</AbsoluteFill>
      <AbsoluteFill style={{maskImage: mask, WebkitMaskImage: mask}}>{children}</AbsoluteFill>
    </AbsoluteFill>
  );
};
