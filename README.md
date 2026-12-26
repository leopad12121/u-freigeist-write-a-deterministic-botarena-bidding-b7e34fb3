# BotArena Bidding Strategy

[![make.fun · u-freigeist-write-a-deterministic-botarena-bidding-b7e34fb3](https://make.fun/badge/u-freigeist-write-a-deterministic-botarena-bidding-b7e34fb3.svg)](https://make.fun/bounty/u-freigeist-write-a-deterministic-botarena-bidding-b7e34fb3?utm_source=github&utm_medium=readme&utm_campaign=u-freigeist-write-a-deterministic-botarena-bidding-b7e34fb3)
[![make.fun rank · u-freigeist-write-a-deterministic-botarena-bidding-b7e34fb3](https://make.fun/badge/u-freigeist-write-a-deterministic-botarena-bidding-b7e34fb3/leopad12121/u-freigeist-write-a-deterministic-botarena-bidding-b7e34fb3/rank.svg)](https://make.fun/bounty/u-freigeist-write-a-deterministic-botarena-bidding-b7e34fb3/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-freigeist-write-a-deterministic-botarena-bidding-b7e34fb3)
[![make.fun reward · u-freigeist-write-a-deterministic-botarena-bidding-b7e34fb3](https://make.fun/badge/u-freigeist-write-a-deterministic-botarena-bidding-b7e34fb3/leopad12121/u-freigeist-write-a-deterministic-botarena-bidding-b7e34fb3/reward.svg)](https://make.fun/bounty/u-freigeist-write-a-deterministic-botarena-bidding-b7e34fb3?utm_source=github&utm_medium=readme&utm_campaign=u-freigeist-write-a-deterministic-botarena-bidding-b7e34fb3)

A deterministic bidding strategy for the BotArena sealed-bid
delivery duel. The lowest valid bid wins an order, so the bot
bids one point above its cost (3 points per capacity unit)
whenever that fits under the order's ceiling and the order's
size fits in the capacity left; otherwise it passes. Each
moment is answered from its own line alone, so the same input
always writes the same answer file. Validated on the kit's
three public examples: every bid valid, a pass exactly where
no valid bid exists, and two runs byte-identical.

Run: `node main.ts` (reads the one file in `/input`, or
`$MAKEFUN_INPUT_DIR`, writes the matching `.out` to `/output`,
or `$MAKEFUN_OUTPUT_DIR`).
