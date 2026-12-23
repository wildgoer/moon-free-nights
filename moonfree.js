// Moon-Free Nights: finds the darkest hours of a night. Needs SunCalc (vendor/suncalc.js).
// MIT License. Copyright 2026 Wildgoer (https://wildgoer.com/)
(function (root) {
  const S = () => root.SunCalc, STEP = 6e5, HOUR = 36e5, DAY = 864e5;

  // Longest stretch between astronomical dusk and dawn with the moon below the horizon, or less than 10% lit.
  // Returns [start, end, hours], or null when there is less than one dark hour.
  function darkWindow(date, lat, lon) {
    const dusk = S().getTimes(date, lat, lon).night, dawn = S().getTimes(new Date(+date + DAY), lat, lon).nightEnd;
    if (!dusk || !dawn || isNaN(dusk) || isNaN(dawn) || dawn <= dusk) return null;
    let best = null, run = null;
    for (let t = +dusk; t <= +dawn; t += STEP) {
      const at = new Date(t);
      const dark = S().getMoonIllumination(at).fraction < 0.1 || S().getMoonPosition(at, lat, lon).altitude < 0;
      if (!dark) { run = null; continue; }
      if (!run) run = [t, t];
      run[1] = t;
      if (!best || run[1] - run[0] > best[1] - best[0]) best = [...run];
    }
    return best && best[1] - best[0] >= HOUR ? [new Date(best[0]), new Date(best[1]), (best[1] - best[0]) / HOUR] : null;
  }

  // Height of the Milky Way's core above the horizon, in degrees, from sidereal time.
  function coreAltitude(time, lat, lon) {
    const rad = Math.PI / 180, jd = +time / DAY + 2440587.5, gmst = (280.46061837 + 360.98564736629 * (jd - 2451545)) % 360;
    const ha = (gmst + lon - 266.4) * rad, f = lat * rad, d = -29 * rad;
    return Math.asin(Math.sin(f) * Math.sin(d) + Math.cos(f) * Math.cos(d) * Math.cos(ha)) / rad;
  }

  // One night: { date, dark, moon (0 to 1, how much is lit), core: [start, end] or null }.
  function night(date, lat, lon) {
    const dark = darkWindow(date, lat, lon), moon = S().getMoonIllumination(new Date(+date + 12 * HOUR)).fraction;
    let core = null;
    if (dark) for (let t = +dark[0]; t <= +dark[1]; t += STEP) if (coreAltitude(new Date(t), lat, lon) >= 10) { core = core || [t, t]; core[1] = t; }
    return { date, dark, moon, core: core && core[1] - core[0] >= HOUR / 2 ? core.map(t => new Date(t)) : null };
  }

  root.MoonFree = { darkWindow, coreAltitude, night };
})(typeof window !== 'undefined' ? window : globalThis);
