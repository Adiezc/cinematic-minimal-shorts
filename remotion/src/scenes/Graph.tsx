import React from 'react';
import {AbsoluteFill, useCurrentFrame, useVideoConfig} from 'remotion';
import {SceneShell, Entrance} from '../components/SceneShell';
import {PaperGrain} from '../components/Texture';
import {CinematicText, TextBlock} from '../components/CinematicText';
import {Dot, Arrow} from '../components/Arrow';
import {Delayed} from '../components/Delayed';
import {prog, lerp} from '../easing';

/**
 * Principle 10 – graph / statistics.
 * Flat dark textured background, a grid of thin glowing white lines, a white line drawn by a
 * glowing blue ball, the camera following the ball. Labels pop next to the ball with a thin arrow.
 *
 * `beats` lets you sync each step to a spoken word (e.g. every "up" in "up and up and up").
 */
export type GraphLabel = TextBlock & {point: number; dx?: number; dy?: number; arrow?: boolean};

export type GraphProps = {
  preset?: 'steps' | 'flat' | 'rise' | 'fall' | 'zigzag' | 'spiral-up';
  points?: [number, number][]; // custom: x 0–1 left→right, y 0–1 bottom→top
  steps?: number; // for 'steps' / 'zigzag'
  beats?: number[]; // seconds when the ball reaches each point (length = points.length)
  labels?: GraphLabel[];
  entrance?: Entrance;
};

const presetPoints = (preset: NonNullable<GraphProps['preset']>, steps: number): [number, number][] => {
  switch (preset) {
    case 'steps': {
      const p: [number, number][] = [[0, 0.05]];
      for (let i = 0; i < steps; i++) {
        const x = (i + 1) / steps;
        const yPrev = p[p.length - 1][1];
        p.push([x - 0.6 / steps, yPrev]);
        p.push([x - 0.6 / steps, (i + 1) / steps]);
      }
      return p;
    }
    case 'flat':
      return [
        [0, 0.45],
        [1, 0.47],
      ];
    case 'rise':
      return [
        [0, 0.05],
        [0.35, 0.2],
        [0.7, 0.5],
        [1, 0.95],
      ];
    case 'fall':
      return [
        [0, 0.9],
        [0.4, 0.7],
        [0.75, 0.35],
        [1, 0.05],
      ];
    case 'zigzag':
    default: {
      const p: [number, number][] = [];
      for (let i = 0; i <= steps; i++) p.push([i / steps, i % 2 ? 0.75 : 0.25]);
      return p;
    }
  }
};

export const Graph: React.FC<GraphProps> = ({preset = 'rise', points, steps = 6, beats, labels = [], entrance = 'slide-up'}) => {
  const frame = useCurrentFrame();
  const {fps, durationInFrames, width, height} = useVideoConfig();
  const pts = points ?? presetPoints(preset, steps);
  // world size: wider than the frame so the camera has somewhere to travel
  const W = 1900;
  const H = 1500;
  const world = pts.map(([x, y]) => [80 + x * W, 200 + (1 - y) * H] as [number, number]);
  const times = beats && beats.length === world.length ? beats.map((b) => b * fps) : world.map((_, i) => 6 + (i / Math.max(1, world.length - 1)) * (durationInFrames * 0.8));

  // ball position
  let bx = world[0][0];
  let by = world[0][1];
  let drawn = `M${world[0][0]},${world[0][1]}`;
  for (let i = 1; i < world.length; i++) {
    const t = prog(frame, times[i - 1], Math.max(1, times[i] - times[i - 1]));
    if (t <= 0) break;
    bx = lerp(world[i - 1][0], world[i][0], t);
    by = lerp(world[i - 1][1], world[i][1], t);
    drawn += ` L${bx},${by}`;
  }
  const camX = width * 0.5 - bx;
  const camY = height * 0.55 - by;
  const grid = 150;
  return (
    <SceneShell entrance={entrance} bg="#0D0D0F">
      <AbsoluteFill
        style={{
          background: 'radial-gradient(ellipse at 50% 45%, #1C1C20 0%, #0B0B0C 100%)',
        }}
      />
      {/* glowing grid, moves with the camera */}
      <AbsoluteFill
        style={{
          backgroundImage: `linear-gradient(rgba(255,255,255,0.13) 1.5px, transparent 1.5px), linear-gradient(90deg, rgba(255,255,255,0.05) 1px, transparent 1px)`,
          backgroundSize: `${grid}px ${grid}px`,
          backgroundPosition: `${camX % grid}px ${camY % grid}px`,
          filter: 'drop-shadow(0 0 3px rgba(255,255,255,0.35))',
        }}
      />
      <AbsoluteFill style={{transform: `translate(${camX}px, ${camY}px)`}}>
        <svg style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}} width={1} height={1}>
          <path d={drawn} fill="none" stroke="#fff" strokeWidth={5} strokeLinejoin="round" strokeLinecap="round" style={{filter: 'drop-shadow(0 0 8px rgba(255,255,255,0.6))'}} />
        </svg>
        <Dot x={bx} y={by} color="#2F5BFF" r={16} />
        {labels.map((l, i) => {
          const at = times[Math.min(l.point, times.length - 1)];
          const [px, py] = world[Math.min(l.point, world.length - 1)];
          const dx = l.dx ?? 170;
          const dy = l.dy ?? -230;
          return (
            <Delayed key={i} by={Math.round(at)}>
              <div style={{position: 'absolute', left: px + dx, top: py + dy, transform: 'translate(-50%, -50%)'}}>
                <CinematicText {...l} dark size={l.size ?? 96} />
              </div>
              {l.arrow !== false ? (
                <div style={{position: 'absolute', left: 0, top: 0, width: 1080, height: 1920}}>
                  <Arrow d={`M${px + dx - 40},${py + dy + 70} Q${px + dx - 60},${py + 10} ${px + 28},${py - 6}`} start={4} color="#fff" width={3} />
                </div>
              ) : null}
            </Delayed>
          );
        })}
      </AbsoluteFill>
      <PaperGrain strength={0.06} dark />
    </SceneShell>
  );
};
