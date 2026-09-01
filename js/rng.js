/* Seeded random number generator.
 *
 * Why this exists: every worksheet stores its seed. Re-opening a saved
 * worksheet reproduces it letter-for-letter (a teacher who prints 24 copies
 * and needs a 25th gets the *same* sheet), while "New seed" produces a
 * genuinely different sheet from the same word list.
 */

function makeRng(seed) {
  // mulberry32 - small, fast, good enough for shuffling worksheets.
  let a = seed >>> 0;
  const next = function () {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };

  return {
    float: next,
    int: function (maxExclusive) {
      return Math.floor(next() * maxExclusive);
    },
    pick: function (arr) {
      return arr[Math.floor(next() * arr.length)];
    },
    shuffle: function (arr) {
      const out = arr.slice();
      for (let i = out.length - 1; i > 0; i--) {
        const j = Math.floor(next() * (i + 1));
        const tmp = out[i];
        out[i] = out[j];
        out[j] = tmp;
      }
      return out;
    },
    sample: function (arr, n) {
      return this.shuffle(arr).slice(0, Math.min(n, arr.length));
    }
  };
}

// Turn a human-typed seed ("3B-monday") into a number, so teachers can use
// memorable seeds instead of opaque integers.
function seedFromString(str) {
  let h = 2166136261 >>> 0;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}
