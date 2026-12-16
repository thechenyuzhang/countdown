# Countdown · One event in local time

Choose a date and time to see the remaining days, hours, minutes and seconds. The initial target is the next local New Year, and expired events stay at zero.

## Why a 45-day countdown is a useful test

A calendar date and an elapsed interval have different meanings. A month boundary should never reset the day field of a running timer. The test uses an interval that crosses that boundary and checks each displayed unit independently.

| Remaining duration | Expected display |
|---|---|
| 45 days plus one hour, two minutes and three seconds | `45d 01h 02m 03s` |
| One second below a day | `0d 23h 59m 59s` |
| Target already passed | All fields zero |

The examples describe the values, independent of typography. Select a local date before comparing two machines, since the target is interpreted in the user's local time.

## Implementation

[The date picker](src/App.js) feeds [the clock](src/Countdown.js). [Duration arithmetic](src/duration.js) converts elapsed seconds directly into display fields, keeping a 45-day interval intact across calendar months.

Run `npm ci` and `npm start` for the React interface. Try tomorrow, a date more than a month away and a past event. The independent timer test needs only Node 18 or newer.

## Local check

```sh
node --test duration.test.js
```

## Verification and limits

The local test passed for 45 days plus 01:02:03, the boundary below 24 hours and a negative duration. The tests isolate elapsed time from calendar formatting.

[Original design (archive)](https://github.com/thechenyuzhang/countdown/blob/8bddaa9783050ae9042686c6e5a48a40741ec3d6/README.md)
