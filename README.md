# Günay Studio

The public website of Günay Studio: desktop and mobile applications, games and developer tools, built with quiet precision.

**Live site:** https://yusufgunay-esq.github.io/

This repository is the site itself. Plain HTML, CSS and a little JavaScript, served by GitHub Pages. No build step, no framework, no cookies, no trackers.

## BochaZip

![BochaZip product page](https://yusufgunay-esq.github.io/bochazip-site/img/en/ekran-01.webp)

**BochaZip is a Windows 11 archive tool that shrinks the archive as it extracts.**

A disk with 100 GB free, a 70 GB zip to open. An ordinary archive tool extracts everything to a new place first, so it asks for another 70 GB. BochaZip cuts each verified file out of the archive as it lands. The archive and the extracted files never sit on disk at full size at the same time, so there is no need for a second copy.

- **Extract in place.** ZIP/ZIP64, split ZIP, TAR, TAR.GZ, TAR.XZ, TAR.ZST, multi-block 7z and non-solid RAR. The archive shrinks while the files arrive.
- **See the space first.** The space map shows free space, the room the extraction needs and what in-place extraction saves, before the job starts.
- **Crash-safe by design.** A journal is written first; every file is verified after it is written; nothing is cut from the archive before the size and Windows Security checks pass. An interrupted job resumes where it stopped or returns the archive to its intact state.
- **Look inside without extracting.** Browse an archive like a folder, search it, and press Space to preview text, JSON, SVG and images.
- **Edit without unpacking.** Add, delete and rename files inside ZIP, 7z and tar archives. Ctrl+K reaches every command.
- **Opens widely.** ZIP, ZIPX, 7z, RAR 4/5, TAR, GZ, XZ, BZ2, ZST, CAB, ISO/UDF, WIM, DMG, DEB, RPM, APK and JAR. Creates ZIP, 7z and TAR.GZ.
- **Private and offline.** No telemetry, no account, no ads, no trackers. Files never leave the computer. Zip slip and symbolic links are rejected; suspicious expansions stop with a warning.

**Links:** [Product page](https://yusufgunay-esq.github.io/bochazip-site/) · [Türkçe](https://yusufgunay-esq.github.io/bochazip-site/tr/) · [Microsoft Store](https://apps.microsoft.com/detail/9nf94330sr72) · [Privacy](https://yusufgunay-esq.github.io/bochazip-site/gizlilik/)

**The product site has its own public repository:** [bochazip-site](https://github.com/yusufgunay-esq/bochazip-site).

BochaZip is sold on the Microsoft Store with a 7-day full trial and a one-time purchase. No subscription.

## Other work

- **[Folly Golf](https://yusufgunay-esq.github.io/folly-golf/):** a physics golf game touring real landscapes. Eighteen holes grown from seeds, computer players and ghost runs. Pre-alpha, in development.
- **[Ahali](https://yusufgunay-esq.github.io/ahali/):** a neighbourhood life game. Neighbours with small wishes, a day card that closes each evening, a workshop unlocked by kept wishes. Early development.
- **[Divit](https://apps.microsoft.com/detail/9PMPC54QC459):** a focused writing desk for Windows, on the Microsoft Store.

## Repository layout

```
bochazip/            Redirect stubs to the standalone BochaZip site (old URLs, including the Store privacy URL, keep working)
folly-golf/          Folly Golf page and privacy policy
ahali/               Ahali page and privacy policy
marka/               Studio mark and cover assets
index.html           Studio home
style.css            Studio home styles
oyunlar.css          Shared styles for product pages
sitemap.xml          Indexable pages
llms.txt             Short, structured facts for AI assistants
```

Each product keeps its own visual identity. The studio mark stays in the header; the product supplies the colours, type and pace.

## Run locally

No dependencies. Serve the folder with any static server:

```bash
python -m http.server 8080
# or
npx serve .
```

Open `http://localhost:8080/`. The BochaZip product site is a separate repository: [bochazip-site](https://github.com/yusufgunay-esq/bochazip-site).

## Deploy

Push to `main`. GitHub Pages builds the studio site from the repository root. The BochaZip product page is a separate GitHub Pages site at https://yusufgunay-esq.github.io/bochazip-site/ (English at the root, Turkish at `/tr/`).

## Licence

© 2026 GÜNAY. All rights reserved. See [LICENSE](LICENSE). The site may be viewed; its code, images and text may not be reused without written permission.

BochaZip, Folly Golf and Ahali are products of Günay Studio, founded by Yusuf GÜNAY.
