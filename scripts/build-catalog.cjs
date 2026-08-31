const fs = require('fs');
const path = require('path');

// Mulberry32 Deterministic PRNG
function createPRNG(seed) {
  let s = seed;
  return function() {
    s |= 0;
    s = s + 0x6D2B79F5 | 0;
    let t = Math.imul(s ^ s >>> 15, 1 | s);
    t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
    return ((t ^ t >>> 14) >>> 0) / 4294967296;
  };
}

const rng = createPRNG(421337);

function randChoice(arr) {
  return arr[Math.floor(rng() * arr.length)];
}

function randInt(min, max) {
  return Math.floor(rng() * (max - min + 1)) + min;
}

function randFloat(min, max, decimals = 1) {
  const val = min + rng() * (max - min);
  return Number(val.toFixed(decimals));
}

function randSample(arr, n) {
  const copy = [...arr];
  const result = [];
  const count = Math.min(n, copy.length);
  for (let i = 0; i < count; i++) {
    const idx = Math.floor(rng() * copy.length);
    result.push(copy.splice(idx, 1)[0]);
  }
  return result;
}

console.log('Building 10 Categories and 70+ Subcategories dataset...');
