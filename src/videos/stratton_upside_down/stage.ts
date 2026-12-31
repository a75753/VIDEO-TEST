// Staging for "George Stratton's Upside-Down World (1896)" — 6 beats, ~63 s at 30 fps.
// Room centred at (0, 0, 0); flipped = room rotated 180 deg around X (upside down).
import {TOTAL, shotAt, ease, pop, W, type V3} from '../../engine/core/clock';
import {autoGaze} from '../../engine/core/staging';
import {PersonP, seq} from '../../engine/chars/rig';
import type {CarP, MeterP} from '../../engine/kits/downtown/street';
import type {CartP} from '../../engine/kits/grocery/store';
export {TOTAL, shotAt};

export type StrattonThings = {
  flipped?: boolean;
  showLenses?: boolean;
  showCalendar?: boolean;
  showGlass?: boolean;
  calendarYear?: string;
  reachMiss?: number;
  fall?: number;
  adaptLevel?: number;
};

export type Stage = {
  people: PersonP[];
  carts: CartP[];
  extra: string[];
  cars: CarP[];
  meters: MeterP[];
  things: StrattonThings;
  clock: number;
  nStoryCars: number;
};

const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

export function stage(f: number): Stage {
  const s = shotAt(f);
  const lf = s.lf;
  const th: StrattonThings = {flipped: false, adaptLevel: 0};
  let clockH = 9.0;
  const P: PersonP[] = [];

  switch (s.name) {
    // 1. HOOK (0.00 - ~6.9s): Normal bedroom, Siffre-like character wakes up, camera moves to window, then FLIP 180
    case 'hook': {
      const fUp = Math.max(28, W('hook', 'upside'));
      th.flipped = lf > fUp;
      P.push({
        who: 'siffre',
        p: [-0.3, 0, 0.6],
        ...seq(lf, [[0, 'idle', 'tired'], [fUp, 'idle', 'surprised']]),
        gaze: 'cam',
      });
      break;
    }

    // 2. SCIENTIST (~6.9 - 17s): Upside-down room, Stratton + 1896 calendar
    case 'scientist': {
      th.flipped = true;
      th.showCalendar = true;
      th.calendarYear = '1896';
      const fDecided = Math.max(22, W('scientist', 'decided'));
      P.push({
        who: 'siffre',
        p: [-0.4, 0, 0.6],
        ...seq(lf, [[0, 'present', 'neutral'], [fDecided, 'present', 'proud'], [65, 'present', 'smirk']]),
        gaze: 'cam',
      });
      break;
    }

    // 3. LENSES (~17 - 27s): Close-up of optical glasses, Stratton puts them on
    case 'lenses': {
      th.showLenses = true;
      const fWore = Math.max(20, W('lenses', 'wore'));
      P.push({
        who: 'siffre',
        p: [-5.0, 0, 3.0],
        ...seq(lf, [[0, 'idle', 'happy'], [fWore, 'idle', 'neutral']]),
        gaze: [0, 0.9, -1.2],
      });
      break;
    }

    // 4. STRUGGLE (~27 - 39s): Walking confused, reaching for glass missing, falling
    case 'struggle': {
      th.flipped = true;
      th.showGlass = true;
      const fConfusing = Math.max(18, W('struggle', 'confusing'));
      const fNightmare = Math.max(42, W('struggle', 'nightmare'));
      const fWrong = Math.max(68, W('struggle', 'wrong'));
      th.reachMiss = lf > fNightmare ? 1 : 0;
      th.fall = lf > fWrong ? 1 : 0;
      P.push({
        who: 'siffre',
        p: [0.0, 0, 1.8],
        ...seq(lf, [[0, 'walk', 'worried'], [fConfusing, 'walk', 'surprised'], [fNightmare, 'walk', 'sad'], [fWrong, 'tiredWalk', 'tired']]),
        dir: -1,
        view: 'side',
        pace: 0.85,
        gaze: 'cam',
      });
      break;
    }

    // 5. ADAPTING (~39 - 51s): Calendar flipping days, getting better
    case 'adapting': {
      th.flipped = true;
      th.showCalendar = true;
      th.calendarYear = '1896+';
      th.adaptLevel = Math.min(1, lf / 45);
      const fPractice = Math.max(30, W('adapting', 'practice'));
      const fBetter = Math.max(52, W('adapting', 'better'));
      P.push({
        who: 'siffre',
        p: [-0.3, 0, 0.5],
        ...seq(lf, [[0, 'walk', 'tired'], [fPractice, 'walk', 'neutral'], [fBetter, 'walk', 'happy']]),
        dir: 1,
        view: 'side',
        pace: 1.0,
        gaze: 'cam',
      });
      break;
    }

    // 6. IDEA (~51 - 63.3s): Back to normal room, thoughtful, looking at camera
    case 'idea': {
      th.flipped = false;
      th.showCalendar = true;
      th.calendarYear = 'NOW';
      const fWorld = Math.max(28, W('idea', 'world'));
      const fBrain = Math.max(45, W('idea', 'brain'));
      P.push({
        who: 'siffre',
        p: [-0.2, 0, 0.6],
        ...seq(lf, [[0, 'idle', 'neutral'], [fWorld, 'idle', 'proud'], [fBrain, 'idle', 'happy']]),
        pointUp: true,
        gaze: 'cam',
      });
      break;
    }
  }

  autoGaze(P, []);
  return {
    people: P,
    carts: [],
    extra: [],
    cars: [],
    meters: [],
    things: th,
    clock: clockH,
    nStoryCars: 0,
  };
}
