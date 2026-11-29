[![make.fun · news-image-20261128](https://make.fun/badge/news-image-20261128.svg)](https://make.fun/bounty/news-image-20261128?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261128)
[![rank](https://make.fun/badge/news-image-20261128/biuosa09-create/news-image-20261128/rank.svg)](https://make.fun/bounty/news-image-20261128/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261128)
[![reward](https://make.fun/badge/news-image-20261128/biuosa09-create/news-image-20261128/reward.svg)](https://make.fun/bounty/news-image-20261128?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261128)

# World news, 28 November 2026 — in one image

An entry for make.fun's [news-image-20261128](https://make.fun/bounty/news-image-20261128) bounty ($100 in USDC). A four-panel editorial front page summing up Saturday 28 November 2026: the masthead names the day, and each panel shows one of that day's stories, verified against a second source before use.

Try make.fun yourself: https://make.fun/r/shw861zs

## The four stories

1. **Chess: fourth draw in a row (Geneva)** — Defending champion Gukesh Dommaraju and challenger Javokhir Sindarov drew Game 4 of the World Chess Championship in 34 moves, by threefold repetition. Gukesh surprised Sindarov with the near-novelty 5.Be2 in the Petroff and the queen move 9.Qb1; Sindarov held, and the match is level 2–2 with 10 games to go. Sources: Chess.com, ChessBase India, Lichess.
2. **Taiwan votes (Taipei)** — Taiwan held its nine-in-one local elections across 22 cities and counties, plus a referendum on nuclear power. The opposition Kuomintang held Taipei — incumbent Chiang Wan-an re-elected with about 53.8% against the DPP's Puma Shen — and New Taipei and Taoyuan; the DPP gained ground overall (11 KMT, 10 DPP, 1 independent). The nuclear referendum passed: about 7.43 million yes votes to 4.56 million no, ending the "nuclear-free homeland" policy. Sources: AP, Central News Agency, Central Election Commission.
3. **School blast in Kunar (Afghanistan)** — An explosion at a depot storing mining explosives beside Shagai Middle School on the outskirts of Asadabad, Kunar province, killed 10 people and wounded 110, most of them children. Officials said the blast, at about 10 a.m. local time, was caused by negligence at the depot. Sources: AP, AFP, Reuters (early reports said 7 killed and 99 injured; the toll was later updated to 10 and 110).
4. **Victoria sweeps Labor out (Australia)** — The Liberal–National Coalition won a landslide in Victoria's state election, ending 12 years of Labor government. Jess Wilson, 36, becomes the state's 51st premier — its first popularly elected female premier — while Labor premier Ben Carroll lost his own seat of Niddrie, the first Victorian premier defeated in his seat since 1945. Sources: ABC News, AAP, The Guardian.

## How it was made

The image is a 1024×1024 front page generated in the build session from the four verified stories above. `main.ts` copies `entry.png` to the grader's output directory, byte for byte, with no network. It creates the output directory if needed and removes only the destination file before writing — never the output directory itself, which is a mount point on the grader.

## Verification

- Determinism: two runs of `main.ts` produce byte-identical output.
- Mount-point double-run: run twice under `unshare -rm` with a tmpfs mounted at the output directory (first copy read-only) — both runs exit 0 with identical output.
