// Camera takes for "George Stratton's Upside-Down World (1896)".
// One continuous take per beat; the 180° flip happens as a whip/cut between hook and scientist.
import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {T} from '../../engine/core/clock';
import {SHOT_REAL as R} from './timeline';

export const PROPS: Props = {
  lenses: [[0, 0.55, -1.2], [0.3, 0.2, 0.2]],
  calendar: [[3.4, 0.65, -2.8], [0.65, 0.75, 0.3]],
  glass: [[2.2, 0.72, -1.55], [0.1, 0.14, 0.1]],
};

export const TAKES: Take[] = [
  // 1. Hook — normal bedroom, wake up, camera drifts to window, then FLIP 180
  {
    name: 'hook',
    why: 'normal bedroom, Siffre wakes up, camera moves to window, then the world flips upside down',
    keys: [
      K(R.hook, 'siffre', 'FS', 12, 4, 44, {push: 1.06, settle: [0.08, 0.35]}),
      K(T('hook', 'down'), 'siffre', 'MCU', -10, 2, 40, {move: 'dolly', lead: 0.25, dur: 0.9, push: 1.05}),
    ],
  },

  // 2. Scientist — upside-down room, Stratton present, 1896 calendar visible
  {
    name: 'scientist',
    why: 'cut to upside-down room; Stratton introduces the experiment, 1896 on calendar',
    keys: [
      K(R.scientist, 'siffre', 'FS', 6, 7, 46, {push: 1.04}),
      K(T('scientist', 'Stratton'), 'arms:siffre', 'MS', -8, 4, 40, {move: 'arc', lead: 0.2, dur: 0.9, push: 1.05}),
    ],
  },

  // 3. Lenses — close-up on optical glasses, Stratton puts them on
  {
    name: 'lenses',
    why: 'close-up of the optical lenses, then Stratton wears them',
    keys: [
      K(R.lenses, 'prop:lenses', 'CU', 14, 3, 38, {push: 1.08, settle: [0.06, 0.3]}),
      K(T('lenses', 'wore'), 'arms:siffre', 'MCU', -12, 2, 38, {move: 'dolly', lead: 0.2, dur: 0.8, push: 1.06}),
    ],
  },

  // 4. Struggle — confused walking, reaching misses glass, falls over
  {
    name: 'struggle',
    why: 'side view: confused steps, missed reach for the glass, a fall',
    keys: [
      K(R.struggle, 'siffre', 'FS', 8, 9, 46, {push: 1.05}),
      K(T('struggle', 'nightmare'), 'arms:siffre', 'MCU', 10, 3, 38, {move: 'arc', lead: 0.25, dur: 1.0, push: 1.06}),
    ],
  },

  // 5. Adapting — calendar flips, movement gets smoother, cheer
  {
    name: 'adapting',
    why: 'calendar days flip; Siffre walks better, reaches the glass, cheers',
    keys: [
      K(R.adapting, 'siffre', 'FS', 4, 8, 46, {push: 1.06}),
      K(T('adapting', 'better'), 'arms:siffre', 'MS', -6, 4, 40, {move: 'arc', lead: 0.2, dur: 1.0, push: 1.05}),
    ],
  },

  // 6. Idea — back to normal room, thoughtful, point at brain, final look at camera
  {
    name: 'idea',
    why: 'normal room returns; thoughtful close-up, final hero look at camera',
    keys: [
      K(R.idea, 'siffre', 'FS', -6, 5, 44, {push: 1.07}),
      K(T('idea', 'brain'), 'siffre', 'CU', 12, 2, 36, {move: 'dolly', lead: 0.22, dur: 0.8, push: 1.06}),
    ],
  },
];

export const KICKS: Kick[] = [];

export const WHIPS: Whip[] = [];

export const FLASHES: Flash[] = [
  {t: R.scientist, a: 0.45},        // world flip flash
  {t: T('idea', 'brain'), a: 0.3},  // insight flash
];
