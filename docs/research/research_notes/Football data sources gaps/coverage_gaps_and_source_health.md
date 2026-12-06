# NaviHUB Football archive: coverage gaps, free fillers, and source health (as of 2026-12-06)

Method note. Facts below were verified on 2026-12-06 from the owner's laptop (hostname `Navi`, timezone +03:30) using `gh api`, `curl` and fetch tools against primary pages and repos. That machine's public IP geolocated to Turkey (`ipinfo.io/country` returned `TR`), so it was probably on a VPN or proxy. Host reachability results are therefore NOT proof of what works from an unproxied Iranian connection. Claims marked "unverified" could not be confirmed on a primary page. Pre-2012 lineups/scorers/events are out of scope (another researcher). Local context: [football.md](../../../architecture/football.md).

Season labels: Transfermarkt (TM) and engsoccerdata use the start year (`2025` = 2025/26). Today is inside 2026/27; the "current season" is 2026/27 and "last season" is 2025/26.

---

## Q1. FA Cup and League Cup after 2018/19: which free source has results?

### Takeaway
`openfootball/england` (CC0) has per-season `facup.txt` and `eflcup.txt` in Football.TXT format for 2018/19 through 2024/25, with full-time, extra-time, penalty and half-time scores. That is the best free structured continuation of engsoccerdata's cup files, which stop at 2018/19. 2025/26 cup files are missing from that repo, so 2025/26 needs TM (FA Cup only, no Final row) or Wikipedia season pages. Transfermarkt has no League Cup.

