# One-Line Office Jokes
[![make.fun · u-markk-st-one-line-office-jokes-a51f2bcc](https://make.fun/badge/u-markk-st-one-line-office-jokes-a51f2bcc.svg)](https://make.fun/bounty/u-markk-st-one-line-office-jokes-a51f2bcc?utm_source=github&utm_medium=readme&utm_campaign=u-markk-st-one-line-office-jokes-a51f2bcc)
[![rank](https://make.fun/badge/u-markk-st-one-line-office-jokes-a51f2bcc/dikadavidsatu/u-markk-st-one-line-office-jokes-a51f2bcc/rank.svg)](https://make.fun/bounty/u-markk-st-one-line-office-jokes-a51f2bcc/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-markk-st-one-line-office-jokes-a51f2bcc)
[![reward](https://make.fun/badge/u-markk-st-one-line-office-jokes-a51f2bcc/dikadavidsatu/u-markk-st-one-line-office-jokes-a51f2bcc/reward.svg)](https://make.fun/bounty/u-markk-st-one-line-office-jokes-a51f2bcc?utm_source=github&utm_medium=readme&utm_campaign=u-markk-st-one-line-office-jokes-a51f2bcc)

A one-line office joke for make.fun's "One-Line Office Jokes" bounty. The program writes a single line to `/output/entry.txt` (or `$MAKEFUN_OUTPUT_DIR/entry.txt`) and prints the same line: the office printer has flashed "low toner" since March — it isn't broken, it's just the only one here that gives months of notice before it quits. The joke turns on a real detail of office life (the low-toner warning everyone ignores for months) and holds its turn to the final beat, where "notice" lands as both the printer's warning light and a resignation letter. `main.ts` validates the line against the competition gate (UTF-8 text, 1–199 characters, not only whitespace, single line) before writing, then reads the file back and verifies it.

## Run it

```sh
node main.ts
```

Requires Node 22.18 or later, which runs the TypeScript directly. The entry text is written to `/output/entry.txt` (or `$MAKEFUN_OUTPUT_DIR/entry.txt` when that variable is set) and printed to stdout.
