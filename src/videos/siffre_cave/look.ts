// Light story for "Michel Siffre's 63-Day Cave Experiment":
//   - cave interior shots use 'workshop' + INTERIOR practical warm lamp + cool cave bounce
//   - outdoor Alpine expedition camp uses crisp 'day' and warm 'golden' hour for the emergence & ending
import type {Tod} from '../../engine/look/look';
import {SHOT_REAL as R} from './timeline';

export const STORE_FX = false;

export const TOD: [number, Tod][] = [
  [0, 'workshop'],
  [R.scientist, 'day'],
  [R.nosun, 'workshop'],
  [R.team_out, 'day'],
  [R.call, 'workshop'],
  [R.rhythm_out, 'day'],
  [R.comeout, 'golden'],
];

export const INTERIOR = {
  shots: ['hook', 'nosun', 'days', 'lamp', 'team_in', 'call', 'strange', 'clock', 'rhythm_in'],
  centre: [0, -0.4] as [number, number],
  pool: [0.25, 0.4, -0.35] as [number, number, number],
  lamp: [1.15, 2.35, -0.35] as [number, number, number],
  lampPt: [1.15, 1.28, -0.35] as [number, number, number],
  cool: [-3.2, 2.4, 2.2] as [number, number, number],
  warm: [1.15, 1.85, -0.35] as [number, number, number],
};

export const MOOD = (_f: number) => 0;
