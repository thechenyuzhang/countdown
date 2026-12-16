# Countdown • One event in local time

Choose a date and time to see the remaining days, hours, minutes and seconds. The initial target is the next local New Year, and expired events stay at zero.

## How it works

[The date picker](src/App.js) feeds [the clock](src/Countdown.js). [Duration arithmetic](src/duration.js) converts elapsed seconds directly into display fields, keeping a 45-day interval intact across calendar months.

Run `npm ci` and `npm start` for the React interface. Try tomorrow, a date more than a month away and a past event. The independent timer test needs only Node 18 or newer.

## Offline check

```sh
node --test duration.test.js
```

## Results and limits

The local test passed for 45 days plus 01:02:03, the boundary below 24 hours and a negative duration. The tests isolate elapsed time from calendar formatting.

[Original design at the original revision](https://github.com/thechenyuzhang/countdown/blob/8bddaa9783050ae9042686c6e5a48a40741ec3d6/README.md)
