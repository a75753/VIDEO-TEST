// Sound effects for "Michel Siffre's 63-Day Cave Experiment": sparse (~1 per 2-3 s), 0.20-0.28 volume.
import {type Sfx, cue, cameraSfx, WHOOSH_LEAD} from '../../engine/audio/sfx_api';
import {T} from '../../engine/core/clock';
import {SHOT_REAL as R} from './timeline';

export const SFX: Sfx[] = [
  ...cameraSfx(),
  cue(R.hook + 0.08, 'thud', 'cave opens around Siffre in the dark', 0.25),
  cue(R.scientist - WHOOSH_LEAD, 'whoosh_soft', 'cut outside to the 1962 French Alps camp', 0.23),
  cue(T('scientist', 'Michel'), 'pop_soft', 'Siffre snaps into his presenting pose', 0.22),
  cue(R.why - WHOOSH_LEAD, 'swish', 'camera swings as Siffre poses the big question', 0.22),
  cue(T('enter', 'entered'), 'whoosh_soft', 'Siffre steps into the dark cave mouth', 0.24),
  cue(R.nosun + 0.06, 'pop', 'three crossed-out symbols pop behind Siffre', 0.25),
  cue(T('nosun', 'clocks'), 'tick', 'no clocks cue as Siffre shrugs', 0.22),
  cue(T('nosun', 'calendars'), 'buzz_wrong', 'no calendars cue as Siffre crosses his arms', 0.22),
  cue(R.days - WHOOSH_LEAD, 'whoosh_soft', 'disoriented time cut inside the cave', 0.22),
  cue(R.lamp + 0.05, 'ding', 'focus settles on the small glowing lamp', 0.23),
  cue(R.team_out - WHOOSH_LEAD, 'swish', 'cut outside to the expedition radio table', 0.22),
  cue(R.call + 0.1, 'click', 'field phone check-in inside the cave', 0.24),
  cue(R.strange + 0.08, 'riser', 'tension builds as something strange happens', 0.23),
  cue(R.clock + 0.05, 'chime_up', 'giant biological clock appears behind Siffre', 0.25),
  cue(T('clock', 'change'), 'tick', 'clock hands begin shifting faster', 0.24),
  cue(R.rhythm_in + 0.05, 'pop_soft', 'sleep rhythm wave chart appears', 0.23),
  cue(R.rhythm_out - WHOOSH_LEAD, 'whoosh_soft', 'quick cut back to the outside world', 0.22),
  cue(R.comeout + 0.45, 'chime_up', 'golden sunlight as Siffre exits the cave after 63 days', 0.26),
  cue(R.date + 0.05, 'stamp', 'September 14 calendar board revealed', 0.25),
  cue(R.month + 0.06, 'chime_down', 'realization hits that nearly a month vanished', 0.24),
  cue(R.science + 0.08, 'pop_soft', 'biological clock and wave board appear at camp', 0.22),
  cue(T('ending', 'clock'), 'ding', 'final beat on the body clock of its own', 0.26),
];
