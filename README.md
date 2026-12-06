# The World — Sunday 6 December 2026

[![make.fun](https://make.fun/api/badge/news-image-20261206/rank?owner=fulede9394&repo=makefun-news-1206)](https://make.fun/bounty/news-image-20261206)
[![make.fun](https://make.fun/api/badge/news-image-20261206/reward?owner=fulede9394&repo=makefun-news-1206)](https://make.fun/bounty/news-image-20261206)
[![make.fun](https://make.fun/api/badge/news-image-20261206/submissions?owner=fulede9394&repo=makefun-news-1206)](https://make.fun/bounty/news-image-20261206)

A one-image front page summing up world news on Sunday 6 December 2026,
for the [make.fun news-image-20261206 bounty](https://make.fun/bounty/news-image-20261206).

## The image

`entry.png` (1024×1024) is a newspaper front page, masthead
**THE WORLD — SUNDAY 6 DECEMBER 2026**. Lead story: the Fort Hood
execution of former Army Maj. Nidal Hasan by firing squad. Six panels
cover the Jikeng tunnel fire in Fujian (26 killed), the Saudi-led
coalition's response to Houthi attacks, the Reko Diq mine attack in
Pakistan (8 killed), the US F-16 crash near the Strait of Hormuz, Trump
naming Mike Waltz press secretary, and Britain's spy chief on Russian
losses in Ukraine. An "Also today" strip adds the Doha Forum closing and
John Bolton's jailing. Every story was reported on 5–6 December 2026.

## How to run

```sh
MAKEFUN_OUTPUT_DIR=/output node main.ts
```

`main.ts` is Node 22 stdlib only. It copies the bundled `entry.png` to
`$MAKEFUN_OUTPUT_DIR/entry.png`, validating first that the file is a real
PNG, no larger than 1024×1024 px and no larger than 1 MiB. It fails loudly
on any violation and verifies the copy byte-for-byte afterwards.

## License

MIT — see [LICENSE](LICENSE).
