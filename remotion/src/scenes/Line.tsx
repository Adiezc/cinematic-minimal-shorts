import React from 'react';
import {AbsoluteFill, useCurrentFrame, useVideoConfig} from 'remotion';
import {SceneShell, Entrance} from '../components/SceneShell';
import {PaperBackground} from '../components/Texture';
import {CinematicText, TextBlock} from '../components/CinematicText';
import {DuotoneImage} from '../components/Duotone';
import {Dot} from '../components/Arrow';
import {Delayed} from '../components/Delayed';
import {prog, lerp} from '../easing';
import {theme} from '../theme';

/**
 * Principles 4 + 5 – line & text / line & illustration.
 *
 * A single accent-blue line travels through "stops". At a stop it can:
 *   - be interrupted by cinematic text (the line stops short, the text sits in the gap, the line continues)
 *   - pass a white marker dot
 *   - lead into an illustration (duotone image)
 * The camera follows the tip of the line, so the viewer's eye is always where Arthur's voice is.
 *
 * Coordinates are world pixels. The frame is 1080×1920; the first stop is usually {x: 540, y: 960}.
 * Horizontal line → progression. Zigzag + pan → phases. Line rising to a subject → "this leads to…".
 */
export type LineStop = {
  x: number;
  y: number;
  at: number; // seconds after scene start when the tip reaches this stop
  text?: TextBlock;
  textDx?: number; // offset of the text from the stop
  textDy?: number;
  dot?: boolean;
  image?: string;
  imageW?: number;
  imageH?: number;
  imageDx?: number;
  imageDy?: number;
};

export type LineProps = {
  tone?: 'black' | 'white';
  stops: LineStop[];
  lineWidth?: number;
  gap?: number; // px the line stops short of a text stop
  follow?: boolean; // camera follows the tip
  focusY?: number; // where on screen (0–1) the tip is held
  entrance?: Entrance;
};

export const Line: React.FC<LineProps> = ({tone = 'black', stops, lineWidth = 7, gap = 120, follow = true, focusY = 0.5, entrance = 'cut'}) => {
  const frame = useCurrentFrame();
  const {fps, width, height} = useVideoConfig();
  const dark = tone === 'black';
  const lineColor = dark ? '#2F5BFF' : theme.color.accent;

  // segment endpoints, trimmed where text interrupts the line
  const segs = stops.slice(0, -1).map((a, i) => {
    const b = stops[i + 1];
    const len = Math.hypot(b.x - a.x, b.y - a.y) || 1;
    const ux = (b.x - a.x) / len;
    const uy = (b.y - a.y) / len;
    const g0 = a.text ? Math.min(gap, len / 3) : 0;
    const g1 = b.text ? Math.min(gap, len / 3) : 0;
    const t = prog(frame, a.at * fps, Math.max(1, (b.at - a.at) * fps));
    const x0 = a.x + ux * g0;
    const y0 = a.y + uy * g0;
    const x1 = b.x - ux * g1;
    const y1 = b.y - uy * g1;
    return {x0, y0, x1, y1, t, tipX: lerp(x0, x1, t), tipY: lerp(y0, y1, t), active: t > 0 && t < 1};
  });

  // camera target = current tip (or last stop reached)
  let cx = stops[0].x;
  let cy = stops[0].y;
  for (const s of segs) {
    if (s.t > 0) {
      cx = s.tipX;
      cy = s.tipY;
    }
  }
  const camX = follow ? width / 2 - cx : 0;
  const camY = follow ? height * focusY - cy : 0;

  return (
    <SceneShell entrance={entrance}>
      <PaperBackground tone={tone} />
      <AbsoluteFill style={{transform: `translate(${camX}px, ${camY}px)`}}>
        <svg style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}} width={1} height={1}>
          {segs.map((s, i) => (
            <line
              key={i}
              x1={s.x0}
              y1={s.y0}
              x2={s.tipX}
              y2={s.tipY}
              stroke={lineColor}
              strokeWidth={lineWidth}
              strokeLinecap="round"
              style={{filter: dark ? `drop-shadow(0 0 10px ${theme.color.accentGlow})` : undefined}}
            />
          ))}
        </svg>
        {stops.map((s, i) => {
          const reached = frame >= s.at * fps - 4;
          if (!reached) return null;
          const local = frame - Math.round(s.at * fps - 4);
          return (
            <React.Fragment key={i}>
              {s.dot ? <Dot x={s.x} y={s.y} color="#ffffff" r={11} scale={Math.min(1, local / 6)} /> : null}
              {s.image ? (
                <DuotoneImage
                  id={`line-img-${i}`}
                  file={s.image}
                  style={{
                    left: s.x + (s.imageDx ?? 0) - (s.imageW ?? 520) / 2,
                    top: s.y + (s.imageDy ?? 60),
                    width: s.imageW ?? 520,
                    height: s.imageH ?? 620,
                    opacity: Math.min(1, local / 10),
                  }}
                />
              ) : null}
              {s.text ? (
                <div style={{position: 'absolute', left: s.x + (s.textDx ?? 0), top: s.y + (s.textDy ?? 0), transform: 'translate(-50%, -50%)'}}>
                  {/* shift the text's local clock so its words animate when the line arrives */}
                  <Delayed by={Math.round(s.at * fps - 4)}>
                    <CinematicText {...s.text} dark={dark} />
                  </Delayed>
                </div>
              ) : null}
            </React.Fragment>
          );
        })}
      </AbsoluteFill>
    </SceneShell>
  );
};