### Cited Findings
- engsoccerdata `facup.csv` last row is the 2019-05-18 Final (season 2018, Man City 6-0 Watford) and `leaguecup.csv` last row is the 2019-02-24 Final (season 2018, Chelsea 0-0 Man City). The last commits touching them are 2019-08-05 (facup) and 2019-08-19 (leaguecup). — [facup.csv](https://raw.githubusercontent.com/jalapic/engsoccerdata/master/data-raw/facup.csv), [leaguecup.csv](https://raw.githubusercontent.com/jalapic/engsoccerdata/master/data-raw/leaguecup.csv), [commits API for facup path](https://api.github.com/repos/jalapic/engsoccerdata/commits?path=data-raw/facup.csv&per_page=2)
- engsoccerdata's own README says "Cup data is also only available up to 2017" (the files in fact reach 2018/19). — [README](https://github.com/jalapic/engsoccerdata)
- `openfootball/england` has `facup.txt` and `eflcup.txt` in every season folder 2018-19, 2019-20, 2020-21, 2021-22, 2022-23, 2023-24, 2024-25. The 2025-26 folder holds only league files (1-premierleague-full, 1-premierleague, 2-championship, 3-league1, 4-league2, 5-nationalleague). The 2026-27 folder has only 1-premierleague and 2-championship. — [openfootball/england tree](https://github.com/openfootball/england), [2024-25](https://github.com/openfootball/england/tree/master/2024-25), [2025-26](https://github.com/openfootball/england/tree/master/2025-26)
- The 2024/25 FA Cup file header reads `Teams 124, Matches 123`, with rounds from Round 1 (1 Nov 2024). Lines look like `Brackley Town v Braintree Town 5-4 pen. 0-0 a.e.t. (0-0)`. The 2018/19 file has 150 matches. Cup files show no scorer lines in the excerpts read (not exhaustively checked). — [2024-25/facup.txt](https://raw.githubusercontent.com/openfootball/england/master/2024-25/facup.txt), [2018-19/facup.txt](https://raw.githubusercontent.com/openfootball/england/master/2018-19/facup.txt)
- The 2024/25 EFL Cup file header reads `Teams 92, Matches 93`, rounds from Round 1 (13 Aug 2024), penalties as `4-3 pen. (1-1, 0-1)`. — [2024-25/eflcup.txt](https://raw.githubusercontent.com/openfootball/england/master/2024-25/eflcup.txt)
- Licence of the repo is CC0-1.0 (GitHub API). Last push 2026-12-01; 2 open issues. A commit dated 2026-10-15 corrected an EFL Cup 2020-21 forfeit, so cup files are still being maintained retroactively. — [repo API](https://api.github.com/repos/openfootball/england), [commits](https://github.com/openfootball/england/commits/master)
- Transfermarkt dataset `games.csv.gz` has competition `FAC` for seasons 2012 to 2025 (14 seasons, 2,014 rows; 2024 = 123 games, 2025 = 122). The competitions table has no League Cup competition at all (only `FAC`, `GBCS` Community Shield, `USC` UEFA Super Cup, plus domestic cups of other countries). — [competitions.csv.gz](https://pub-e682421888d945d684bcae8890b0ec20.r2.dev/data/competitions.csv.gz), [games.csv.gz](https://pub-e682421888d945d684bcae8890b0ec20.r2.dev/data/games.csv.gz) (I counted rows locally)
- TM `FAC` season 2025 (2025/26) has rounds First Round through Semi-Finals but NO `Final` row; the last game is dated 2026-04-26. Seasons 2023 and 2024 do have a `Final`. TM games dated up to 2026-07-06 exist elsewhere, so this is a gap in the cup, not a global cut-off. — local analysis of [games.csv.gz](https://pub-e682421888d945d684bcae8890b0ec20.r2.dev/data/games.csv.gz)
- TM cup scores fold penalty shoot-out kicks into the goal columns. Examples in the file: 2024/25 Third Round "Arsenal 4, Manchester United 6" (actual 1-1 a.e.t., pens 3-5 per the openfootball file), "Hednesford Town 8, Gainsborough Trinity 9", Community Shield 2024 "Manchester United 7, Manchester City 8", UEFA Super Cup 2025 "PSG 6, Tottenham 5". The openfootball file records the same Arsenal-United tie as `3-5 pen. 1-1 a.e.t. (1-1, 0-0)` (line 110 of [2024-25/facup.txt](https://raw.githubusercontent.com/openfootball/england/master/2024-25/facup.txt)). — local analysis of [games.csv.gz](https://pub-e682421888d945d684bcae8890b0ec20.r2.dev/data/games.csv.gz)
- Wikipedia season pages exist and are being edited now: "2025-26 FA Cup" (102,023 bytes, touched 2026-12-03) and "2025-26 EFL Cup" (69,313 bytes, touched 2026-11-30). Wikipedia is not an app-ready structured source: these need wikitext parsing like the app's existing manifest pages. — [MediaWiki API: 2025-26 FA Cup](https://en.wikipedia.org/w/api.php?action=query&prop=info&titles=2025%E2%80%9326_FA_Cup&format=json), [EFL Cup](https://en.wikipedia.org/w/api.php?action=query&prop=info&titles=2025%E2%80%9326_EFL_Cup&format=json)

### Inferences
- A clean extension of the current cup importer: add `openfootball/england/<season>/facup.txt` and `eflcup.txt` for 2019/20 to 2024/25 (2018/19 overlaps engsoccerdata and gives a free cross-check). Needs a new Football.TXT adapter, but the app already has one for OpenFootball CL files. The club names carry suffixes (`FC`, `AFC`, `Town`), so name mapping will follow the existing `ENGSOCCER_NAME_FIXES` pattern.
- Because TM sums shoot-out kicks into scores, linking TM cup games to archive matches by "agree on score" (as `linkTmGames` does) is likely to fail or mis-link for tied-then-penalties cup games. This is an inference from the observed rows, not a test of the app's code.
- For 2025/26 and later (current) cups, no free structured source exists at the moment: openfootball lacks the files and TM stops at the semi-finals. Wikipedia season pages are the only free full source (CC BY-SA text; the app already records licence and attribution per Wikipedia page).

### Gaps
- Whether openfootball cup files carry goal scorers: not checked beyond excerpts.
- Who won the 2025/26 FA Cup and League Cup: not looked up (not needed for the source assessment).
- Whether openfootball will add 2025-26 cup files: no commit or issue evidence found.

---

## Q2. Other missing competitions: Community Shield, UEFA Super Cup, Intercontinental Cup / Club World Cup, Cup Winners' Cup

### Takeaway
Community Shield and UEFA Super Cup are in the TM dataset for 2012 to 2025 only (one match per season, shoot-out scores folded in). Club World Cup 2000, 2005-2023 and 2025 exist in `openfootball/club-worldcup` (CC0). Pre-2012 Community Shield, Super Cup, the Intercontinental Cup and the Cup Winners' Cup have no free bulk dataset I could find; the practical sources are Wikipedia tables and RSSSF text pages.

### Cited Findings
- TM competitions include `GBCS` (community-shield) and `USC` (uefa-super-cup); 14 games each, seasons 2012 to 2025. Latest rows: GBCS 2025 Crystal Palace 5, Liverpool 4 (10 Aug 2025); USC 2025 Paris Saint-Germain 6, Tottenham 5 (13 Aug 2025). There is no 2026 Community Shield or 2026 Super Cup row. — [games.csv.gz](https://pub-e682421888d945d684bcae8890b0ec20.r2.dev/data/games.csv.gz) (local analysis)
- Wikipedia "List of FA Community Shield matches" has a Results table of 104 numbered editions from 1908 to 2026 with year, winners, score, runners-up, venue, attendance and references; it does not list scorers. — [Wikipedia](https://en.wikipedia.org/wiki/List_of_FA_Community_Shield_matches)
- Wikipedia has pages "2025 FA Community Shield", "2026 FA Community Shield", "2025 UEFA Super Cup", "2026 UEFA Super Cup" and "2025 FIFA Intercontinental Cup", all touched 2026-12-03. — [MediaWiki API check](https://en.wikipedia.org/w/api.php?action=query&prop=info&titles=2026_FA_Community_Shield&format=json)
- `openfootball/club-worldcup` (CC0-1.0, last push 2026-10-21) has folders 2000, 2005 to 2023 and 2025, with `*_clubworldcup.txt`, `-full.txt` and `-squads.txt` in `more/`. There is no folder for the pre-2000 Intercontinental Cup or the 1999 Toyota Cup (Manchester United v Palmeiras, 30 Nov 1999, Tokyo). — [repo tree](https://github.com/openfootball/club-worldcup), [license API](https://api.github.com/repos/openfootball/club-worldcup)
- TM includes `FIWC` only for the World Cup; it has no Club World Cup or Intercontinental Cup competition in its 65-row competitions table. — [competitions.csv.gz](https://pub-e682421888d945d684bcae8890b0ec20.r2.dev/data/competitions.csv.gz)
- Cup Winners' Cup 1990/91 (United's 1991 win): RSSSF's page `ec199091.html` covers all four 1990-91 UEFA competitions as fixed-width text lines with legs and aggregate (example: `Manchester United Eng Pecsi Munkas SC Hun 2-0 1-0 3-0`), with United's later ties and the final (15 May 1991, Rotterdam, Man Utd 2-1 Barcelona) in the same section. Its stated terms: "You are free to copy this document in whole or part provided that proper acknowledgement is given to the author" (James M. Ross and RSSSF). It has no scorers or lineups in the lines read. — [RSSSF 1990-91](https://rsssf.org/ec/ec199091.html)
- Wikipedia page "1990-91 European Cup Winners' Cup" exists (50,990 bytes), as do pages for the 1991 final. — [MediaWiki API check](https://en.wikipedia.org/w/api.php?action=query&prop=info&titles=1990%E2%80%9391_European_Cup_Winners%27_Cup&format=json)
- A web search for a downloadable Cup Winners' Cup results dataset returned only RSSSF and Wikipedia, no CSV or JSON. A GitHub repository search for these four competitions returned nothing, but that search call returned an empty result for all four queries, so treat "no GitHub dataset exists" as unverified. — [search result](https://rsssf.org/ec/ec199091.html)
- engsoccerdata `champs.csv` (European Cup/CL) ends at the 2017 season (last commit touching it 2020-04-12, "fix country codes"). The app already supplements with OpenFootball. — [champs.csv](https://raw.githubusercontent.com/jalapic/engsoccerdata/master/data-raw/champs.csv)
- Manchester United's own site hosts a MUTV "Full 90" replay of the 1999 Intercontinental Cup final v Palmeiras (1h 36m); the page does not state price or region. — [manutd.com](https://www.manutd.com/en/mutv/videos/detail/full-90-match-replay-1999-intercontinental-cup-v-palmeiras-in-tokyo)

### Inferences
- A frozen-manifest approach like the existing eleven Wikipedia pages would fit the Community Shield (one table, 1908 to 2026, with a conservative row floor). The Super Cup and Intercontinental Cup each have a Wikipedia list article too, but I did not fetch those two list pages.
- The Cup Winners' Cup is the hardest gap: a one-off RSSSF text parser or per-season Wikipedia pages (about 40 editions, 1960/61 to 1998/99) would be needed; RSSSF's reuse terms are permissive but require acknowledgement, and the format is fixed-width text, not structured.
- The 1999 Intercontinental Cup is relevant to United and is in neither openfootball nor TM.

### Gaps
- I did not fetch Wikipedia's UEFA Super Cup or Intercontinental Cup list pages, so their table structure is unverified.
- Intercontinental Cup coverage in Wikidata or RSSSF was not checked.
- The `rsssf.org` host responded (HTTP 200) from the research machine; whether it is filtered in Iran without a VPN is unknown.

---

## Q3. Current-season data without paying: openfootball coverage and other free sources

### Takeaway
OpenFootball's `football.json` carries domestic leagues only (no cups, no European competitions), and its 2026/27 data is about two months stale: the Premier League file has results only through Matchday 5 (20 Sept 2026). The `champions-league` repo has the full 2025/26 Champions League but no 2025/26 Europa or Conference League group/knockout files and no 2026/27 folder. football-data.org's free tier gives 12 competitions (incl. Premier League and Champions League) at 10 calls/minute with delayed scores, but excludes both English cups and Europa/Conference.

### Cited Findings
- `football.json` season folders run from 2010-11 to 2026-27 and include 2019/2020/2025/2026 calendar-year folders for other leagues. Every file in `2025-26` is a domestic league: at.1, at.2, be.1, de.1, de.2, en.1 to en.4, es.1, es.2, fr.1, fr.2, gr.1, it.1, it.2, nl.1, pt.1, sco.1, tr.1. `2026-27` holds only de.1, en.1, en.2, es.1, fr.1, it.1, nl.1, pt.1. No cup or European file exists. — [football.json tree](https://github.com/openfootball/football.json), [2026-27](https://github.com/openfootball/football.json/tree/master/2026-27)
- Transfermarkt `EL` and `UCOL` season 2025 (2025/26) rows run through the semi-final second legs (latest date 2026-05-07; 188 and 152 games) but contain NO `Final` row, while season 2024 has a `Final` for both. So TM is a free filler for the Europa and Conference League group and knockout games that `openfootball/champions-league` lacks for 2025/26, minus the final. The same pattern (every 2025 final missing) also holds for the FA Cup. I did not check whether TM Europa/Conference shoot-out scores are folded the way its domestic-cup scores are. — local analysis of [games.csv.gz](https://pub-e682421888d945d684bcae8890b0ec20.r2.dev/data/games.csv.gz)
- `football.json` 2025-26 `en.1.json` is complete: 380 matches, last Matchday 38 (West Ham 3-0 Leeds, 2026-05-24). — [en.1.json](https://raw.githubusercontent.com/openfootball/football.json/master/2025-26/en.1.json)
- `football.json` 2026-27 `en.1.json` has 380 fixtures but only 50 with scores; the last played match is Matchday 5, Fulham 1-1 Manchester United, 2026-09-20. — [en.1.json](https://raw.githubusercontent.com/openfootball/football.json/master/2026-27/en.1.json)
- The repo's last "auto-update" commit is 2026-09-22 (week 39); the only commit since is 2026-12-03, a README/example change (#57). The README says the files "get auto-updated once a day (5 o'clock UTC)" from upstream Football.TXT, with a caveat that upstream Football.TXT has "for now no automatic (daily) update". — [commits](https://github.com/openfootball/football.json/commits/master), [README](https://github.com/openfootball/football.json)
- The upstream `openfootball/england` 2026-27 Premier League file has results through Matchday 6 (Sat 10 to Mon 12 Oct 2026); Matchdays 7 to 38 have no scores. The newest commit (2026-12-01, #70) says the contributor "will add the remaining results", so updates are manual and community-driven. — [2026-27/1-premierleague.txt](https://raw.githubusercontent.com/openfootball/england/master/2026-27/1-premierleague.txt), [commit list](https://github.com/openfootball/england/commits/master)
- `openfootball/champions-league` 2025-26 has `cl.txt`, `clq.txt`, `confq.txt`, `elq.txt` only: the league-phase/knockout Champions League file is complete through the final (Sat 30 May, PSG 4-3 pens Arsenal after 1-1 a.e.t.), but there are no `el.txt` or `conf.txt`. 2024-25 has all six files. There is no 2026-27 folder. Last push 2026-07-02 ("auto-update week 27"). — [2025-26 tree](https://github.com/openfootball/champions-league/tree/master/2025-26), [cl.txt](https://raw.githubusercontent.com/openfootball/champions-league/master/2025-26/cl.txt), [2024-25 tree](https://github.com/openfootball/champions-league/tree/master/2024-25)
- football-data.org free tier: 12 competitions (FIFA World Cup, UEFA Champions League, Bundesliga, Eredivisie, Brasileirao Serie A, Primera Division, Ligue 1, Championship, Primeira Liga, European Championship, Serie A, Premier League); "Scores delayed, Fixtures, Schedules, League Tables"; 10 calls/minute; "free forever". Paid tiers are 12/49/99/199 EUR per month. FA Cup, League Cup, Europa League and Conference League are not in the free list. — [pricing](https://www.football-data.org/pricing), [coverage](https://www.football-data.org/coverage)
- football-data.org policies: unregistered clients get 100 requests per 24 hours and only the area and competition list; registered free plan is 10 requests/minute; lineups/bookings/subs/goals are folded in match lists unless `X-Unfold-*` headers are sent. — [API policies](https://docs.football-data.org/general/v4/policies.html)
- football-data.org free-tier historical depth (which past seasons the free token can read) is NOT stated on the pages I read. — [coverage](https://www.football-data.org/coverage)
- `football-data.co.uk` (free CSV results with referee, shots and cards for English leagues; third-party summaries say detailed stats start 2000/01 and results from 1993/94): from the research machine the TLS handshake was reset (`SSL_ERROR_SYSCALL`, curl exit 52) and a plain-HTTP request failed, so I could not verify files, coverage or terms. — local `curl` test; secondary source: [DataHub mirror summary](https://datahub.io/core/english-premier-league)

### Inferences
- The app's keyless current desk (`fixtures` kind from football.json) will show a Premier League table frozen at Matchday 5 until someone updates upstream; the freshness line (`football.fixtures.latestResult`) should expose this honestly. The same stall affects openfootball's own `england` repo (Matchday 6 on 1 Dec).
- For 2025/26 Europa and Conference League, TM `EL`/`UCOL` is a free bulk filler up to the semi-finals (no finals). Dataset updates are paused, so it cannot cover 2026/27.
- No free source covers current-season (2026/27) FA Cup, League Cup, Europa League or Conference League results in bulk. Candidates are Wikipedia season pages (updated daily, parse needed) or API-Football (100/day free, see Q5; not verified for current cups).
- football-data.org would add current Premier League, Championship and Champions League results at no cost, but it needs a registered token and may be unreachable (`api.football-data.org` returned HTTP 403 to a bare request from the research machine, which is expected without a token; reachability was not otherwise tested).

### Gaps
- Guardian terms and API-Football pricing were not retrieved from archived copies: an attempt to fetch Wayback copies of the pages that had refused scripted requests was denied by the session's permission classifier and was not retried. Both remain gaps.
- football-data.org free-tier historical access: unverified.
- Whether `football-data.co.uk` is blocked in Iran or only from this VPN exit: unknown.
- FotMob has no API terms research here (it is link-only in the app).

---

## Q4. Match reports and narrative text (Guardian, BBC, Wikipedia)

### Takeaway
The Guardian Open Platform developer key is free for non-commercial use, includes article text, and is rate-limited to 1 call/second and 500 calls/day. I could not read the Guardian's terms page (403 to automated fetch), so whether local storage of article text is permitted is unverified. BBC Sport was not researched.

### Cited Findings
- Guardian Open Platform "Developer" key: "for any non-commercial usage"; up to 1 call per second; up to 500 calls per day; access to article text; access to over 1,900,000 pieces of content; free for non-commercial usage. The "Commercial" key lists "training models for generative artificial intelligence services, text and data mining solutions" among commercial use cases. — [Open Platform access page](https://open-platform.theguardian.com/access/)
- The terms-and-conditions link on that page points to `theguardian.com/open-platform/terms-and-conditions`, which returned HTTP 403 to a scripted request. A forum post says Section 6(g) bars machine-learning/text-mining use; I could not verify its wording. A 2009 blog says the original terms allowed storing content for up to 24 hours (very old, probably superseded). — [terms URL](https://www.theguardian.com/open-platform/terms-and-conditions), [Simon Willison 2009](https://simonwillison.net/2009/Mar/10/openplatform/)
- An API directory describes the Content API as covering content "published since 1999" with section, tag and date filters and full body text. This is a third-party description. — [apis.io Guardian](https://apis.io/providers/guardian/)
- The Content API host `content.guardianapis.com` resolved and answered HTTP 401 for the literal key `test` (no longer a working demo key), so a registered key is required. — local `curl` test
- Wikipedia match-level articles exist only for notable matches (finals, famous ties); season pages cover tables and results. The app already stores plain-text extracts with revision, licence and attribution. — [football.md, article record](../../../architecture/football.md)
- `www.theguardian.com` returned HTTP 403 to a bare request, probably a bot challenge. — local `curl` test

### Inferences
- A legitimate personal-use pattern would be a button-triggered search per match (query by teams and date, save URL, headline, trail text, byline, date), and display a link to the Guardian page rather than storing full body text, until the terms are read. This is a risk-reducing recommendation, not a verified permission.
- Match reports back to 1999 are plausible via the Guardian but depth for any given 1999-2010 match is unverified.

### Gaps
- Guardian terms on caching, local storage and attribution: unread (403).
- Whether the Guardian archive actually contains a match report for each United match 1999-2010: not tested (no key).
- BBC Sport (no public API; scraping likely against terms): not researched.

---

## Q5. Full-match video beyond Premier League Archive, Footballia and MUTV

### Takeaway
Two official sources the app does not mention: UEFA.tv (free with registration, per a 2020 UEFA article) listed six classic Manchester United full matches from 1998/99 to 2010/11, and manutd.com MUTV has "Full 90" / "Match Rewind in full" replays. Their current availability is unverified; UEFA's article is six years old. The Premier League's own page claims full replays back to 1992/93, which conflicts with the app's 2008/09 assumption (see findings).

### Cited Findings
- Premier League Archive: full-match replays plus 3-, 8- and 20-minute highlights; requires joining and signing in to myPremierLeague; replays can also be reached from a match's Recap tab, "Related Content". — [PL: The Archive news page](https://www.premierleague.com/en/news/4345626)
- CONFLICT on full-replay coverage. The Premier League's own Archive overview page says you can "watch three, eight, or 20-minute highlights, or full-match replays, from any game between 1992/93 and 2024/25", with no season-by-season breakdown and no statement that any season is highlights-only. The NaviHUB notes (football.md) and the task brief say full replays exist only from 2008/09. The official page contradicts that on its face, but a season breakdown is absent, so which pre-2008/09 matches actually carry a full replay is unresolved and needs a hand check of one 1999-2007 United match page. — [PL Archive overview](https://www.premierleague.com/en/welcome/the-archive/overview), [football.md](../../../architecture/football.md)
- UEFA.tv (article dated 10 June 2020): classic Champions League games "to watch in full and for free"; registration appears to be needed. On-demand list includes 1998/99 Juventus v Manchester United (semi-final second leg) and Manchester United v Bayern (final); 2002/03 Manchester United v Real Madrid (quarter-final second leg); 2006/07 AC Milan v Manchester United (semi-final second leg); 2008/09 Barcelona v Manchester United (final); 2010/11 Barcelona v Manchester United (final). — [UEFA article](https://www.uefa.com/uefachampionsleague/news/025b-0f0149b814c5-12150b4f548e-1000--watch-classic-games-on-uefa-tv/)
- MUTV "Premier League Collection: 1990s" lists 1998/99 matches (United 2 Leicester 2, Arsenal 3 United 0, etc.) at about 23 minutes each, each tagged "Upgrade to Watch", so they look like condensed, subscription programmes. — [manutd.com collection](https://www.manutd.com/en/mutv/collections/premier-league-collection-1990s)
- MUTV also has a full-length "Match Rewind in full: Juventus 2, United 3 on 21 April 1999" and a "Full 90" for the 1999 Intercontinental Cup final (1h 36m). Pricing and region lock not stated. — [match rewind page](https://www.manutd.com/en/videos/detail/match-rewind-in-full-juventus-2-united-3-on-21-april-1999), [Full 90 page](https://www.manutd.com/en/mutv/videos/detail/full-90-match-replay-1999-intercontinental-cup-v-palmeiras-in-tokyo)
- A 2020 Bleacher Report piece said B/R Live offered free full replays of 11 Champions League finals including 1999 and 2008; likely stale. — [B/R](https://bleacherreport.com/articles/2889245-every-uefa-champions-league-final-you-can-watch-free-on-br-live)
- Search results showed unofficial full-match uploads of 1999 United games on Dailymotion; their licensing is unclear and I treat them as unofficial. — [example](https://www.dailymotion.com/video/x91qcoa)
- I found no official Premier League Archive or MUTV YouTube upload of a 1999 United full match. — [UEFA article](https://www.uefa.com/uefachampionsleague/news/025b-0f0149b814c5-12150b4f548e-1000--watch-classic-games-on-uefa-tv/) (absence of evidence)
- Reachability from the research machine: `footballia.net` 200, `www.premierleague.com` 200, `www.manutd.com` 307 (redirect), `archive.org` 200, `www.uefa.com` TLS completes but the bare request timed out. — local `curl` tests

### Inferences
- The UEFA.tv list is a ready-made checklist of six United classics (1998/99 to 2010/11: two in 1998/99, then 2002/03, 2006/07, 2008/09 and 2010/11) to paste as links, matching the app's "pasted link" model. Nothing here can be looked up automatically.
- Footballia's terms and licensing for Manchester United 1999-2010 matches were not researched; its legality is unverified.

### Gaps
- Whether UEFA.tv still hosts these classics in 2026: unverified.
- archive.org holdings of full United matches: not searched (reachable only).
- Official club or league YouTube channels for full classic matches: none found, not exhaustively searched.

---

## Q6. Other enrichment: kits, managers, venues, player careers, crest history

### Takeaway
Wikidata (CC0) already answers manager tenures, venues and careers via the SPARQL endpoint the app can reach; kits are a Wikipedia/Commons template system, not structured data, so they are harder. TM games add manager names per match for 2012 onward.

### Cited Findings
- Wikidata structured data is released under CC0; other namespaces are CC BY-SA 4.0. — [Wikidata:Licensing](https://www.wikidata.org/wiki/Wikidata:Licensing)
- A live SPARQL query for Manchester United's head-coach statements (P286 on Q18656) returned 13 rows with start and end dates, from Alex Ferguson (1986-11-06 to 2013-06-30) up to Mauricio Pochettino (from 2026-11-18). Interim spells are present for Michael Carrick, Darren Fletcher and Ruud van Nistelrooy. I only read the last 13 rows, which was the whole result set. — [query.wikidata.org](https://query.wikidata.org/sparql) (test run 2026-12-06)
- Wikipedia's Football kit template renders kits from pattern images on Commons using colour parameters; documentation points to the Commons category "Football kit templates" and says it is used in club and club-season infoboxes. Data is stored per template page, per season, not as one structured dataset. — [Template:Football kit/doc](https://en.wikipedia.org/wiki/Template:Football_kit/doc)
- TM `games.csv` includes `home_club_manager_name`, `away_club_manager_name`, `stadium`, `attendance`, `referee`, `home_club_formation`, `away_club_formation` per game for 2012 onward. — [games.csv.gz header](https://pub-e682421888d945d684bcae8890b0ec20.r2.dev/data/games.csv.gz)
- The app already uses Wikidata for club colours, stadium and capacity, and player position, height, birthplace and nationality. — [football.md](../../../architecture/football.md)

### Inferences
- Manager tenures for English clubs 1999 to 2010 are a cheap Wikidata P286 batch (CC0). For Manchester United the 13 statements cover 1986 onward, so the 1999-2010 window (Ferguson throughout) is covered but nothing before 1986 is (Wikidata holds no earlier head-coach statements for the club in this result). Completeness for lower-profile clubs and interim spells was not tested and needs spot checks.
- Kit history is the lowest value-for-effort item: no structured dataset, only template pages and images. Crest history (Commons file revision history) was not researched.

### Gaps
- Crest history sources: not researched.
- Kit data licence and bulk form: only the template docs were read.
- Wikidata completeness for non-Manchester-United clubs: not measured.

---

## Q7. Health of current sources

### Takeaway
Three signals matter most. (1) Transfermarkt datasets updates are paused indefinitely since mid-July 2026 (games end 2026-07-06), though the R2 URL still serves. (2) engsoccerdata updated `england.csv` once in Feb 2026 and covers up to 2024/25 only; cups and European Cup files are frozen at 2018/2017. (3) OpenFootball is alive but its current-season results are manual and weeks behind; some old seasons are being corrected (1999-00 dates shifted a day on 2026-12-01).

### Cited Findings

**engsoccerdata**
- Last push 2026-02-08; recent commits that day are "check england5_current()", "add england5 fifth tier", "update england5", and 2026-02-07 "update greece/turkey". 30 open issues. README: "Feb 2026 update: beginning to update all results to end of 24/25". Prior bulk update noted in README: Nov 2022. — [repo](https://github.com/jalapic/engsoccerdata), [commits](https://github.com/jalapic/engsoccerdata/commits/master)
- `england.csv`: last touched 2026-02-06 ("england up to 2025; v1.8"); before that 2022-11-05. The file's last season value is 2024 and last row is 2025-05-25 (Tottenham 1-4 Brighton; Wolves 1-1 Brentford). It does NOT contain 2025/26. Columns: Date, Season, home, visitor, FT, hgoal, vgoal, division, tier, totgoal, goaldif, result. — [england.csv](https://raw.githubusercontent.com/jalapic/engsoccerdata/master/data-raw/england.csv)
- Licence: the GitHub API reports no licence; the R `DESCRIPTION` says `License: GPL (>= 2)` (version 0.1.8, 2020-10-24); the data itself has no separate licence text I could find. Treat as "no explicit data licence, compiled from third-party sources". — [DESCRIPTION](https://github.com/jalapic/engsoccerdata/blob/master/DESCRIPTION)
- The repo's data folder also holds `england5.csv`, `england_nonleague.csv`, `englandplayoffs.csv`, `deductions.csv`, `teamnames.csv` (not used by the app per football.md). — [data-raw](https://github.com/jalapic/engsoccerdata/tree/master/data-raw)

**OpenFootball** (all CC0-1.0 per GitHub API)
- `football.json`: last push 2026-12-03 (a docs change); last data auto-update 2026-09-22; 3 open issues. — [commits](https://github.com/openfootball/football.json/commits/master)
- `champions-league`: last push 2026-07-02 (2026-05-28 README edits); 0 open issues; no 2026-27 data yet, and no 2025-26 Europa or Conference files. — [repo](https://github.com/openfootball/champions-league)
- `england`: last push 2026-12-01; 2 open issues. 2026-12-01 commits include "1999-00 Premier League: shift every match date forward one day (#65) (#68)" and "Fix five match dates and three half-time scores reported in #66 (#69)". 2026-10-15: EFL Cup 2020-21 forfeit fix (#63). — [commits](https://github.com/openfootball/england/commits/master)
- `internationals` (a mirror of the Jurisoo international results, football.TXT, by tournament and year): CC0, last push 2026-08-24. `martj42/international_results` (the source the app uses): CC0-1.0, last push 2026-11-23, commits 2026-11-18/19/23. — [internationals](https://github.com/openfootball/internationals), [international_results](https://github.com/martj42/international_results)
- The earlier `openfootball/europe-championship` path 404s; Euros data lives in `openfootball/euro` (folders to 2028). — [GitHub API check](https://api.github.com/repos/openfootball/europe-championship)

**Transfermarkt datasets (`dcaribou/transfermarkt-datasets`)**
- Licence CC0-1.0. Latest repo push 2026-09-05. The README banner: "Updates are paused. The dataset is current to 6 July 2026." `games` and `game_events` end 2026-07-06; `appearances` 2026-06-28; `player_valuations` 2026-06-12; `players` has no squads beyond `last_season` 2025; `transfers` includes announced transfers as of 11 July, so the 2026 summer window is "incomplete, not absent"; no estimated date to resume. — [README](https://github.com/dcaribou/transfermarkt-datasets), [announcement #383](https://github.com/dcaribou/transfermarkt-datasets/discussions/383)
- Cause stated by the maintainer: the collection step returns no data since mid-July because upstream pages "are no longer reliably reachable from GitHub Actions runners" (the data's upstream is Transfermarkt web pages, a terms-of-service risk the dataset's CC0 label does not remove). Maintainer: "a free project I maintain in my spare time", no ETA; last thread comment 2026-12-02 asks for progress with no answer. — [announcement #383](https://github.com/dcaribou/transfermarkt-datasets/discussions/383)
- The hosting URL the README still links is `https://pub-e682421888d945d684bcae8890b0ec20.r2.dev/data/transfermarkt-datasets.zip`. On 2026-12-06 it returned 200, `Content-Length: 241129627`, `Last-Modified: 2026-09-05`, Cloudflare. The per-table files (`games.csv.gz`, `competitions.csv.gz`) on the same host also download. There is a DuckDB at the same base path, and a Kaggle mirror ("up to date with the most recent successful build (5 August)"). — [README download links](https://github.com/dcaribou/transfermarkt-datasets), local `curl -I`
- Recent commits are maintenance only: 2026-09-05 "Always quote exported CSVs and trim stray commas from names" and "Flag paused updates"; 2026-08-05 scraper pin/bump and removal of the data.world integration; 2026-08-03 fix for a transfers null response erasing history (#378). The CSV quoting change on 2026-09-05 means a file re-uploaded that day is different from older copies. — [commits](https://github.com/dcaribou/transfermarkt-datasets/commits/master)
- Scope: 65 competitions, 12 tables; games include `FAC`, `GBCS`, `USC`, `CL`, `EL`, `UCOL` (Conference from 2021), `GB1` and others for seasons 2012 to 2025. — [competitions.csv.gz](https://pub-e682421888d945d684bcae8890b0ec20.r2.dev/data/competitions.csv.gz)

**API-Football (API-Sports)**
- Free plan: 100 requests per day (the official pricing page itself returned 403, so this is from a search-result snippet of that page plus a third-party comparison article, not a page I read directly); reset at 00:00 UTC; "entire API" access, no card. Per-minute limit conflicting across sources (10/min vs 30/min). Pro plan listed at $19/month, 7,500 requests/day. — [pricing snippet](https://www.api-football.com/pricing), [comparison](https://www.thestatsapi.com/blog/thestatsapi-vs-api-football)
- Whether the free plan restricts which seasons are readable: NOT found on any primary page. The pricing page returned HTTP 403 with a Cloudflare JavaScript challenge to scripted requests; `www.api-football.com`, `v3.football.api-sports.io` and `media.api-sports.io` each returned 403 to a bare request from the research machine (expected without a key or challenge solution). — local `curl` tests

**StatsBomb open data**
- Active: last repo push 2026-09-07 (labels check); last data commit 2026-05-26 "Added 1647 new games, updated 1213 games"; releases: none. GitHub reports licence `NOASSERTION`; the README says to credit StatsBomb and use their logo if you publish research, with the user agreement in `LICENSE.pdf` (not read). — [repo](https://github.com/statsbomb/open-data)
- `competitions.json` has 80 competition-season rows. England men: Premier League 2003/04 and 2015/16 only. Other relevant men's rows: Champions League 1970/71 to 1972/73, 1999/2000, 2003/04, 2004/05, 2006/07, then 2008/09 to 2018/19 (2005/06 and 2007/08 are absent); La Liga 2004/05 to 2020/21 (plus 1973/74); Serie A 1986/87 and 2015/16; World Cup 1958 to 2022 (selected); Euro 2020 and 2024; UEFA Europa League 1988/89. No 2025/26 men's competition. — [competitions.json](https://raw.githubusercontent.com/statsbomb/open-data/master/data/competitions.json)

**Wyscout public dataset (Figshare)**
- Still online. The "Soccer match event dataset" collection (modified 2020-01-28, 12 articles) holds `events.zip` (77,323,413 bytes, matches the app's "about 74 MB") and `matches.zip`, both published 2019 with no revision since. Figshare's API licence field for the events article is empty; the app's CC BY 4.0 claim comes from the dataset's Nature Scientific Data paper and is not independently verified here. No newer releases exist. — [Figshare API: Events](https://api.figshare.com/v2/articles/7770599), [collection](https://api.figshare.com/v2/collections/4415000)

**TheSportsDB**
- Free tier: 30 requests/minute (free), 100/min Premium (Single Developer $9/month), 120/min Small Business ($20/month). The docs' free key is `123`; the site says methods were limited because the free API "became too popular and was abused". — [pricing](https://www.thesportsdb.com/pricing), [documentation](https://www.thesportsdb.com/documentation)
- Terms: local caching of API data is allowed ("You may import data from our official API endpoints and store it locally"); "Please do not scrape our website"; the free API is for "develop[ing] and testing your projects"; Premium covers "personal, non-commercial apps". Artwork marked unknown licence must not be used publicly. — [Terms of Service](https://www.thesportsdb.com/docs_terms_of_use.php)

### Inferences
- The biggest risk is not a broken URL but a frozen one: the app's Transfermarkt step (a button-driven bulk download) will keep succeeding while delivering no 2026/27 data, so "success" and "current" diverge. The app should show the dataset's latest game date after install (a freshness line, like `football.fixtures.latestResult`).
- The fixed R2 URL has had no change since 2026-09-05. A `pub-*.r2.dev` host is Cloudflare's public development URL, which can be revoked or rate-limited (general Cloudflare behaviour, not verified in this session); a pinned Kaggle mirror or a local cached copy of the last good zip is the fallback.
- engsoccerdata is bursty (2019, 2022-11, 2026-02); do not expect 2025/26 before 2027. For 2025/26 league results the app must rely on openfootball (the `england` repo has a full 2025-26 Premier League with scorers; the app already uses football.json for the last-two-season domestic desk).
- Old-season corrections in openfootball (1999-00 shifted by one day) mean the app's Football.TXT caches should be re-fetched on demand, and any frozen alias/match keys that include a date (e.g. `source ids omit the date` per football.md) are the safer design.
- TheSportsDB terms literally describe the free key as for development and testing; the owner's personal, button-triggered use matches Premium's "personal, non-commercial apps" wording, so there is a mild terms mismatch to be aware of ($9/month would put it on the stated footing). This is an interpretation of the quoted terms, not legal advice.

### Gaps
- API-Football free-plan season window: unverified.
- Whether `pub-e682421888d945d684bcae8890b0ec20.r2.dev` is reachable from an unproxied Iranian connection: unknown.
- StatsBomb `LICENSE.pdf` text: not read.
- Whether the Wyscout dataset's licence is CC BY 4.0: unverified here.
- Whether the Kaggle copy needs a login to download: not tested (the Kaggle homepage returned 200).

---

### Reachability from the research machine (2026-12-06, probably VPN, exit country TR)

Hosts answering HTTP 200/301/307: raw.githubusercontent.com, github.com, api.github.com, `pub-*.r2.dev` (files 200), www.thesportsdb.com, en.wikipedia.org, commons.wikimedia.org, query.wikidata.org, api.figshare.com, figshare.com (202), content.guardianapis.com (401 without key), footballia.net, www.premierleague.com, www.manutd.com, rsssf.org, archive.org, www.transfermarkt.com, www.fotmob.com, www.kaggle.com.
Challenged or refused: www.api-football.com, v3.football.api-sports.io, media.api-sports.io, api.football-data.org (403 without token), fbref.com (403), www.theguardian.com (403).
Failed to connect: www.football-data.co.uk (TLS reset, exit 52), `www.uefa.com` (TLS fine but request timed out).
