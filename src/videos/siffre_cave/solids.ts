// Solids for check_framing (CAMIN / OCCL) and check_logic (LOGIC), plus any accepted waivers.
type Box = [number, number, number, number, number, number, string];

// Floor-level obstacles (for person-solid LOGIC checks)
export const FLOOR_SOLIDS: Box[] = [
  // Cave interior walls & boulders (cavern open interior: X in [-5.8, 5.8], Z in [-5.0, 8.0])
  [-8.0, -5.8, 0, 6.0, -7.5, 9.5, 'cave wall L'],
  [5.8, 8.0, 0, 6.0, -7.5, 9.5, 'cave wall R'],
  [-7.5, 7.5, 0, 6.0, -7.5, -5.0, 'cave wall back'],
  [-7.5, 7.5, 0, 6.0, 8.0, 10.0, 'cave wall front'],
  [-4.9, -3.5, 0, 1.4, -4.4, -3.0, 'cave boulder L'],
  [3.4, 4.9, 0, 1.5, -4.2, -2.7, 'cave boulder R'],
  [0.72, 1.58, 0, 0.78, -0.74, -0.04, 'cave crate table'],
  [-2.35, -0.8, 0, 0.52, -2.05, -1.2, 'cave camp cot'],

  // Outside Alpine camp (X in [40, 64], Z in [-10, 10])
  // Cave entrance arch pillars (open archway at Z in [-1.5, 1.5] for X in [39.5, 42.3])
  [38.5, 42.3, 0, 4.8, -6.5, -1.55, 'cave mouth L'],
  [38.5, 42.3, 0, 4.8, 1.55, 6.5, 'cave mouth R'],
  [37.0, 39.5, 0, 6.0, -6.5, 6.5, 'mountain cliff back'],
  // Expedition tent & camp gear
  [49.6, 53.6, 0, 2.5, -5.2, -1.8, 'expedition tent'],
  [47.2, 48.8, 0, 0.85, -1.7, -0.7, 'camp radio table'],
  [52.12, 52.28, 0, 0.72, 1.28, 1.42, 'camp board stand'],
];

// Full 3D boxes including ceiling & cave-mouth lintel (for camera CAMIN / OCCL checks)
export const SOLIDS: Box[] = [
  ...FLOOR_SOLIDS,
  [-8.0, 8.0, 5.4, 7.2, -7.5, 10.0, 'cave ceiling'],
  [39.5, 42.3, 2.45, 5.5, -1.55, 1.55, 'cave mouth lintel'],
];

export const LOGIC_SOLIDS: Box[] = FLOOR_SOLIDS;

export const GATE_WAIVERS: {key: string; kind: string; why: string}[] = [];
