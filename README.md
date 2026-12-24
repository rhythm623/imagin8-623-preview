# Creative Studio Edition — development v0.3.1
Baseline: main c0a317e97cca4fc5652e70242f950e4c06190de4, unchanged.
v0.3.0: approved stage artwork, mobile dashboard, navigation, local Vault, music/theme saving, choreography/costume/formation/challenge and show tools, theme accent.
v0.3.1: theme direction relevance and fresh ideas, six additional original templates, search/filter/sort/favorite/edit, validated merge-based Vault restoration, responsive formation marker sizing and accessibility labels. New pure engine and automated unit regression suite.
QA: node test-engine.cjs passes concept selection, all 150 formation combinations, Vault validation/deduplication/lookup/sorting, 127 music tracks and four direct links. All changed JS files and inline JS pass node --check. Full browser/device testing pending; local Chromium executable unavailable. No claim of live deployment.
Preserved: music-library.js, original icon and manifest. Template-generated creative suggestions and local device storage only; no AI backend, authentication, subscriptions or cloud sync.


## v0.3.4 — Music Discovery
- Replaces the shared stage photograph with the existing approved IMAGIN8 emblem.
- Expands the curated metadata collection from 127 to 235 tracks, with theme synonyms, recent-history penalties, and performer/era diversification. Existing youth, genre, era and vocal filters remain.
- Separate opt-in online catalog keyword discovery uses the iTunes Search API for metadata only, with deduplication and external catalog search fallback. Catalog leads require teacher review; artist, title and release metadata are not verified dance/age suitability. No audio fetch or playback. No paid API or backend.
- Unit checks: legacy formations/Vault, 235-record catalog integrity, theme relevance, repeat reduction, discovery batches, genre/age/era/vocal filters, and catalog metadata validation. Local Chromium executable missing; browser verification pending.

## v0.4.0 — Phase 2 expanded metadata catalog
The original 235 curated tracks remain intact. The separate expanded discovery engine has **116,714 additional unique title/artist combinations** (116,949 combined). Not unique compositions or guaranteed clean recordings.
- 102,175 additional FMA records and 14,539 additional Wikidata records after removing placeholders, exact normalized title/artist duplicates, and overlaps with the curated library.
- Catalog uses compact metadata only (title, artist, source genre, album-release year where available, source and ID). No music audio, lyrics, biographies or previews were imported.
- FMA source: Defferrard, M., Benzi, K., Vandergheynst, P., and Bresson, X. (2017), *FMA: A Dataset for Music Analysis*, ISMIR. https://github.com/mdeff/fma ; metadata CC BY 4.0 https://creativecommons.org/licenses/by/4.0/. Selected metadata, normalized/deduplicated; source archive is https://os.unil.cloud.switch.ch/fma/fma_metadata.zip . Only tracks.csv and genres.csv were extracted; ZIP CRC validation succeeded.
- Wikidata structured data CC0 https://www.wikidata.org/wiki/Wikidata:Licensing . Source: Wikidata Query Service, query `SELECT ?song ?songLabel ?artistLabel WHERE { ?song wdt:P31 wd:Q7366; wdt:P175 ?artist. SERVICE wikibase:label { bd:serviceParam wikibase:language "en". } } LIMIT 20000`, retrieved December 23, 2026. No missing genres/years were fabricated.
- Catalog is downloaded on first Music Finder search and cached on supported browsers. Existing curated/online discovery remains available separately. Research leads are not age, lyric, tempo or mood verified. Instrumental and vocal filters require corresponding metadata labels. Genre-style matches are hints; date-constrained results exclude unknown dates.
- Rebuild using build-expansion.py and the source metadata ZIP, query JSON, and curated title/artist JSON. Validate with `node test-engine.cjs && node test-expanded.cjs`.
- No additional subscriptions, credentials, or paid catalog services. Browser/device verification pending until deployment.
