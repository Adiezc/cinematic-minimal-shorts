import {Easing, interpolate} from 'remotion';
import {theme} from './theme';

export const ease = Easing.bezier(...theme.motion.ease);

/** 0→1 progress between two frames, eased, clamped. */
export const prog = (frame: number, start: number, dur: number) =>
  interpolate(frame, [start, start + dur], [0, 1], {
    easing: ease,
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
