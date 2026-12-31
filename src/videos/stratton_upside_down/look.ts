// Light story for "George Stratton's Upside-Down World (1896)":
//   - normal room (day) -> upside-down world (day, flipped) -> back to normal
import type {Tod} from '../../engine/look/look';
import {SHOT_REAL as R} from './timeline';

export const STORE_FX = false;

export const TOD: [number, Tod][] = [
  [0, 'day'],
];

export const INTERIOR = {
  shots: ['hook', 'scientist', 'lenses', 'struggle', 'adapting'],
  centre: [0, -0.2] as [number, number],
  pool: [0.2, 0.4, -0.35] as [number, number, number],
  lamp: [1.1, 2.3, -0.35] as [number, number, number],
  lampPt: [1.1, 1.25, -0.35] as [number, number, number],
  cool: [-3.2, 2.4, 2.2] as [number, number, number],
  warm: [1.1, 1.85, -0.35] as [number, number, number],
};

export const MOOD = (_f: number) => 0;
