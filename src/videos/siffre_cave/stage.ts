// Staging for "Michel Siffre's 63-Day Cave Experiment" (20 beats, ~61.6 s at 30 fps).
// Cave interior is around (0, 0, 0); Alpine expedition camp outside is around (48, 0, 0).
import {TOTAL, shotAt, ease, pop, W, type V3} from '../../engine/core/clock';
import {autoGaze} from '../../engine/core/staging';
import {PersonP, seq} from '../../engine/chars/rig';
import type {CarP, MeterP} from '../../engine/kits/downtown/street';
import type {CartP} from '../../engine/kits/grocery/store';
export {TOTAL, shotAt};

export type CaveThings = {
  showNoIcons?: boolean;
  noIconsPop?: number;
  showClock?: boolean;
  showWave?: boolean;
  showDaysSign?: boolean;
  showSept?: boolean;
  showAug?: boolean;
  showAlpsSign?: boolean;
  lampFlicker?: number;
};

export type Stage = {
  people: PersonP[];
  carts: CartP[];
  extra: string[];
  cars: CarP[];
  meters: MeterP[];
  things: CaveThings;
  clock: number;
  nStoryCars: number;
};

const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

export function stage(f: number): Stage {
  const s = shotAt(f);
  const lf = s.lf;
  const P: PersonP[] = [];
  const th: CaveThings = {lampFlicker: 1 + 0.04 * Math.sin(f * 0.27)};
  let clockH = 9.0;

  switch (s.name) {
    // 1. HOOK (0.00 - 3.19s): Inside the dark cave next to the small lamp — "This man locked himself inside a cave for 63 days."
    case 'hook': {
      const f63 = Math.max(12, W('hook', '63'));
      P.push({
        who: 'siffre',
        p: [-0.15, 0, 0.35],
        ...seq(lf, [[0, 'lookSide', 'worried'], [f63, 'shrug', 'shock']]),
        gaze: 'cam',
      });
      break;
    }

    // 2. SCIENTIST (3.19 - 8.15s): Outside at Alpine camp — "In 1962, a French scientist named Michel Siffre decided to conduct an unusual experiment."
    case 'scientist': {
      th.showAlpsSign = true;
      P.push({
        who: 'siffre',
        p: [47.2, 0, 0.6],
        ...seq(lf, [[0, 'present', 'happy'], [42, 'talk', 'proud'], [100, 'eureka', 'smirk']]),
        talk: true,
        gaze: 'cam',
      });
      P.push({
        who: 'crew1',
        p: [48.7, 0, 0.25],
        ...seq(lf, [[0, 'idle', 'neutral'], [65, 'lookSide', 'surprised']]),
        gaze: [47.2, 1.0, 0.6],
      });
      break;
    }

    // 3. WHY (8.15 - 11.81s): Outside camp — "He wanted to find out what would happen to the human body when it lost all sense of time."
    case 'why': {
      th.showAlpsSign = true;
      P.push({
        who: 'siffre',
        p: [47.3, 0, 0.6],
        ...seq(lf, [[0, 'think', 'neutral'], [52, 'point', 'surprised']]),
        pointUp: true,
        gaze: 'cam',
      });
      P.push({
        who: 'crew1',
        p: [48.8, 0, 0.3],
        ...seq(lf, [[0, 'cross', 'neutral'], [58, 'shrug', 'worried']]),
        gaze: [47.3, 1.0, 0.6],
      });
      break;
    }

    // 4. ENTER (11.81 - 14.23s): Walking into the dark Alpine cave mouth — "So he entered a dark cave deep in the Alps."
    case 'enter': {
      th.showAlpsSign = true;
      const u = ease(lf / Math.max(1, s.len - 6));
      const x = lerp(45.2, 42.3, u);
      const z = lerp(0.55, 0.05, u);
      P.push({
        who: 'siffre',
        p: [x, 0, z],
        act: 'walk',
        expr: 'proud',
        dir: -1,
        view: 'side',
        pace: 1.05,
      });
      P.push({
        who: 'crew1',
        p: [47.1, 0, 1.15],
        ...seq(lf, [[0, 'wave', 'happy'], [36, 'idle', 'worried']]),
        gaze: [x, 1.0, z],
      });
      break;
    }

    // 5. NOSUN (14.23 - 18.20s): Cave interior, crossed-out sun/clock/calendar icons pop in — "No sunlight. No clocks. No calendars."
    case 'nosun': {
      th.showNoIcons = true;
      th.noIconsPop = Math.max(0.01, pop(lf / 10));
      const fClocks = Math.max(18, W('nosun', 'clocks'));
      const fCal = Math.max(40, W('nosun', 'calendars'));
      P.push({
        who: 'siffre',
        p: [0.0, 0, 0.55],
        ...seq(lf, [[0, 'point', 'neutral'], [fClocks, 'shrug', 'worried'], [fCal, 'cross', 'sad']]),
        pointUp: true,
        gaze: 'cam',
      });
      break;
    }

    // 6. DAYS (18.20 - 22.25s): Cave interior, disoriented — "He had no way of knowing whether it was morning, afternoon, or even what day it was."
    case 'days': {
      const fAft = Math.max(20, W('days', 'afternoon'));
      const fDay = Math.max(45, W('days', 'day'));
      P.push({
        who: 'siffre',
        p: [-0.25, 0, 0.25],
        ...seq(lf, [[0, 'lookSide', 'worried'], [fAft, 'think', 'tired'], [fDay, 'slump', 'sad']]),
        sweat: lf > fAft,
        gaze: 'cam',
      });
      break;
    }

    // 7. LAMP (22.25 - 24.31s): Close on Siffre beside the small glowing lamp — "The only light came from a small lamp."
    case 'lamp': {
      th.lampFlicker = 1.05 + 0.09 * Math.sin(f * 0.45);
      P.push({
        who: 'siffre',
        p: [0.22, 0, -0.05],
        ...seq(lf, [[0, 'present', 'tired'], [26, 'idle', 'neutral']]),
        gaze: [1.15, 1.02, -0.35],
      });
      break;
    }

    // 8. TEAM_IN (24.31 - 25.06s): Cave side near field phone — "He could communicate with"
    case 'team_in': {
      P.push({
        who: 'siffre',
        p: [0.15, 0, 0.2],
        act: 'talk',
        expr: 'neutral',
        talk: true,
        gaze: [0.9, 0.9, -0.23],
      });
      break;
    }

    // 9. TEAM_OUT (25.06 - 27.98s): Camp radio table outside — "his team outside, but they never told him the time or date."
    case 'team_out': {
      const fNever = Math.max(12, W('team_out', 'never'));
      P.push({
        who: 'crew1',
        p: [47.35, 0, -0.1],
        ...seq(lf, [[0, 'talk', 'neutral'], [fNever, 'cross', 'smug']]),
        talk: lf < fNever,
        gaze: [48.0, 0.9, -1.2],
      });
      P.push({
        who: 'crew2',
        p: [48.85, 0, -0.15],
        ...seq(lf, [[0, 'idle', 'happy'], [fNever + 10, 'lookSide', 'smirk']]),
        gaze: [47.35, 1.0, -0.1],
      });
      break;
    }

    // 10. CALL (27.98 - 31.21s): Cave phone check-ins — "He simply called them whenever he woke up, ate, or went to sleep."
    case 'call': {
      const fAte = Math.max(20, W('call', 'ate'));
      const fSleep = Math.max(42, W('call', 'sleep'));
      P.push({
        who: 'siffre',
        p: [0.22, 0, 0.25],
        ...seq(lf, [[0, 'talk', 'happy'], [fAte, 'present', 'happy'], [fSleep, 'slump', 'tired']]),
        talk: lf < fSleep,
        gaze: [0.9, 0.92, -0.23],
      });
      break;
    }

    // 11. STRANGE (31.21 - 33.76s): Deep in the cave, time shifting — "As the days passed, something strange happened."
    case 'strange': {
      th.lampFlicker = 0.95 + 0.12 * Math.sin(f * 0.6);
      const fStrange = Math.max(16, W('strange', 'strange'));
      P.push({
        who: 'siffre',
        p: [-0.2, 0, 0.3],
        ...seq(lf, [[0, 'tired', 'tired'], [fStrange, 'lookSide', 'shock']]),
        sweat: true,
        gaze: 'cam',
      });
      break;
    }

    // 12. CLOCK (33.76 - 35.89s): Big biological clock appears behind Siffre and spins faster — "His internal clock began to change."
    case 'clock': {
      th.showClock = true;
      clockH = 9 + Math.pow(lf / 18, 1.45) * 1.4;
      P.push({
        who: 'siffre',
        p: [-0.05, 0, 0.45],
        ...seq(lf, [[0, 'point', 'surprised'], [22, 'shrug', 'shock']]),
        pointUp: true,
        gaze: [0.15, 2.02, -1.85],
      });
      break;
    }

    // 13. RHYTHM_IN (35.89 - 38.30s): Sleep rhythm wave board inside cave — "He started sleeping and waking according to a rhythm completely different"
    case 'rhythm_in': {
      th.showWave = true;
      P.push({
        who: 'siffre',
        p: [-0.15, 0, 0.45],
        ...seq(lf, [[0, 'present', 'worried'], [32, 'bounce', 'surprised']]),
        gaze: [0.15, 1.88, -1.9],
      });
      break;
    }

    // 14. RHYTHM_OUT (38.30 - 39.78s): Outside camp in crisp daylight — "from the outside world."
    case 'rhythm_out': {
      P.push({
        who: 'crew1',
        p: [47.2, 0, 0.5],
        act: 'present',
        expr: 'happy',
        gaze: 'cam',
      });
      P.push({
        who: 'crew2',
        p: [48.7, 0, 0.4],
        act: 'idle',
        expr: 'smirk',
        gaze: [47.2, 1.0, 0.5],
      });
      break;
    }

    // 15. COMEOUT (39.78 - 43.31s): Golden hour emergence from the cave mouth — "After 63 days, his team finally told him it was time to come out."
    case 'comeout': {
      th.showDaysSign = true;
      const u = ease(lf / Math.max(1, s.len - 18));
      const sx = lerp(42.3, 45.8, u);
      P.push({
        who: 'siffre',
        p: [sx, 0, 0.25],
        ...seq(lf, [[0, 'tiredWalk', 'tired'], [Math.max(40, s.len - 22), 'cheer', 'happy']]),
        dir: 1,
        view: lf < s.len - 22 ? 'side' : 'front',
        pace: 0.9,
      });
      P.push({
        who: 'crew1',
        p: [47.7, 0, 0.7],
        ...seq(lf, [[0, 'wave', 'happy'], [55, 'cheer', 'grin']]),
        gaze: [sx, 1.0, 0.25],
      });
      P.push({
        who: 'crew2',
        p: [49.1, 0, 0.4],
        ...seq(lf, [[0, 'idle', 'happy'], [55, 'present', 'proud']]),
        gaze: [sx, 1.0, 0.25],
      });
      break;
    }

    // 16. DATE (43.31 - 45.18s): Reveal September 14 board — "The date was September 14th."
    case 'date': {
      th.showSept = true;
      P.push({
        who: 'crew1',
        p: [49.8, 0, 1.15],
        ...seq(lf, [[0, 'present', 'proud'], [22, 'point', 'happy']]),
        gaze: [52.2, 1.48, 1.4],
      });
      P.push({
        who: 'siffre',
        p: [48.1, 0, 1.25],
        act: 'idle',
        expr: 'surprised',
        gaze: [52.2, 1.48, 1.4],
      });
      break;
    }

    // 17. THOUGHT (45.18 - 47.54s): August 20 pops up beside Sept 14 — "But Siffre thought it was still August 20th."
    case 'thought': {
      th.showSept = true;
      th.showAug = true;
      P.push({
        who: 'siffre',
        p: [48.3, 0, 1.2],
        ...seq(lf, [[0, 'shrug', 'shock'], [28, 'think', 'worried']]),
        sweat: true,
        gaze: 'cam',
      });
      P.push({
        who: 'crew1',
        p: [49.8, 0, 1.1],
        act: 'cross',
        expr: 'smirk',
        gaze: [48.3, 1.0, 1.2],
      });
      break;
    }

    // 18. MONTH (47.54 - 50.50s): Close on Siffre stunned — "He had lost track of nearly a month without even realizing it."
    case 'month': {
      th.showSept = true;
      th.showAug = true;
      P.push({
        who: 'siffre',
        p: [48.3, 0, 1.25],
        ...seq(lf, [[0, 'slump', 'shock'], [32, 'lookSide', 'sad']]),
        sweat: true,
        gaze: 'cam',
      });
      break;
    }

    // 19. SCIENCE (50.50 - 57.41s): Golden camp with bio clock & wave board — "His experiment helped scientists better understand..."
    case 'science': {
      th.showClock = true;
      th.showWave = true;
      clockH = 12 + lf / 22;
      const fSleep = Math.max(40, W('science', 'sleep'));
      P.push({
        who: 'siffre',
        p: [47.4, 0, 0.7],
        ...seq(lf, [[0, 'present', 'proud'], [fSleep, 'talk', 'happy']]),
        talk: lf >= fSleep,
        gaze: 'cam',
      });
      P.push({
        who: 'crew1',
        p: [49.0, 0, 0.55],
        ...seq(lf, [[0, 'think', 'happy'], [fSleep, 'point', 'proud']]),
        gaze: [48.3, 2.15, -2.9],
      });
      P.push({
        who: 'crew2',
        p: [50.25, 0, 0.85],
        ...seq(lf, [[0, 'idle', 'neutral'], [fSleep + 15, 'eureka', 'happy']]),
        gaze: [51.0, 1.85, -1.9],
      });
      break;
    }

    // 20. ENDING (57.41 - 61.63s): Warm hero shot beside the glowing body clock — "Because even when you lose track of time... Your body still has a clock of its own."
    case 'ending': {
      th.showClock = true;
      clockH = 3 + lf / 16;
      const fOwn = Math.max(30, W('ending', 'clock'));
      P.push({
        who: 'siffre',
        p: [48.2, 0, 0.65],
        ...seq(lf, [[0, 'proud', 'happy'], [fOwn, 'point', 'grin']]),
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
