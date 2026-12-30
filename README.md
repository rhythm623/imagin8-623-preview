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

## Phase 3 · MusicBrainz song search

Launch the preview from a static HTTP server, then open **Music Finder**
and choose **Find My Music**. The MusicBrainz section supports title and
artist prefix searches, with exact matching for queries under three
characters. Results appear in batches of 20. Era and vocal settings
limit results when the source has insufficient metadata.

The catalog contains 1,000,000 unique normalized title-and-artist pairs:
235 curated entries, 116,714 Phase 2 entries, and 883,051 MusicBrainz
additions. The additions use only recording titles, artist credits and
MusicBrainz recording IDs from the CC0 canonical metadata snapshot
`musicbrainz-canonical-dump-20261217-080002`.
See https://musicbrainz.org/doc/Canonical_MusicBrainz_data for provenance.
Streaming-service buttons open searches. Verify the exact recording,
lyrics and suitability before using a selection.

To regenerate the index, export the curated array from
`window.IMAGIN8MusicLibrary.getTracks()` as JSON. From the repo root,
pipe the snapshot's `canonical_musicbrainz_data.csv` into
`python3 build-million.py curated.json new-index`. The script refuses to
write a catalog below the target and requires a fresh output directory.

## v0.5.1 — Free listening discovery (development preview)
- Preserves all one million metadata entries and previous source files; adds a separate user-triggered Audius search and a per-result discovery button for MusicBrainz.
- Audius advertises millions of tracks; this is not an independently verified count of freely playable recordings. Results are candidate links to official Audius track pages. No audio requests, downloads, source scraping, backend, billing, API key or paid plan are implemented.
- The API metadata is checked for streamability and known access gates. Access can change and not all metadata flags are present; the official platform is responsible for playback and any access limitations. Age and lyric suitability are unverified; Mini/Junior search is blocked for teacher review.
- References: https://docs.audius.co/api/ ; https://audius.co/ ; https://redirect.audius.co/documents/ApiTerms.pdf .
- Run node test-listening.cjs along with the existing regression tests. This is not a live release or evidence of one million verified streams.

## v0.6.0 · Two-million-song discovery

The catalog contains 2,000,000 unique normalized title-and-artist pairs.
It retains the 235 curated entries and 116,714 Phase 2 entries and grows
MusicBrainz coverage to 1,883,051 rows using the same CC0 canonical
snapshot. The release build verifies that every previous MusicBrainz
search shard retains its existing entries in order. Audius discovery
continues to return candidate listening links.

## v0.7.0 · Three-million-song discovery

The catalog grows to 3,000,000 unique normalized title-and-artist pairs,
including 2,883,051 MusicBrainz entries from the same CC0 snapshot.
The build verifies that every previously published search result is retained.
Audius discovery continues to provide candidate listening links.

## v0.8.0 · Four-million-song discovery

The catalog grows to 4,000,000 unique normalized title-and-artist pairs,
including 3,883,051 MusicBrainz entries from the same CC0 snapshot.
The build verifies that all previously published search results are retained.
Audius discovery continues to provide candidate listening links.

## v0.9.0 · Five-million-song discovery

The catalog grows to 5,000,000 unique normalized title-and-artist pairs,
including 4,883,051 MusicBrainz entries from the same CC0 snapshot.
The build verifies that all previously published search results are retained
and checks the static site size before publication.
Audius discovery continues to provide candidate listening links.

## v0.10.0 · Six-million-song discovery

The catalog grows to 6,000,000 unique normalized title-and-artist pairs,
including 5,883,051 MusicBrainz entries from the same CC0 snapshot.
The build verifies that all previously published search results are retained
and confirms that the static site fits within the GitHub Pages size limit.
Audius discovery continues to provide candidate listening links.

## v0.11.0 · Seven-million-song discovery

The catalog grows to 7,000,000 unique normalized title-and-artist pairs,
including 6,883,051 MusicBrainz entries from the same CC0 snapshot.
The search files are compressed with gzip and decoded by the browser
as needed. GitHub checks that each prior result carries forward and that
the static site fits the Pages limit. Audius still offers candidate links.

## v0.12.0 · Eight-million-song discovery

The catalog grows to 8,000,000 unique normalized title-and-artist pairs,
including 7,883,051 MusicBrainz entries from the same CC0 snapshot.
The build compares the compressed search files with the prior release and
verifies the published size. Audius discovery continues to offer candidate links.

## v0.13.0 · Nine-million-song discovery

The catalog grows to 9,000,000 unique normalized title-and-artist pairs,
including 8,883,051 MusicBrainz entries from the same CC0 snapshot.
The build checks the compressed catalog against the prior release and
verifies the published size. Audius discovery continues to offer candidate links.

## v0.14.0 · Ten-million-song discovery

The catalog grows to 10,000,000 unique normalized title-and-artist pairs,
including 9,883,051 MusicBrainz entries from the same CC0 snapshot.
The build checks the compressed catalog against the prior release and
verifies the published size. Audius discovery continues to offer candidate links.
