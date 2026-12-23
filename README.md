# <img src="img/stars.svg" width="40" alt=""> Moon-Free Nights

Find the darkest nights to go stargazing. Type in a spot, and this small page shows how many hours each Saturday night is truly dark, with the sun well down and the moon out of the way. It also shows when the Milky Way's bright core is up.

**Why the moon matters:** a bright moon washes out faint stars the same way town lights do. You can drive hours to a dark campground, land on a full moon and barely see the Milky Way. The moon's timing shifts every month, so the good weekends move around. This finds them for you.

It's the same math behind the [stargazing calendar on Wildgoer](https://wildgoer.com/stars/), where you can pick a state or city instead of typing coordinates.

## <img src="img/moon.svg" width="26" alt=""> Best Saturdays of 2027 in Death Valley

| Moon | Saturday | Dark Hours | Moon Lit | Milky Way Core Up |
|---|---|---:|---:|---|
| <img src="img/moons/01.svg" width="24" alt="Moon 6% lit"> | January 9 | 11.0 | 6% | No |
| <img src="img/moons/02.svg" width="24" alt="Moon 0% lit"> | February 6 | 10.5 | 0% | No |
| <img src="img/moons/03.svg" width="24" alt="Moon 1% lit"> | March 6 | 9.5 | 1% | 1.3 hours |
| <img src="img/moons/04.svg" width="24" alt="Moon 8% lit"> | April 3 | 8.3 | 8% | 2.5 hours |
| <img src="img/moons/05.svg" width="24" alt="Moon 10% lit"> | May 8 | 6.7 | 10% | 3.8 hours |
| <img src="img/moons/06.svg" width="24" alt="Moon 3% lit"> | June 5 | 5.7 | 3% | 5.2 hours |
| <img src="img/moons/07.svg" width="24" alt="Moon 2% lit"> | July 31 | 6.5 | 2% | 3.5 hours |
| <img src="img/moons/08.svg" width="24" alt="Moon 8% lit"> | August 28 | 7.8 | 8% | 2.3 hours |
| <img src="img/moons/09.svg" width="24" alt="Moon 26% lit"> | September 4 | 7.5 | 26% | 1.3 hours |
| <img src="img/moons/10.svg" width="24" alt="Moon 4% lit"> | October 30 | 10.3 | 4% | No |
| <img src="img/moons/11.svg" width="24" alt="Moon 0% lit"> | November 27 | 11.0 | 0% | No |
| <img src="img/moons/12.svg" width="24" alt="Moon 2% lit"> | December 25 | 11.2 | 2% | No |

Worked out with this code for 36.5, -117.1. It's the Saturday with the most dark hours in each month. Other places in the lower 48 will be close, though not exact.

**How to read it:** more dark hours is better, and less moon is better. If you want the bright, photogenic part of the Milky Way, pick a night with a time in the last column. That's roughly March through September. Winter nights are longer, with sharp stars and Orion, but the core stays below the horizon.

## <img src="img/lantern.svg" width="26" alt=""> Try It

1. Download this repository and unzip it.
2. Open `index.html` in your browser.

There's nothing to install, and it works with no internet connection.

## <img src="img/search.svg" width="26" alt=""> Nothing You Type Is Sent Anywhere

The page makes no network requests beyond its own files. You can check: turn off your internet and use it, or open your browser's network panel and watch. The page's security policy also blocks connections to any other site.

## <img src="img/compass.svg" width="26" alt=""> How It Decides a Night Is Dark

| | Check | Rule |
|---|---|---|
| <img src="img/lantern.svg" width="20" alt=""> | Sun | At least 18 degrees below the horizon |
| <img src="img/moon.svg" width="20" alt=""> | Moon | Below the horizon, or less than 10% lit |
| <img src="img/stars.svg" width="20" alt=""> | Milky Way core | At least 10 degrees up for half an hour or more |

It checks every 10 minutes through the night and keeps the longest dark stretch. Anything under an hour counts as no dark window.

## <img src="img/table.svg" width="26" alt=""> Files

| | File | What It Does |
|---|---|---|
| <img src="img/stars.svg" width="20" alt=""> | [moonfree.js](moonfree.js) | The math, with no dependencies besides SunCalc |
| <img src="img/tent.svg" width="20" alt=""> | [index.html](index.html) and [page.js](page.js) | The page you open |
| <img src="img/search.svg" width="20" alt=""> | [test.js](test.js) | Checks a known new moon and full moon: `node test.js` |
| <img src="img/moon.svg" width="20" alt=""> | [vendor/suncalc.js](vendor/suncalc.js) | Sun and moon positions, by Vladimir Agafonkin |

## Use It in Your Own Code

```js
globalThis.SunCalc = require('./vendor/suncalc.js');
require('./moonfree.js');

// Around noon in the West on that date, then latitude and longitude
const n = MoonFree.night(new Date(Date.UTC(2027, 5, 5, 19)), 36.5, -117.1);
console.log(n.dark, n.moon, n.core);
```

`dark` is the longest dark stretch (start, end and hours), `moon` is how much of the moon is lit from 0 to 1, and `core` is when the Milky Way's core is up. `dark` is empty when there's no window.

## <img src="img/binoc.svg" width="26" alt=""> What It Can't See

It doesn't know about clouds, hills, trees or town lights. Times are good to about 10 minutes. In the far north, summer nights may never get fully dark, and the page will say 0 hours.

## <img src="img/ticket.svg" width="26" alt=""> License

[MIT](LICENSE). Use it however you like. A link to [Wildgoer](https://wildgoer.com/) is appreciated but not required. SunCalc keeps [its own license](vendor/SUNCALC-LICENSE).

## <img src="img/heart.svg" width="26" alt=""> Something Off?

Open an issue with the place, the date and what you expected, or use the [contact page](https://wildgoer.com/contact/).
