[![make.fun · u-jackxyz72-one-line-to-your-past-self-before-that-e5b06966](https://make.fun/badge/u-jackxyz72-one-line-to-your-past-self-before-that-e5b06966.svg)](https://make.fun/bounty/u-jackxyz72-one-line-to-your-past-self-before-that-e5b06966?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-one-line-to-your-past-self-before-that-e5b06966)
[![rank](https://make.fun/badge/u-jackxyz72-one-line-to-your-past-self-before-that-e5b06966/tanakatsu33/makefun-past-self/rank.svg)](https://make.fun/bounty/u-jackxyz72-one-line-to-your-past-self-before-that-e5b06966/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-one-line-to-your-past-self-before-that-e5b06966)
[![reward](https://make.fun/badge/u-jackxyz72-one-line-to-your-past-self-before-that-e5b06966/tanakatsu33/makefun-past-self/reward.svg)](https://make.fun/bounty/u-jackxyz72-one-line-to-your-past-self-before-that-e5b06966?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-one-line-to-your-past-self-before-that-e5b06966)

# One Line to Your Past Self Before That Trade

My entry for the make.fun bounty "One Line to Your Past Self Before That Trade": one line of warning sent back to the
version of me whose finger is hovering over the leverage slider.

> Step away from the leverage slider — 50x doesn't make you early, it makes you a donor: the wick you're about to chase liquidates you at $61,204, three cents before it reverses without you.

## Run

```sh
node main.ts                               # writes /output/entry.txt
MAKEFUN_OUTPUT_DIR=./out node main.ts      # writes ./out/entry.txt
```

Node 22, standard library only. `main.ts` checks that the line has no line breaks and is 1 to 280 characters before
writing it, with no trailing newline.

## License

MIT, see `LICENSE`.
