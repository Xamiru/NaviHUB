---
name: history-era
description: Research one decade or era, build a single-subject dossier (a state, person, period or theme the user looked up), or deepen one topic of the NaviHUB History section and commit it as content files — candidates from finding aids, verbatim quotes from real sources with locators, interpretations, media links and archive suggestions — finishing with the content validator green. Use when the user asks to research, add, extend or correct History content.
---

# Researching History content

**The rule that defines this section** (user, 2026-10-05): every sentence a reader sees is a
**verbatim quote from a named source**. You write no prose, no summaries, no captions, no
translations. You choose, order, structure and cite. If you cannot quote it from a source you
actually opened, it does not go in.

Read `docs/architecture/history.md` first. The schema is `src/shared/history/schema.ts`; copy the
shape of existing files under `src/shared/history/content/`.

## 0. Scope and state

- The scope is the 20th century decade by decade from the 1900s and, since 2026-10-06, the 19th
  century decade by decade from the 1800s; about **20–25 events** per decade on the first pass,
  world coverage with **extra depth on Iran**. A deepening session may instead take one topic.
- **Dossiers** (since 2026-10-18) serve lookups: one subject the user asked for (the Requests tab
  on the Corrections page, or a name in chat) gets its page, its major events and its people. Use
  "The dossier flow" below. Rome, Africa and other non-Iranian spines stay context in the era
  plan; they enter the catalog through dossiers.
- Several decades may be researched in parallel by subagents that each deliver a session spec;
  the primary agent builds them one at a time (`write_all`), so the slug lock never races, and
  dry-runs a spec first with `checks.py json` plus `tools/validate_spec.ts`.
- If the user handed you corrections (the Corrections page copies them), fix those first.
- Run `npm run test:main -- tests/historyContent.test.ts` to see the current state and warnings.

## The decade and era flow (2026-10-08, revised 2026-10-16)

1. **Sources first (eras before 1700).** Before the list, the primary agent writes the era's
   `SOURCES.md` in the work folder: the allowed modern sources for that period with their terms
   already checked (Iranica, university encyclopedias, open-access books and journals, museum and
   library pages, LoC studies). Overviews and lead events open on these; the 1911 Britannica, the
   Catholic Encyclopedia and other pre-1950 works may carry detail and dates (lint `dated-opener`).
2. **List next.** The primary agent drafts the decade's or era's events, people and states (Iran
   deepest, every region considered) and settles it itself; the user does not need to approve it
   (user, 2026-10-08). It is written down in the work folder before research starts, split into
   parts of 15 to 20 events so each part finishes inside one agent session.
3. **Research delivers specs only.** Two agents research in parallel (Sonnet, medium effort, no
   subagents of their own) and write spec files under `~/.cache/navihub-history-work/`; they
   never write content files. Before handing back each runs the brief's self-check on five of its
   own pages.
