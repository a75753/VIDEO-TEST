// Sound effects for "George Stratton's Upside-Down World (1896)": sparse (~1 per 2-3 s), 0.20-0.28 volume.
import {type Sfx, cue, cameraSfx, WHOOSH_LEAD} from '../../engine/audio/sfx_api';
import {T} from '../../engine/core/clock';
import {SHOT_REAL as R} from './timeline';

export const SFX: Sfx[] = [
  ...cameraSfx(),
  cue(R.hook + 0.1, 'thud', 'world flips upside down on the cut', 0.26),
  cue(T('scientist', 'Stratton'), 'pop_soft', 'Stratton presents himself', 0.22),
  cue(R.lenses - WHOOSH_LEAD, 'swish', 'close-up on the optical lenses', 0.22),
  cue(T('lenses', 'wore'), 'click', 'lenses go onto Stratton\'s eyes', 0.24),
  cue(R.struggle + 0.08, 'whoosh_soft', 'disoriented movement inside upside-down room', 0.22),
  cue(T('struggle', 'nightmare'), 'pop_soft', 'reach for the glass misses', 0.24),
  cue(T('struggle', 'wrong'), 'thud', 'Siffre loses balance and falls', 0.25),
  cue(R.adapting + 0.05, 'pop_soft', 'calendar day flips forward', 0.23),
  cue(T('adapting', 'practice'), 'ding', 'movement gets smoother', 0.23),
  cue(T('adapting', 'better'), 'chime_up', 'Siffre succeeds and cheers', 0.25),
  cue(R.idea - WHOOSH_LEAD, 'whoosh_soft', 'back to the normal room', 0.22),
  cue(T('idea', 'world'), 'pop_soft', 'insight about the brain', 0.22),
];
