// Run with: node test.js
const assert = require('assert');
globalThis.SunCalc = require('./vendor/suncalc.js');
require('./moonfree.js');
const { night, coreAltitude } = globalThis.MoonFree;
// Death Valley area. New moon: Aug 12, 2026 (also a total solar eclipse). Full moon: Aug 28, 2026.
const dark = night(new Date(Date.UTC(2026, 7, 12, 19)), 36.5, -117.1), full = night(new Date(Date.UTC(2026, 7, 27, 19)), 36.5, -117.1);
assert(dark.moon < 0.05 && dark.dark[2] > 6 && dark.core, 'new moon night is long, dark and shows the core');
assert(full.moon > 0.95 && !full.dark, 'full moon night has no dark window');
assert(Math.max(...Array.from({ length: 144 }, (_, i) => coreAltitude(Date.UTC(2026, 6, 1) + i * 6e5, 36.5, -117.1))) < 25, 'core never climbs above about 24.5 degrees at this latitude');
console.log('All checks passed.');
