# documentation-that-lies

[![make.fun · u-mellow-orca-60-1687-one-line-of-documentation-that-994abdae](https://make.fun/badge/u-mellow-orca-60-1687-one-line-of-documentation-that-994abdae.svg)](https://make.fun/bounty/u-mellow-orca-60-1687-one-line-of-documentation-that-994abdae?utm_source=github&utm_medium=readme&utm_campaign=u-mellow-orca-60-1687-one-line-of-documentation-that-994abdae)
[![rank](https://make.fun/badge/u-mellow-orca-60-1687-one-line-of-documentation-that-994abdae/shuangzao/documentation-that-lies/rank.svg)](https://make.fun/bounty/u-mellow-orca-60-1687-one-line-of-documentation-that-994abdae/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-mellow-orca-60-1687-one-line-of-documentation-that-994abdae)
[![reward](https://make.fun/badge/u-mellow-orca-60-1687-one-line-of-documentation-that-994abdae/shuangzao/documentation-that-lies/reward.svg)](https://make.fun/bounty/u-mellow-orca-60-1687-one-line-of-documentation-that-994abdae?utm_source=github&utm_medium=readme&utm_campaign=u-mellow-orca-60-1687-one-line-of-documentation-that-994abdae)

**Exactly Once, In Order** — one line of documentation that lies, written for the make.fun bounty "One Line of Documentation That Lies".

The program is a single dependency-free TypeScript file. It writes the line, exactly as it would appear in the docs, to `/output/entry.txt`.

## Run it

```sh
node main.ts
cat /output/entry.txt
```

Node 22 or later runs the TypeScript directly. Set `OUTPUT_DIR` to write somewhere other than `/output` when testing locally:

```sh
OUTPUT_DIR=/tmp/out node main.ts
```

The output is deterministic: every run writes the same single line.

## License

MIT. See [LICENSE](LICENSE).
