// The host owns a single Blood value and a clock. The state is read-only
// between calls except when copying in a saved snapshot before validation.
import { fields, words } from './layout.js'

export const Phase = Object.freeze({ BENCH:0, DUEL:1, CALL:2, SONG:3, WON:4, LOST:5 })
export const Gesture = Object.freeze({ HAMMER:1, SWEEP:2, PAIR:3, SEAL:4, SONG:5 })
export const Signal = Object.freeze({
  PERFECT:1, CATCH:2, STEP:3, RIPOSTE:4, TAP:5, HURT:6, DODGE:7, EARLY:8,
  WRONG:9, MOVE:10, PAIR:11, WARD:12, NOTE:13, AGAIN:14, JAM:15
})

export async function simulation(bytes) {
  const { instance } = await WebAssembly.instantiate(bytes)
  const wasm = instance.exports
  wasm.__wasm_call_ctors?.()
  const size = words * 4
  const ptr = wasm.blood_alloc(size, 16)
  if (!ptr) throw new Error('The clock could not allocate a score.')
  // No allocations are performed after init, including during combat.
  const data = new Int32Array(wasm.memory.buffer, ptr, words)
  const state = {}
  for (const [key, at] of Object.entries(fields)) {
    if (Array.isArray(at)) {
      state[key] = data.subarray(at[0], at[0] + at[1])
    } else {
      Object.defineProperty(state, key, {get: () => data[at], enumerable:true})
    }
  }
  wasm.debt_init(ptr)
  const game = {
    state,
    serialize: () => Array.from(data),
    restore(values) {
      // New systems append to the layout. Earlier v1 saves lack one or more
      // trailing sections for the festival, inlays and scorebook.
      if (!Array.isArray(values) || !values.every(n=>Number.isInteger(n)&&n>=-2147483648&&n<=2147483647)) return false
      if ([fields.festival,fields.inlaid[0],fields.pages[0]].includes(values.length)) values=values.concat(Array(words-values.length).fill(0))
      if (values.length!==words) return false
      data.set(values)
      return !!wasm.debt_restore(ptr)
    },
    close: () => wasm.blood_free(ptr, size),
    procession: wasm.debt_procession,
    inlayBonus: wasm.debt_inlay_bonus,
    script: wasm.debt_script,
    tempo: wasm.debt_tempo,
    refrain: wasm.debt_refrain,
  }
  for (const name of ['init','festival','vote','inlay','inlay_price','answer_at','write_score','read_score',
    'options','window','districts','tune','needed','bonus','accent','opener','count','rate','work',
    'cast','price','engrave','charter','night','forecast','mask','power','arrange','bench','start','tick','input','song']) {
    const fn = wasm['debt_' + name]
    if (!fn) throw new Error('Unknown Blood entry ' + name)
    game[name] = (...args) => fn(ptr, ...args)
  }
  return game
}
