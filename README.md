# Countdown · What happens on day 45?

I wanted one glance to tell me how long I had until a milestone. A timer that shows the day of the month can look right for a short wait and quietly wrap on a longer one.

The [date picker](src/App.js) starts at the next local New Year. [The clock](src/Countdown.js) supplies an interval to [`remaining`](src/duration.js). Dividing elapsed seconds by 86,400 keeps every full day, even across month boundaries.

| Time left | Expected fields |
|---|---|
| 45 days plus 3,723 seconds | `45d 01h 02m 03s` |
| One millisecond short of a day | `0d 23h 59m 59s` |
| One millisecond past the target | `0d 00h 00m 00s` |

The [Node test](duration.test.js) passed. It checks every field for the first and last cases and the hour field for the middle one. Each day here is exactly 24 elapsed hours, so two local midnights across a daylight saving change can be less or more than a day apart.

<details>
<summary>Test the timer and open the interface</summary>

With Node 18 or newer, test the arithmetic without installing React.

```sh
node --test duration.test.js
```

For the interface, run `npm ci` followed by `npm start`. Choose a target in the past, then one more than a month away. The browser interprets the selection in local time.

</details>

[Original design (archive)](https://github.com/thechenyuzhang/countdown/blob/8bddaa9783050ae9042686c6e5a48a40741ec3d6/README.md)
