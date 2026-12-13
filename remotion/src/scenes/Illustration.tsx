import React from 'react';
import {AbsoluteFill, useCurrentFrame, useVideoConfig, interpolate} from 'remotion';
import {evolvePath} from '@remotion/paths';
import {SceneShell, At, Entrance} from '../components/SceneShell';
import {PaperBackground, PaintFilterDefs} from '../components/Texture';
import {CinematicText, TextBlock} from '../components/CinematicText';
import {DuotoneImage} from '../components/Duotone';
import {Delayed} from '../components/Delayed';
import {prog, lerp} from '../easing';
import {theme} from '../theme';

type TimedText = TextBlock & {at: number; x?: number; y?: number};

const spiralPath = (cx: number, cy: number, turns = 3.2, r = 260) => {
  const pts: string[] = [];
  const n = 240;
  for (let i = 0; i <= n; i++) {
    const t = i / n;
    const a = t * turns * Math.PI * 2;
    const rr = 14 + t * r;
    pts.push(`${i === 0 ? 'M' : 'L'}${(cx + Math.cos(a) * rr).toFixed(1)},${(cy + Math.sin(a) * rr).toFixed(1)}`);
  }
  return pts.join(' ');
};

/**
 * Principle 7 – centre illustration.
 * One idea, one image: a cobalt-blue, rough, painted, noisy illustration filling the lower half and
 * bleeding up into the middle, on white paper. Cinematic text uses the empty top of the frame.
 * Built-in vector shapes: 'spiral' (drawn on), 'rings' (thin concentric circles, slowly rotating).
 * `cycle` = words that swap inside/around the illustration (e.g. "circus clown" → "firefighter").
 */
export type CenterIllustrationProps = {
  image?: string;
  shape?: 'spiral' | 'rings' | 'none';
  texts?: TimedText[];
  cycle?: {words: string[]; every: number; y?: number};
  tone?: 'white' | 'black';
  entrance?: Entrance;
};

export const CenterIllustration: React.FC<CenterIllustrationProps> = ({image, shape = 'none', texts = [], cycle, tone = 'white', entrance = 'slide-up'}) => {
  const frame = useCurrentFrame();
  const {fps, durationInFrames} = useVideoConfig();
  const dark = tone === 'black';
  const breathe = interpolate(frame, [0, durationInFrames], [1, 1.06]);
  const d = spiralPath(540, 1180);
  const sp = evolvePath(prog(frame, 6, Math.min(durationInFrames - 10, 2.2 * fps)), d);
  return (
    <SceneShell entrance={entrance}>
      <PaperBackground tone={tone} />
      <PaintFilterDefs id="rough" scale={7} />
      <AbsoluteFill style={{transform: `scale(${breathe})`, transformOrigin: '50% 75%'}}>
        {image ? <DuotoneImage id="center-img" file={image} style={{left: 90, right: 90, top: 760, bottom: 0}} /> : null}
        {shape === 'spiral' ? (
          <svg viewBox="0 0 1080 1920" style={{position: 'absolute', inset: 0, filter: 'url(#rough)'}}>
            <path d={d} fill="none" stroke={theme.color.accent} strokeWidth={16} strokeLinecap="round" strokeDasharray={sp.strokeDasharray} strokeDashoffset={sp.strokeDashoffset} />
          </svg>
        ) : null}
        {shape === 'rings' ? (
          <svg viewBox="0 0 1080 1920" style={{position: 'absolute', inset: 0, transform: `rotate(${frame * 0.15}deg)`, transformOrigin: '50% 62%'}}>
            {Array.from({length: 14}).map((_, i) => (
              <circle key={i} cx={540} cy={1190} r={60 + i * 26} fill="none" stroke={theme.color.accent} strokeOpacity={0.25 + (i % 3) * 0.2} strokeWidth={1.6} strokeDasharray={i % 2 ? '6 10' : undefined} />
            ))}
          </svg>
        ) : null}
      </AbsoluteFill>
      {texts.map((t, i) => (
        <Delayed key={i} by={Math.round(t.at * fps)}>
          <At x={t.x ?? 50} y={t.y ?? 24}>
            <CinematicText {...t} dark={dark} />
          </At>
        </Delayed>
      ))}
      {cycle ? <CycleWords {...cycle} dark={dark} /> : null}
    </SceneShell>
  );
};

