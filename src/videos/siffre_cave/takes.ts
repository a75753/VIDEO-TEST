// Camera takes for "Michel Siffre's 63-Day Cave Experiment".
// One continuous take per beat (or cut whenever switching between cave interior and Alpine camp).
import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {T} from '../../engine/core/clock';
import {SHOT_REAL as R} from './timeline';

export const PROPS: Props = {
  lamp: [[1.15, 1.05, -0.35], [0.42, 0.55, 0.42]],
  noIcons: [[0.05, 2.02, -0.65], [1.35, 0.65, 0.25]],
  caveClock: [[0.15, 2.02, -1.85], [0.95, 0.95, 0.25]],
  caveWave: [[0.15, 1.88, -1.9], [1.0, 0.72, 0.25]],
  septBoard: [[52.2, 1.48, 1.4], [0.75, 0.85, 0.25]],
  bothBoards: [[52.2, 1.48, 1.4], [1.35, 0.85, 0.3]],
  campClock: [[48.3, 2.15, -2.9], [0.95, 0.95, 0.25]],
};

export const TAKES: Take[] = [
  // 1. Hook — dark cave, fast push into Siffre on "63 days"
  {
    name: 'hook',
    why: 'dramatic opening inside the cave, push in on Siffre as 63 days hits',
    keys: [
      K(R.hook, 'siffre', 'FS', 14, 4, 44, {push: 1.08, settle: [0.08, 0.35]}),
      K(T('hook', '63'), 'arms:siffre', 'MCU', -10, 2, 40, {move: 'dolly', lead: 0.22, dur: 0.7, push: 1.06}),
    ],
  },

  // 2. Scientist — crisp Alpine camp establishing with Siffre & colleague
  {
    name: 'scientist',
    why: 'cut outside to the 1962 French Alps camp, push in on Siffre',
    keys: [
      K(R.scientist, ['siffre', 'crew1'], 'FS', 12, 8, 44, {push: 1.04}),
      K(T('scientist', 'Michel'), 'arms:siffre', 'MS', -8, 4, 40, {move: 'arc', lead: 0.2, dur: 0.9, push: 1.05}),
    ],
  },

  // 3. Why — wonder & curiosity framing
  {
    name: 'why',
    why: 'Siffre ponders the human body losing sense of time',
    keys: [
      K(R.why, 'arms:siffre', 'MS', 18, 4, 40, {push: 1.05}),
      K(T('why', 'human'), ['siffre', 'crew1'], 'FS', -14, 7, 42, {move: 'arc', lead: 0.25, dur: 0.85, push: 1.04}),
    ],
  },

  // 4. Enter — side-ish shot following Siffre into the dark cave mouth
  {
    name: 'enter',
    why: 'Siffre walks into the dark cave mouth in the Alps while crew1 waves',
    keys: [
      K(R.enter, ['siffre', 'crew1'], 'FS', 8, 9, 46, {push: 1.05}),
    ],
  },

  // 5. No sunlight, no clocks, no calendars — cave interior with the three red-slashed badges
  {
    name: 'nosun',
    why: 'hard cut back inside cave showing the three crossed-out symbols behind Siffre',
    keys: [
      K(R.nosun, ['siffre', 'prop:noIcons'], 'FS', 0, 5, 46, {push: 1.06}),
    ],
  },

  // 6. Days — lonely disoriented Siffre inside the cave
  {
    name: 'days',
    why: 'isolated wide-to-medium push on Siffre losing track of day and night',
    keys: [
      K(R.days, 'siffre', 'MS', -16, 4, 42, {push: 1.08}),
      K(T('days', 'afternoon'), 'siffre', 'MCU', 12, 3, 38, {move: 'arc', lead: 0.25, dur: 0.9, push: 1.06}),
    ],
  },

  // 7. Lamp — intimate frame of Siffre and the warm small lamp
  {
    name: 'lamp',
    why: 'two-subject framing of Siffre with the glowing expedition lamp',
    keys: [
      K(R.lamp, ['siffre', 'prop:lamp'], 'MS', 8, 5, 40, {push: 1.07}),
    ],
  },

  // 8. Team_in — quick cave beat calling out
  {
    name: 'team_in',
    why: 'short beat on Siffre at the cave field phone',
    keys: [
      K(R.team_in, 'siffre', 'MCU', -14, 3, 40, {push: 1.04}),
    ],
  },

  // 9. Team_out — outside radio table, crew keeps silent about time/date
  {
    name: 'team_out',
    why: 'cut outside to the team at the radio table keeping secrets',
    keys: [
      K(R.team_out, ['crew1', 'crew2'], 'FS', 6, 7, 42, {push: 1.05}),
    ],
  },

  // 10. Call — back in cave for his routine phone calls
  {
    name: 'call',
    why: 'Siffre reports waking, eating, and sleeping',
    keys: [
      K(R.call, 'arms:siffre', 'MS', -12, 4, 42, {push: 1.06}),
    ],
  },

  // 11. Strange — tension rises as days pass
  {
    name: 'strange',
    why: 'slow unsettling arc around Siffre as something strange happens',
    keys: [
      K(R.strange, 'siffre', 'MS', 20, 4, 40, {push: 1.08}),
      K(T('strange', 'strange'), 'siffre', 'CU', -10, 2, 38, {move: 'dolly', lead: 0.2, dur: 0.8, push: 1.05}),
    ],
  },

  // 12. Clock — giant biological clock appears behind Siffre
  {
    name: 'clock',
    why: 'reveal the giant spinning body clock behind Siffre',
    keys: [
      K(R.clock, ['siffre', 'prop:caveClock'], 'FS', -6, 6, 46, {push: 1.08}),
    ],
  },

  // 13. Rhythm_in — sleep rhythm wave board inside cave
  {
    name: 'rhythm_in',
    why: 'show the shifted cave sleep curve versus normal 24h cycle',
    keys: [
      K(R.rhythm_in, ['siffre', 'prop:caveWave'], 'FS', 5, 5, 46, {push: 1.06}),
    ],
  },

  // 14. Rhythm_out — crisp daylight outside world contrast
  {
    name: 'rhythm_out',
    why: 'quick contrast cut to the bright outside world',
    keys: [
      K(R.rhythm_out, ['crew1', 'crew2'], 'FS', -10, 8, 44, {push: 1.05}),
    ],
  },

  // 15. Comeout — golden hour emergence from the cave mouth
  {
    name: 'comeout',
    why: 'golden hour wide shot of Siffre stepping back into sunlight after 63 days',
    keys: [
      K(R.comeout, ['siffre', 'crew1', 'crew2'], 'FS', 4, 9, 46, {push: 1.06}),
    ],
  },

  // 16. Date — reveal September 14th calendar board
  {
    name: 'date',
    why: 'reveal the September 14 calendar board to Siffre and viewer',
    keys: [
      K(R.date, ['siffre', 'crew1', 'prop:septBoard'], 'FS', -18, 7, 46, {push: 1.06}),
    ],
  },

  // 17. Thought — August 20th pops in right next to Sept 14
  {
    name: 'thought',
    why: 'show both Sept 14 and Aug 20 boards behind stunned Siffre',
    keys: [
      K(R.thought, ['siffre', 'prop:bothBoards'], 'FS', -12, 6, 46, {push: 1.07}),
    ],
  },

  // 18. Month — tight reaction on Siffre having lost nearly a month
  {
    name: 'month',
    why: 'close reaction shot on Siffre realizing he lost nearly a month',
    keys: [
      K(R.month, 'siffre', 'CU', 8, 2, 38, {push: 1.07, settle: [0.06, 0.3]}),
    ],
  },

  // 19. Science — golden wide camp with biological clock & wave chart
  {
    name: 'science',
    why: 'warm explanatory camp shot showing the experiment legacy',
    keys: [
      K(R.science, ['siffre', 'crew1', 'crew2', 'prop:campClock'], 'FS', 8, 9, 46, {push: 1.05}),
      K(T('science', 'sleep'), ['siffre', 'crew1'], 'FS', -10, 7, 44, {move: 'arc', lead: 0.25, dur: 1.1, push: 1.06}),
    ],
  },

  // 20. Ending — triumphant hero shot beside the glowing body clock
  {
    name: 'ending',
    why: 'final hero frame: Siffre points at the internal clock of the body',
    keys: [
      K(R.ending, ['siffre', 'prop:campClock'], 'FS', 0, 5, 44, {push: 1.08}),
    ],
  },
];

export const KICKS: Kick[] = [
  {t: T('hook', '63'), a: 0.08, z: 0.015},
  {t: T('thought', 'August'), a: 0.09, z: 0.018},
];

export const WHIPS: Whip[] = [];

export const FLASHES: Flash[] = [
  {t: R.comeout, a: 0.45},
  {t: R.thought, a: 0.28},
];