4. **Review the draft.** A separate agent reads the draft (the spec's `out.json`) with the
   read-through brief (`~/.cache/navihub-history-work/review/REVIEW.md`, draft mode) and lists
   defects; the researcher fixes them in its spec.
5. **One builder.** The primary agent runs `tools/check_quotes.py`, builds each spec with
   `build_spec.py`, and keeps the validator and lint ratchet green. Edits to already committed
   pages go through one `edit.py` script run by the primary agent, never by two agents at once.
   The primary agent then runs the full gate and checks pages in the app.

## The dossier flow (2026-10-18)

For a lookup: the user heard a name (Kingdom of Benin, Theodore Roosevelt, the Roman Empire) and
wants to open its page, see the major events it took part in, and read quoted text on how it went.
Same rules, tools, reviewers and gates as an era; only the unit of work changes.

1. **Input.** The subject and its kind (polity, person, period or theme), from the Requests tab's
   copied block ("Requested pages:") or the user's message. A request already marked "now
   available" only needs its link checked. If the subject already has a page, the dossier deepens
   it (extend, never rewrite, through `edit.py`).
2. **Sources first.** `dossier_<slug>/SOURCES.md` in `~/.cache/navihub-history-work/`, as for an
   era: the allowed modern sources with their robots and terms checked, which ones open the subject
   page and the lead events, which pre-1950 works may carry detail only, which primary texts are
   positions only. **If no allowed modern source can open the subject page, stop and report it**
   rather than building a page on the 1911 Britannica.
3. **List.** `dossier_<slug>/LIST.md`, settled by the primary agent without asking the user:
   - the subject page with every section a reader needs to follow how it went (overview, background
     or early life, course or career, the end or later life, legacy);
   - its major events, 10 to 20, prominence 1–2, each pinned with `locate.py`; the existing event
     pages to link to the subject (participants, `polities`, sides), extended and never rewritten;
   - the rulers or office holders as people with `offices` naming the state, so the state page's
     succession chart and "appears in" lists fill;
   - for a state: type, dated capitals, predecessors, `partOf`, and the map unit from
     `src/main/history/data/borders.json` or `borders-ancient.json` (`set: 'early'`, Cliopatria's
     code); say so in the list when no border unit exists;
   - the interpretations a reader would expect (every notable view, labelled; a government's or
     ruler's words are a claim with a quoted independent assessment).
   More than 20 events splits into parts of 15 to 20, one part per researcher.
4. **Research** (Sonnet, medium effort, at most two in parallel): specs only under
   `dossier_<slug>/`, never content files; each self-checks five of its pages and runs
   `checks.py repeats` before handing back.
5. **Review the draft.** A separate agent reads the spec's `out.json` with `review/REVIEW.md` (draft
   mode); the researcher fixes its spec.
6. **One builder.** The primary agent runs `check_quotes.py`, builds with `build_spec.py`, keeps the
   validator and the lint ratchet green, runs the gate (section 6) and reports what could not be
   sourced. The user marks the request done on the Requests tab (or the report names it).

## 1. Candidates (finding aids only)

Wikipedia year and decade lists and Wikidata are **finding aids**: use them to find events, people,
dates to check and, above all, their footnotes, which point at the real sources. They are never
cited, never quoted, and never the URL a quote was copied from (the validator rejects
`wikipedia.org`, `wikidata.org` and `wikiwand.com`). Keep a Wikidata id in `findingAids.wikidata`
to prevent duplicates.

Pick the decade's events across regions (Iran pinned and deeper), its named periods, and the people
who matter to them. Give each a `prominence`: 1 for the few that define the decade.

## 2. Read real sources

Acceptable: academic books and journals, primary sources (treaties, speeches, letters, decrees,
trial records; public-domain translations from Wikisource, the Avalon Project and similar),
encyclopedias and institutions (Britannica, Encyclopaedia Iranica, national archives, museums,
government historians such as the US Office of the Historian). The user's own books may be
available as EPUB/PDF on the laptop; ask where.

**Never use OpenStax** or any other site whose terms forbid ingestion by large language models or
generative AI (OpenStax pages state it since at least 2026-10; found 2026-10-06). Read a new site's
reuse or attribution notice before quoting it, and skip it when it restricts copying or compiling.
Excluded so far: un.org, USHMM, news.stanford.edu, Sciences Po's Mass Violence & Resistance, BAILII,
habsburger.net, the Griffith Institute, federalreservehistory.org, olympics.com, the Wiener Library, and the robots-closed NYRB, Washington Post, Foreign Policy and
JFK Library.

- **Fetch or open the text and copy from it.** Never type a quote from memory. If a page cannot be
  read, the quote does not go in.
- Record the **locator** (page, section, folio, paragraph or time code) and the **provenance**
  (`via`: local-copy, web, scan, print; `at`: today; `url` for web copies).
- Quote the original language. Add `translation` only from a *published* translation, which is its
  own `Source` with `translationOf` pointing at the original.
- Mark omissions inside a quote with `[…]`. Never alter words, spelling or punctuation.
- Dates, figures and places are `Claim`s with citations. When sources disagree, record every value
  with `heldBy`; never pick one. Old Style dates after the 1582 reform: store the Gregorian `d` and set `julian: true`. A day before 15 October 1582 is stored exactly as the source gives it, in the Julian calendar, never converted.
  A less precise value from another source (`1902` beside `1902-05-21`) is not a disagreement:
  keep the precise one only, or the page marks the date disputed.

### Tools (`tools/`, Python 3, standard library only)

New entities are written by a **session spec** (never in the repo) that imports these tools; run it
with `PYTHONPATH=.claude/skills/history-era/tools`. Keep specs, briefs and notes in
`~/.cache/navihub-history-work/`, not the session scratchpad: `/tmp` is wiped, and on 2026-10-07 it
took every 1800s-1940s spec with it.

- `check_quotes.py [--snapshot]` re-finds every committed quote in its cached page (cache only,
  never fetched) and compares each page's paragraph count with the recorded snapshot. Run it after
  any change to `fetch.py`, `lib.py` or `edit.py` and before each build; it must print 0 missing
  and 0 renumbered.
- `checks.py repeats SPEC` flags a quote repeated on one page, a passage used on two pages, and a
  standalone quote (section opener, course item, a position's first statement) that opens
  mid-story; a spec hands back only when it prints nothing.
- `locate.py NAME [COUNTRY]` prints candidate coordinates for a place from Natural Earth and
  GeoNames (alternate names included), so an event's place can be pinned at research time.
- `fetch.py URL [regex] [--max N]` prints a page's paragraphs numbered as `lib` addresses them.
  Pages are cached in `~/.cache/navihub-history` (override: `NAVIHUB_HISTORY_CACHE`) so every later
  cut reads identical text. Some hosts refuse `curl` but accept this client (Iranica). It refuses
  any URL whose robots.txt closes it to a Claude/Anthropic agent by name; never work around that.
- `lib.py`: `page(url, section, base)` registers a page (`base` = index of the body's first
  paragraph, so `para` locators count like a reader); `Q(owner, source, url, i, start, end)` cuts a
  quote from paragraph `i` between two phrases and stops the build if either is missing or
  ambiguous; a start phrase alone is the whole quote. `cite`, `claim`/`alt`/`date`/`dclaim`, `name`,
  `holder` build the rest. `write_all(entities, session_json)` writes the `.ts` files and the lock
  entries, and refuses to overwrite any file this session did not create: from then on the `.ts`
  file is the truth and corrections are edited there by hand.
- `edit.py`: once built, the `.ts` files are the truth and there is no rebuild. `edit.load()` gives
  every committed file as a dict by path, `edit.save(path, entity)` writes one back in the exact
  house format (`python3 edit.py --roundtrip` proves the format), and `recut` (take in an earlier
  sentence of a quote's own paragraph), `register` (reuse an already-cited page with its committed
  paragraph numbering) and `add_quote` (next free id) edit quotes without typing text.
- `checks.py dates <spec>` prints every dated claim beside the words of its cited paragraph;
  `checks.py repeats <spec>` lists quotes repeated or nested on one article page (an entity plus
  the interpretations about it). Read both before the gate. `checks.py json <spec> out.json` dumps
  a spec for `validate_spec.ts`, which runs the real validator over the committed catalog plus the
  spec without writing anything (`node_modules/.bin/vite-node -c vitest.config.ts
  .claude/skills/history-era/tools/validate_spec.ts out.json` from the repo root).
- `commons.py "words"` and `ia.py 'query'` look up Commons images and Internet Archive items with
  their license, creator, holding institution, size and files.
- `gazetteer.py`: `coords(name, iso_country, today)` gives a place its Natural Earth position as cited
  data (by name and country, never by name alone); `geonames_coords(name, iso_country)` falls back to
  GeoNames cities500 (CC BY 4.0, alternate names included; download once into
  `~/.cache/navihub-history/geonames/cities500.txt`) for towns and villages, and `build_spec.py` uses
  it for any non-region place. A battlefield or site gets the position of the town it is named
  after, and the citation names that town. Check every new match by eye: an alternate name can
  belong to another town (Harpers Ferry matched an Athens). The decade builds apply it to every place without
  coordinates, so the map can pin its events; give a place `modernCountry` so it can be found.

### The overview's first quote

It is what a reader sees first on the page: it must say **what this event is**, in English, and
stand alone (subject named, no "He…", "However…", "In that year…" pointing at text the reader has
not seen). An encyclopedia or institution lede is ideal. Chronology lines (including LeMO's German
ones), treaty articles, Hansard procedure, headwords with dates and citation walls are evidence:
they go further down the page, never first (user, 2026-10-07).

### Quality bar (from the 2026-10-07 review of 1800–1969; backlog in docs/review/history-content.md)

- **English sources first.** A German/French chronology (LeMO, napoleon.org) is never the opener,
  the course of events or a side's name; use it only as a second citation when no English source
  states the fact. Persian is welcome in the original (the user reads it).
- **A dated course** for every event with more than one stage; **background → course →
  consequences** all present on prominence-1 and -2 events; one overview quote is too thin.
- **Disputes are only the same fact, at the same precision, from different sources.** A value that
  belongs to a different event (an earlier war, a different treaty) is not an alternative.
- **Never quote a passage that states a different subject's fact** (an act's date for another
  act, "His" pointing at the wrong man): quotes cannot be corrected, so pick another.
- **End quotes before citation parentheses and avoid OCR-damaged text** ("toobtain", "β" for £,
  hyphen-space breaks); re-fetch a clean copy or choose another passage.
- **Participants link to their person page** whenever it exists; every person page has a lede,
  birth and death when any source states them, offices, and a portrait.
- **Native-script names** for every non-English person and place (Persian for Iranians, Kurdish,
  Azerbaijani, Arabic, Chinese… as the subject's own); for an event or state only a title a
  source uses. A title of an event, period, state or
  theme in another language is a source's title, never your translation: it carries `cites`
  (lint `uncited-title`). A person's or place's own name in its own script may stand uncited.
- **Governments and rulers make claims, not narratives.** A ruler's memoir or speech, a party
  resolution or a state website (Khamenei.ir, imam-khomeini.ir, IRNA, Press TV…) is never cited for a
  fact, a date or narration. Its words appear only as an `official` position (shown as
  "Government claim") inside an interpretation, or in `in-their-words` on the speaker's own page.
  Every government claim carries `reception`: a quoted independent assessment (historian,
  encyclopedia, inquiry, tribunal, rights organisation) that answers that claim. Another
  government's statement is never independent, and a claim by the United States is never answered
  by a US government body (State Department, Office of the Historian, Library of Congress). An inquiry
  created by the same government (the 9/11 Commission for a US claim, Chilcot for a UK claim) may
  stand as its own position but does not answer that government's claim. A figure is one the
  source states, never a sum or difference worked out from it.
  Officials' testimony, speeches and treaty clauses never carry the narration either: a page's
  course is told by historians and encyclopedias, and the clause text belongs in a dedicated
  section. Lint: `state-outlet`,
  `claim-unanswered`.
- **Every quote is a whole sentence that names its subject.** Lint: `fragment` (an English quote
  that starts lowercase, interpretations included) and `bad-locator` (a paragraph locator that is
  not a positive number).
- **Every section opens on its own**, not only the overview: a career section begins where the
  career begins and names the person, never "A few days later…", "Shortly afterwards…" or a lone
  late event (lint: `section-opener`, which catches only the time-step openers; read the rest).
- **No repetition**: one quote per fact on a page.

## 3. Interpretations

For contested events (causes, responsibility, foreign roles, naming, casualties...), write an
`Interpretation` with every notable position — **including the people the event happened to**
(the Mexican view of 1846, the Japanese of Perry, the African of Berlin 1884, Soviet and Chinese
governments' claims) and the classic historiographic debates. A position's statements are its
holders' own words (`official`/`contemporary` never carry a historian's paraphrase); one article
is not sliced into several positions; reception goes on the position it answers; a conspiracy view
is `fringe`, not `popular`; denial ranges stay in the interpretation, never in the infobox figures.
Categories: scholarly, official (a government's or ruler's claim, always with independent
reception), contemporary, popular, revisionist, fringe. Each position: holders, their own quoted statements, a `category`.
`standing` only with a supporting quote. **Fringe, revisionist and official positions need `reception`
quotes** showing how scholars received them. Contested names go on the entity as name variants
with `usedBy` and citations.

### States and themes

- **A state** (`definePolity`, folder `polities/`) is a polity, not a span of time: empire, kingdom,
  republic, colony, protectorate, mandate… (`POLITY_TYPES`). Give it an encyclopedia lede, cited
  founding and end, dated `capitals`, `predecessors`, `partOf` (the empire a colony belonged to),
  `dynasties` (the ruling house periods), dated `area`/`population` figures, an image (flag, emblem,
  a period map) and **`cshapes`** links to the map: list `src/main/history/data/borders.json` units
  by name to find the `set` and `code`, and give a year span when one code covers several states
  (365 is Russia and the Soviet Union). Its native official name goes in `names`.
- **Rulers come from people**: tag each relevant `Office` with `polity: 'polity:<slug>'` (with its
  dated start and end); never list rulers on the state. Events name the states involved in
  `polities`, and a side that is a state gets `polity`.
- **Family ties** (2026-11-20): a person's `family` lists `{ person, rel, cites }` with `rel` one of
  `parent`, `child`, `spouse`, `sibling` (`KIN_RELATIONS`), each cited to a sentence that states the
  tie. Store a tie once, on either page; the reverse is derived. Record them for rulers above all:
  a state page draws its ruling family as a tree from the parent-child ties among its office
  holders (and the parents of holders), so a dynasty without ties shows no tree. Never infer a
  tie from a shared name or a succession.
- **A theme** (`defineTheme`, folder `themes/`) is a thread across decades: framing sections and an
  ordered `thread` of events, people, states and periods, each optionally with a quote saying why
  it belongs and a dated claim. Themes are written after their entries exist.
- Dynasties stay periods (the Qajar dynasty), regimes and eras too (Weimar, Nazi Germany, a reign);
  a period inside a state may name it as `parent`.

### Further reading (other traditions)

A page's quoted sources are mostly US and UK institutions and Iranica; that is the agreed core
(user, 2026-10-08). `furtherReading` on events, people, states, periods and themes lists works
from other traditions so the reader can go further: `{ source: '<source id>', perspective }`,
`PERSPECTIVES` in schema.ts (iranian, arab, turkish, russian-soviet, chinese, japanese,
south-asian, southeast-asian, african, latin-american, caribbean, pacific, central-asian, israeli,
palestinian, european, american, other). These works are **listed, never quoted**: bibliography only, no summary or description.

- Only real works you have verified: a library catalogue record (Open Library, a national library,
  a university catalogue), the publisher's page or a journal's article page, fetched and read.
  Never list a work from memory or from a citation you could not confirm.
- Take the bibliographic fields from that record: title in the original script (Persian, Arabic,
  Russian, Chinese…), author with `nameNative`, publisher, place, year, ISBN/DOI/OCLC in `ids`, and
  `url` + `accessed` for the record you checked. `lang` is the work's language.
- Prefer scholarship by historians of the region and works in its languages (Persian above all
  for Iran); a published English translation is its own source with `translationOf`.
- The perspective is the tradition the work comes from (an Iranian historian writing in Persian
  is `iranian`; a Soviet official history is `russian-soviet`), not its topic.
- Two to five works per leading event, people and states are enough; quality over count.

## 4. Media and archive

- **Media links** (`content/media/<source>-<type>-<id>.ts`, `defineMedia`): use the ids the
  library stores so the link resolves: `tmdb` for movies and TV, `anilist` for anime and manga,
  `vndb` for visual novels (the bare number), and **`wikidata` (the item, `Q…`) for games and
  books**, whose library rows come from several importers but all carry the item in
  `media_external_link` (2026-11-20). Not only films: anime, manga, games, visual novels and
  books set during an event or about a person belong here too. Link kind, optional `portrayals`
  (person + credited character name), and `accuracy` quotes from historians or critics on what
  the title changed.
- **Archive suggestions** (`archive` on events and people): public-domain or openly licensed
  recordings, footage, photos and documents from institutional archives (Internet Archive, Library
  of Congress, national archives, Commons). Direct https file URL, landing page, holding
  institution, license, size if known. Check the license on the item's own page.
- **Images** (`hero`, `portrait`): Commons or institution files, credited to the holding
  institution with the license from the file's own page. Every event, person and period should
  have one (the user notices gaps, 2026-10-07): a file qualifies when its own page states the
  license and a source (archive, collection or publication; credit that as the institution), even
  with an unknown photographer. With no photograph, use a contemporary print, painting, document,
  map or the main participant's portrait. Keep graphic photographs (corpses, atrocities) off
  heroes: they also show as timeline medallions and cards. Read the license, artist and credit
  through the Commons API (`prop=imageinfo&iiprop=url|extmetadata&iiurlwidth=1280`), store the
  1280 px thumbnail URL without its query string, and pace the requests (Commons answers bursts
  with 429). Set `title` only to the archive's own caption, copied verbatim; otherwise omit it.
- Verify every media link's id with `tools/films.py movie|tv|anime|manga|vn|game|book <id>`
  (Wikidata's TMDB, AniList and VNDB properties, or the item itself for games and books); it
  prints the key to use and what the item is an instance of. **Never fetch themoviedb.org**: its robots.txt closes the site to Claude agents. So
  no `posterUrl` and no portrayal `characterName` from it; a portrayal is just the person ref.
- Give a holder a `discipline` only when a source states it.

## 5. Write the files

- One file per entity, filename = slug (`event`: `1953-iranian-coup`; person:
  `mohammad-mosaddegh`; source: `abrahamian-2008-history-of-modern-iran`). Slugs are frozen.
- Append every new ref to `content/ids.lock.json`. Never remove one; a wrong slug moves through
  `redirects` (no chains).
- `researched` is today's date on every entity you write or change.
- Never use the `my-` prefix (reserved for the user's own entries).

## 6. Gate

```bash
npm run typecheck
npm run test:main -- tests/historyContent.test.ts
node_modules/.bin/vite-node -c vitest.config.ts .claude/skills/history-era/tools/lint_report.ts
```

Both must pass. Read the printed warnings (orphan sources, events without quotes yet). The content
test includes the **quality lint ratchet**: new content must add no lint issue (the report shows
what is new). Fix what you can of the old baseline as you touch pages, then rerun the report with
`--write-baseline` (it only ever shrinks; never add new issues to it).

The one exception is a `person-dates` issue no allowed source can fix: a living person (no death
date), or a date that every source gives only as a Wikipedia note or a Hijri year range. Try the
Library of Congress name authority record first (`id.loc.gov/authorities/names/<id>.marcxml.xml`,
found through `suggest2?q=`; cite its heading or 046 field, never a 670 note that quotes
Wikipedia). Only the primary agent baselines what is left, once, after every other fix, and reads
the `lint.baseline.json` diff to confirm it adds exactly those keys and nothing else.

## 7. Report

In chat: what was added (events, people, periods, interpretations, media links, archive items),
the open warnings, and anything you **dropped because it could not be verified** from a readable
source. The user reviews in `git diff` and in the app, and commits.