const CycleWords: React.FC<{words: string[]; every: number; y?: number; dark: boolean}> = ({words, every, y = 46, dark}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const per = Math.max(1, Math.round(every * fps));
  const idx = Math.floor(frame / per) % words.length;
  const local = frame % per;
  const t = prog(local, 0, 7);
  return (
    <At x={50} y={y}>
      <div
        style={{
          fontFamily: theme.font.serif,
          fontStyle: 'italic',
          fontWeight: 700,
          fontSize: 96,
          color: dark ? '#fff' : theme.color.ink,
          opacity: t,
          filter: `blur(${lerp(8, 0, t)}px)`,
          transform: `translateY(${lerp(16, 0, t)}px)`,
          whiteSpace: 'nowrap',
        }}
      >
        {words[idx]}
      </div>
    </At>
  );
};

/**
 * Principle 8 – side illustration + text.
 * Illustration on one side, text on the other so the frame feels complete. Optional cloth-textured
 * half circle on the edge with words rotating around it (use when showing two things at once).
 */
export type SideIllustrationProps = {
  image?: string;
  side?: 'left' | 'right';
  texts?: TimedText[];
  halfCircle?: {text: string; side?: 'left' | 'right'};
  tone?: 'white' | 'black';
  entrance?: Entrance;
};

export const SideIllustration: React.FC<SideIllustrationProps> = ({image, side = 'left', texts = [], halfCircle, tone = 'white', entrance = 'slide-left'}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const dark = tone === 'black';
  const hcSide = halfCircle?.side ?? 'left';
  return (
    <SceneShell entrance={entrance}>
      <PaperBackground tone={tone} />
      {image ? (
        <DuotoneImage id="side-img" file={image} style={{[side]: -40, top: 560, width: 640, height: 1100} as React.CSSProperties} />
      ) : null}
      {halfCircle ? (
        <>
          <div
            style={{
              position: 'absolute',
              top: 960 - 420,
              [hcSide]: -420,
              width: 840,
              height: 840,
              borderRadius: '50%',
              background: `radial-gradient(circle at ${hcSide === 'left' ? '70%' : '30%'} 50%, #3C63FF 0%, ${theme.color.accent} 40%, #031C93 100%)`,
              boxShadow: `0 0 120px 30px ${theme.color.accentGlow}`,
            } as React.CSSProperties}
          />
          <svg viewBox="0 0 1080 1920" style={{position: 'absolute', inset: 0}}>
            <defs>
              <path id="hc" d={`M ${hcSide === 'left' ? 0 : 1080},${960 - 500} a 500,500 0 1,1 0,1000 a 500,500 0 1,1 0,-1000`} />
            </defs>
            <g style={{transform: `rotate(${frame * 0.6}deg)`, transformOrigin: `${hcSide === 'left' ? 0 : 1080}px 960px`}}>
              <text fill={dark ? '#fff' : theme.color.ink} fontFamily={theme.font.sans} fontWeight={600} fontSize={34} letterSpacing={6}>
                <textPath href="#hc">{(halfCircle.text.toUpperCase() + '  •  ').repeat(6)}</textPath>
              </text>
            </g>
          </svg>
        </>
      ) : null}
      {texts.map((t, i) => (
        <Delayed key={i} by={Math.round(t.at * fps)}>
          <At x={t.x ?? (side === 'left' ? 70 : 30)} y={t.y ?? 45}>
            <CinematicText {...t} dark={dark} size={t.size ?? 104} />
          </At>
        </Delayed>
      ))}
    </SceneShell>
  );
};
