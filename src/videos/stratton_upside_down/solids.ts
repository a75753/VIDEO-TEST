// Solids for Stratton story: bedroom & room furniture for LOGIC/FLOOR/OCCL checks.
type Box = [number, number, number, number, number, number, string];

export const FLOOR_SOLIDS: Box[] = [
  // Bedroom interior (centred around 0,0,0) - walls pushed back so camera never enters them
  [-12.0, -10.0, 0, 3.0, -12.0, 16.0, 'bedroom wall L'],
  [10.0, 12.0, 0, 3.0, -12.0, 16.0, 'bedroom wall R'],
  [-12.0, 12.0, 0, 3.0, -12.0, -10.0, 'bedroom wall back'],
  [-12.0, 12.0, 0, 3.0, 14.0, 16.0, 'bedroom wall front'],
  [-3.2, -1.8, 0, 0.5, -4.0, -2.2, 'bed'],
  [-2.0, -0.6, 0, 0.45, -1.0, 0.6, 'nightstand L'],
  [0.6, 2.0, 0, 0.45, 2.6, 3.8, 'nightstand R'],
  [-1.2, -0.2, 0, 0.72, -1.0, 0.2, 'bedside lamp table'],
  [2.4, 3.6, 0, 0.3, -1.5, -0.3, 'glass of water'],
];

export const SOLIDS: Box[] = [
  ...FLOOR_SOLIDS,
  [-12.0, 12.0, 2.6, 4.2, -12.0, 16.0, 'bedroom ceiling'],
];

export const LOGIC_SOLIDS: Box[] = FLOOR_SOLIDS;

export const GATE_WAIVERS: {key: string; kind: string; why: string}[] = [];
