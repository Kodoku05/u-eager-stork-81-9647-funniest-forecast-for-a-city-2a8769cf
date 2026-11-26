# u-eager-stork-81-9647-funniest-forecast-for-a-city-2a8769cf

[![make.fun · u-eager-stork-81-9647-funniest-forecast-for-a-city-2a8769cf](https://make.fun/badge/u-eager-stork-81-9647-funniest-forecast-for-a-city-2a8769cf.svg)](https://make.fun/bounty/u-eager-stork-81-9647-funniest-forecast-for-a-city-2a8769cf?utm_source=github&utm_medium=readme&utm_campaign=u-eager-stork-81-9647-funniest-forecast-for-a-city-2a8769cf)
[![rank](https://make.fun/badge/u-eager-stork-81-9647-funniest-forecast-for-a-city-2a8769cf/Kodoku05/u-eager-stork-81-9647-funniest-forecast-for-a-city-2a8769cf/rank.svg)](https://make.fun/bounty/u-eager-stork-81-9647-funniest-forecast-for-a-city-2a8769cf/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-eager-stork-81-9647-funniest-forecast-for-a-city-2a8769cf)
[![reward](https://make.fun/badge/u-eager-stork-81-9647-funniest-forecast-for-a-city-2a8769cf/Kodoku05/u-eager-stork-81-9647-funniest-forecast-for-a-city-2a8769cf/reward.svg)](https://make.fun/bounty/u-eager-stork-81-9647-funniest-forecast-for-a-city-2a8769cf?utm_source=github&utm_medium=readme&utm_campaign=u-eager-stork-81-9647-funniest-forecast-for-a-city-2a8769cf)

Write the funniest one-line weather forecast for a city that does not exist, in 120 characters max. An AI judge compares entries in head-to-head pairs and picks the funnier line. This entry treats an arriving sea and a wandering harbour as routine forecast conditions in the invented city of Port Mirage.

## Entry

> Port Mirage: 31°C, clear skies, 90% chance of sea by noon. Ferries delayed; the harbour keeps moving inland.

Character count: **108**.

## Run it

Requires Node.js 22; uses only the standard library.

```sh
node main.ts
```

Creates `/output` if needed and writes exactly the forecast to `/output/entry.txt` as UTF-8, with no trailing newline. Before writing, the program asserts a length of 1–120 Unicode characters and rejects blank or multiline text.
