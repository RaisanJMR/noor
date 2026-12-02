# Data sources and licenses

Noor ships a curated list of verses. Arabic text and English translations are
resolved at build time from the files in `data/raw/`. The extension itself never
downloads anything.

## Arabic text — Tanzil Quran Text (Uthmani)

- **File:** `data/raw/quran-uthmani.txt`
- **Source:** [Tanzil Project](http://tanzil.net)
- **Updates:** <http://tanzil.net/updates/>
- **License:** Creative Commons Attribution 3.0

Copyright (C) 2007–2021 Tanzil Project.

Permission is granted to copy and distribute **verbatim** copies of this text,
but **changing it is not allowed**. The text may be used in any website or
application provided that its source (Tanzil Project) is clearly indicated and a
link is made to tanzil.net. The copyright notice must be included in all
verbatim copies and in files derived from or containing a substantial portion of
this text.

Noor’s build script never alters the Arabic. Excerpts, when used, are contiguous
verbatim spans of the Tanzil text.

## English translation — Saheeh International

- **File:** `data/raw/en.sahih.txt`
- **Translator:** Saheeh International
- **Source / distribution:** [Tanzil translations](https://tanzil.net/trans/)
- **Last update (file header):** 24 April 2011

Tanzil distributes this translation for **non-commercial purposes only**. Other
uses require permission from the translator or publisher. Noor is free, with no
ads and no paid tier.

No translation of the Quran is perfect or a replacement for the Arabic. Check a
trusted printed edition before quoting.

## Surah names

English surah names in `data/surah-names.en.json` are conventional
transliterations used for display only. They are not part of the Quranic text.
