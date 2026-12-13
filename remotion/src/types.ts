import type {Caption} from './scenes/ARoll';
import type {PaintingProps} from './scenes/Painting';
import type {BrollProps} from './scenes/Broll';
import type {LineProps} from './scenes/Line';
import type {QuoteProps} from './scenes/Quote';
import type {CenterIllustrationProps, SideIllustrationProps} from './scenes/Illustration';
import type {CalloutProps} from './scenes/Callout';
import type {GraphProps} from './scenes/Graph';

type Timed<T extends string, P> = {type: T; start: number; end: number; props: P; note?: string};

/** One visual scene that covers the A-roll between `start` and `end` (seconds, on the CUT timeline). */
export type Scene =
  | Timed<'painting', PaintingProps>
  | Timed<'broll', BrollProps>
  | Timed<'line', LineProps>
  | Timed<'quote', QuoteProps>
  | Timed<'center-illustration', CenterIllustrationProps>
  | Timed<'side-illustration', SideIllustrationProps>
  | Timed<'callout', CalloutProps>
  | Timed<'graph', GraphProps>;

export type Sfx = {file: string; at: number; volume?: number};

/** The whole edit as data. The AI writes this file; the components do the rest. */
export type Edit = {
  title?: string;
  aroll?: string; // the silence-cut talking-head clip in /public
  durationInSeconds: number;
  captions: Caption[]; // shown only while no scene covers the A-roll
  scenes: Scene[];
  music?: string;
  musicVolume?: number; // 0.08–0.15 under speech
  sfx?: Sfx[];
};
