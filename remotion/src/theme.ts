import {loadFont as loadInter} from '@remotion/google-fonts/Inter';
import {loadFont as loadPlayfair} from '@remotion/google-fonts/PlayfairDisplay';

const inter = loadInter('normal', {weights: ['400', '500', '700', '800'], subsets: ['latin']});
const playfair = loadPlayfair('italic', {weights: ['600', '700', '800'], subsets: ['latin']});

/** Design tokens for the cinematic minimal style. Change these, not individual scenes. */
export const theme = {
  width: 1080,
  height: 1920,
  fps: 30,
  color: {
    accent: '#0734EB', // cobalt blue sampled from reference frames
    accentGlow: 'rgba(7, 52, 235, 0.55)',
    paper: '#F3F2EE', // warm off-white paper
    paperShade: '#E6E4DE',
    ink: '#0B0B0C', // near-black text on paper
    night: '#111113', // dark paper background
    nightGrid: 'rgba(255,255,255,0.10)',
    white: '#FFFFFF',
  },
  font: {
    sans: inter.fontFamily, // main words
    serif: playfair.fontFamily, // emphasis words (italic)
  },
  text: {
    // sizes are for a 1080px wide frame
    big: 132, // emphasis word(s)
    bigSerif: 140,
    small: 40, // supporting words
    caption: 46, // a-roll small caption words
    tracking: -0.035, // em; big words are tight
  },
  motion: {
    wordIn: 8, // frames for a word to fade/unblur in
    sceneIn: 14, // frames for a camera slide-in
    sceneOut: 8,
    ease: [0.22, 1, 0.36, 1] as const, // easeOutQuint-ish, used for everything
  },
} as const;

export type Theme = typeof theme;
