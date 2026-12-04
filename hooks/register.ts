import type { Register } from 'claude-code'

const THINKING = [
  'Dimag laga raha hoon',
  'Soch raha hoon bhai',
  'Ruko zara, sabar karo',
  'Chai pe charcha',
  'Gyaan baant raha hoon',
  'Thoda ruk, abhi batata hoon',
]

const WORKING = [
  'Jugaad kar raha hoon',
  'Bhai dhoondh raha hai',
  'Kaam chalu hai',
  'Setting kar raha hoon',
  'Mast kaam ho raha hai',
  'Ho jayega, tension mat le',
  'Bas 5 minute aur',
  'Pura system hila raha hoon',
]

const RESPONDING = [
  'Likh raha hoon bhai',
  'Gyaan type ho raha hai',
  'Bol raha hoon, sun',
]

const DONE = [
  'Ho gaya bhai',
  'Kaam tamaam',
  'Jugaad lag gaya',
  'Mission successful',
  'Paisa vasool',
]

const TIPS = [
  'Bhai, pehle test chala le, phir commit kar',
  'Kuch bhi karne se pehle ek chai pi le',
  'Jugaad temporary hai, refactor permanent hai',
  'Prod pe seedha mat chala bhai, aag lag jayegi',
  'Ye sab doglapan hai — read the error message first',
]

const PLACEHOLDERS = [
  'Bol bhai, kya karna hai?',
  'Haan bhai, bata kya scene hai',
  'Kya chahiye boss?',
]

// The engine samples one word per turn and redraws the spinner often, so derive
// the phrase from that word: stable within a turn, different across turns.
function pick(phrases: string[], seed: string): string {
  let hash = 0
  for (const character of seed) {
    hash = (hash * 31 + character.charCodeAt(0)) | 0
  }
  return phrases[Math.abs(hash) % phrases.length] ?? phrases[0] ?? ''
}

function phrasesForMode(mode: string): string[] {
  if (mode === 'thinking' || mode === 'requesting') return THINKING
  if (mode === 'responding') return RESPONDING
  return WORKING
}

export const register: Register = on => {
  on('ui.render', { component: 'Spinner' }, ($, e, next) =>
    next({
      ...e,
      props: { ...e.props, word: pick(phrasesForMode(e.props.mode), e.props.word + e.props.mode) },
    }),
  )

  on('ui.render', { component: 'TurnDuration' }, ($, e, next) =>
    next({ ...e, props: { ...e.props, word: pick(DONE, e.props.word + e.props.durationMs) } }),
  )

  on('ui.render', { component: 'Placeholder' }, ($, e, next) =>
    next({ ...e, props: { ...e.props, text: pick(PLACEHOLDERS, String(e.props.text ?? '')) } }),
  )

  let tipIndex = 0
  on('ui.tip', () => {
    const text = TIPS[tipIndex % TIPS.length] ?? ''
    tipIndex += 1
    return { id: `india-meme-${tipIndex}`, text, label: 'Bhai ki salah' }
  })
}
