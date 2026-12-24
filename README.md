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
