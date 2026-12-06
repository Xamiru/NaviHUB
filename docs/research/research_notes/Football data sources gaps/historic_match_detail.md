# Historic football match detail: free sources for English football 1992-2012 (Manchester United 2000s first)

Researched 2026-12-06 from the laptop (`/media/xamir/Anglo/NaviHUB`). "Measured" means I downloaded the file and counted it myself during this session; the cited URL is where the file lives. Scratch copies were kept in the session scratchpad only, nothing was written to the app or the library.

## 1. Which structured bulk datasets give pre-2012 English scorers, cards, substitutions, referees, attendances and lineups?

### Takeaway
One bulk dataset, `schochastics/football-data`, already holds minute-level scorers for the English Premier League, FA Cup and League Cup (plus Champions League) from 1990/91, and its second JSON folder adds cards (from 2002/03) and substitutions (reliably from 2003/04) for Premier League seasons. football-data.co.uk covers referee, shots, corners, fouls and cards per Premier League match from 2000/01. No free bulk dataset found has pre-2012 English lineups, apart from the Kaggle European Soccer Database (starting XIs plus complete goal, card and assist events for Premier League 2008/09 to 2011/12; no substitutes) and a handful of StatsBomb matches.

### Cited Findings

**schochastics/football-data (best single find; not yet used by the app)**
- Licence: "made available under the Open Data Commons Attribution License"; last repository commit 2026-03-24 ("update club ratings"); the README's last dated note is 11/2024 — [README](https://raw.githubusercontent.com/schochastics/football-data/master/README.md), [commits API](https://api.github.com/repos/schochastics/football-data/commits?per_page=1)
- The README does not name the data source for the goal files. It says `data/goals_time` covers "the Top 15 European Leagues (according to the UEFA 5 year rating 2004), the Champions League and Euro League, and a few national cups"; `data/goals_time_2` "contains more details like yellow cards and substitutions"; `data/formations` is lineups — [README](https://raw.githubusercontent.com/schochastics/football-data/master/README.md)
- `data/goals_time` is one CSV per competition: `eng-premier-league.csv` (3.4 MB), `eng-fa-cup.csv` (1.1 MB), `eng-league-cup.csv` (1.1 MB), `champions-league.csv` (1.0 MB), plus other leagues — [folder listing](https://api.github.com/repos/schochastics/football-data/contents/data/goals_time)
- CSV columns (measured): `scoring_player, scoring_team, time, GH, GA, game, date, season`. One row per goal; `GH`/`GA` is the running score; `game` is a string like `Manchester United vs. Bolton Wanderers 4:0`; `time` is text and can be `90+4`; players are full names with no ids, teams are full club names — [eng-premier-league.csv](https://raw.githubusercontent.com/schochastics/football-data/master/data/goals_time/eng-premier-league.csv)
- Premier League file (measured): 35,830 goal rows, seasons 1990-1991 to 2024-2025. For every season 1992/93 to 2011/12 the number of goal rows equals the final score total in 100% of the games present (e.g. 2003-2004: 339 of 339 games with goals). Goalless games are absent by construction (380 - 339 = 41 in 2003/04), so a 0-0 must be inferred from `england.csv` — [eng-premier-league.csv](https://raw.githubusercontent.com/schochastics/football-data/master/data/goals_time/eng-premier-league.csv)
- "Absent means goalless" holds (measured): the number of distinct games in the Premier League file equals 380 minus the 0-0 games counted from football-data.co.uk's E0 CSV in every season from 1998/99 to 2011/12 (e.g. 2003/04: 339 games in file, 41 goalless, 380 total; 2008/09: 338 and 42). No game is missing entirely in those seasons — [eng-premier-league.csv](https://raw.githubusercontent.com/schochastics/football-data/master/data/goals_time/eng-premier-league.csv), [football-data 2003/04 CSV](http://web.archive.org/web/2024/https://www.football-data.co.uk/mmz4281/0304/E0.csv)
- Manchester United in that file (measured): 36 league games with goals for 2003/04 (the other 2 were goalless), the FA Cup file has all 6 of United's 2003/04 ties, the League Cup file 2 (Leeds 3-2 after extra time labelled "n.V.", West Brom), and the Champions League file 8 — [eng-fa-cup.csv](https://raw.githubusercontent.com/schochastics/football-data/master/data/goals_time/eng-fa-cup.csv), [eng-league-cup.csv](https://raw.githubusercontent.com/schochastics/football-data/master/data/goals_time/eng-league-cup.csv), [champions-league.csv](https://raw.githubusercontent.com/schochastics/football-data/master/data/goals_time/champions-league.csv)
- Gaps inside the Champions League file (measured): season `2010-2011` is absent from the file entirely; `2008-2009` is present (33 games) but contains no Manchester United game at all, so United's 2008/09 run to the final is missing; `2005-2006` lists 3 United games, which is probably all that had goals (United's other group games that season are not in the file; I did not confirm they were 0-0) — [champions-league.csv](https://raw.githubusercontent.com/schochastics/football-data/master/data/goals_time/champions-league.csv)
- Minute accuracy against Wikipedia (measured, Manchester United 2003/04 league, 37 matches with parsable Wikipedia minutes): file minutes equal Wikipedia's in 28 matches, differ by exactly one minute in 4, and by 1-2 minutes otherwise in 5. Neither source is authoritative; this is source disagreement, not a systematic offset. FA Cup final and Northampton tie minutes were identical — [file](https://raw.githubusercontent.com/schochastics/football-data/master/data/goals_time/eng-premier-league.csv), [Wikipedia wikitext](https://en.wikipedia.org/w/index.php?title=2003%E2%80%9304_Manchester_United_F.C._season&action=raw)
- Own goals are credited to the team that benefits (Hargreaves' own goal at Northampton, 2004-01-25, has `scoring_team` Manchester United) and there is no penalty/own-goal flag column (measured) — [eng-fa-cup.csv](https://raw.githubusercontent.com/schochastics/football-data/master/data/goals_time/eng-fa-cup.csv)
- Cup and Champions League row counts vs scores (measured): FA Cup 65-73 of 69-76 games per season in 1999-2004 have goal rows equal to the score; the League Cup ratio looks like 50% but that is because the `game` label carries "n.V."/"i.E." suffixes my check could not parse, so treat League Cup completeness as unverified — same files as above
- `data/goals_time2/` is one JSON per league-season, e.g. `england_premier-league-2003-2004.json` (867 KB), `england_*` from 2000-2001 to 2024-2025; the cup competitions are not in this folder — [folder listing](https://api.github.com/repos/schochastics/football-data/contents/data/goals_time2)
- JSON shape (measured): a list of 380 matches, each `{league, home, away, GH, GA, date, incident: {incidents: [...], metadata: [{venue, city, capacity}]}}`; incident types seen in 2003/04: `Goal`, `Own goal`, `Yellow Card`, `Red Card`, `Substitution` (with `player_out`/`player_in`), `Penalty Awarded`; each has `team` (home/away) and a `minute` like `"22'"`; players are abbreviated ("van Nistelrooy R.") with no ids; team slugs look like `manchester-united`, `fc-liverpool` — [england_premier-league-2003-2004.json](https://raw.githubusercontent.com/schochastics/football-data/master/data/goals_time2/england_premier-league-2003-2004.json)
- `goals_time2` coverage for the Premier League (measured): 2000-2001 and 2001-2002 files have incidents for only 9 and 6 matches; 2002-2003 has them for 379 matches but substitutions for only 220; from 2003-2004 to 2011-2012 every one of 380 matches has incidents and substitutions in 358-380 of them, cards in 345-362 of them — [2000-2001](https://raw.githubusercontent.com/schochastics/football-data/master/data/goals_time2/england_premier-league-2000-2001.json), [2003-2004](https://raw.githubusercontent.com/schochastics/football-data/master/data/goals_time2/england_premier-league-2003-2004.json)
- `goals_time2` goal lists are incomplete (measured): in 2003/04 the file has 944 goal incidents against 1,012 goals scored, 62 matches under-reported, none over-reported; 2008/09 has 876 of 942; 2011/12 has 1,002 of 1,066. Three of United's 38 matches in 2003/04 mismatch (Chelsea away and Liverpool at home have zero goal incidents) — [2003-2004 file](https://raw.githubusercontent.com/schochastics/football-data/master/data/goals_time2/england_premier-league-2003-2004.json)
- Lineup files in this repo exist only for 2017/18 and 2019/20 Premier League (`formations_1718_...`, `lineups_1920_...`), outside the target era — [folder listing](https://api.github.com/repos/schochastics/football-data/contents/data/formations)

**football-data.co.uk (referee, shots, cards, per match)**
- All data is described as free: "As for Football-Data, all data is now FREE!!!"; files are CSV/Excel, "updated twice weekly"; match statistics for UK leagues are acknowledged as coming from Sportinglife "until 2011/12 season" and BBC Football from 2012/13 — [data.php (Wayback copy)](http://web.archive.org/web/2024/https://www.football-data.co.uk/data.php)
- No licence text was found on the pages read; the stated terms are only "free". Treat as free-to-download, rights not formally granted — [data.php (Wayback copy)](http://web.archive.org/web/2024/https://www.football-data.co.uk/data.php)
- File pattern: `mmz4281/<YYZZ>/E0.csv` for the Premier League (E1-E3 and EC for lower divisions), one file per season, about 60-105 KB each — [example 2003/04](http://web.archive.org/web/2024/https://www.football-data.co.uk/mmz4281/0304/E0.csv)
- Columns by season (measured on Wayback copies of the CSVs; the meaning of `HHW/AHW` (hit woodwork), `HO/AO` (offsides), `HBP/ABP` (booking points) is my recall, because `notes.txt` was not retrieved — Wayback returned the site's HTML homepage for it, so these meanings are unverified): 1993/94-1994/95 results only (`Div,Date,HomeTeam,AwayTeam,FTHG,FTAG,FTR`); 1995/96-1999/00 add half-time score; 2000/01 and 2001/02 add `Attendance, Referee, HS, AS, HST, AST, HHW, AHW, HC, AC, HF, AF, HO, AO, HY, AY, HR, AR, HBP, ABP`; 2002/03 onward drop attendance, offsides and woodwork and keep `Referee, HS, AS, HST, AST, HF, AF, HC, AC, HY, AY, HR, AR` — [2000/01 CSV](http://web.archive.org/web/2024/https://www.football-data.co.uk/mmz4281/0001/E0.csv), [2003/04 CSV](http://web.archive.org/web/2024/https://www.football-data.co.uk/mmz4281/0304/E0.csv)
- Fill rate (measured): `Referee`, shots, shots on target, corners, fouls, yellow and red cards are populated for 380 of 380 matches in every season from 2000/01 to 2011/12; `Attendance` is populated for 380 (2000/01) and 379 (2001/02) only — [2000/01 CSV](http://web.archive.org/web/2024/https://www.football-data.co.uk/mmz4281/0001/E0.csv) through [2011/12 CSV](http://web.archive.org/web/2021/https://www.football-data.co.uk/mmz4281/1112/E0.csv) (the 2005/06, 2010/11 and 2011/12 files were only served by Wayback snapshots from 2020 and 2021)
- Example row (Manchester United 4-0 Bolton, 2003-08-16): `P Durkin`, shots 13-15, on target 6-5, fouls 12-8, corners 8-4, yellows 0-4, reds 0-0 — [2003/04 CSV](http://web.archive.org/web/2024/https://www.football-data.co.uk/mmz4281/0304/E0.csv)
- Identity: club names are short forms ("Man United", "Wolves"), no player data, 2-digit-year dates (`16/08/03`), no kick-off time column in the 2003/04 header; no FA Cup, League Cup or European fixtures — [2003/04 CSV](http://web.archive.org/web/2024/https://www.football-data.co.uk/mmz4281/0304/E0.csv)

**Kaggle "European Soccer Database" (Hugo Mathien)**
- Licence ODbL (as listed on a Hugging Face mirror), 2008 to 2016 seasons, 11 leagues, over 25,000 matches, 313 MB `database.sqlite` — [HF mirror card](https://huggingface.co/datasets/julien-c/kaggle-hugomathien-soccer); original page [Kaggle](https://www.kaggle.com/datasets/hugomathien/soccer) (not fetchable from here; the licence is confirmed only through the mirror)
- Measured on the downloaded SQLite: the `Match` table holds England Premier League only for `league_id` 1729, 380 matches for each of 2008/09 to 2015/16; no cups, no European matches, no 1992-2007 seasons. Columns include `home_player_1..11`/`away_player_1..11` with pitch X/Y (starting XIs only, no substitutes list), and XML text columns `goal, shoton, shotoff, foulcommit, card, cross, corner, possession` — [mirror file](https://huggingface.co/datasets/julien-c/kaggle-hugomathien-soccer/resolve/main/database.sqlite)
- Manchester United 2008/09 to 2011/12 (measured): 38 of 38 matches per season have both starting XIs; goal XML events of type `n` (normal), `p` (penalty) or `o` (own goal) equal the final score in 38 of 38 matches in each of the four seasons (measured; a first count that included every `<goal>` entry wrongly looked incomplete, because the XML also holds `dg` disallowed goals, `npm`/`psm` missed penalties and `rp` retaken penalties). Goal events carry `elapsed` minute, `player1` (scorer), `player2` (assist), subtype (header/shot), `team`; cards carry `elapsed`, `card_type`, `player1` — [mirror file](https://huggingface.co/datasets/julien-c/kaggle-hugomathien-soccer/resolve/main/database.sqlite)
- England-wide completeness against score (measured): counting only goal types `n`, `p`, `o`, the goal XML equals the score in 380, 380, 380 and 379 of 380 Premier League matches for 2008/09 to 2011/12; there were never fewer goal events than goals. Seasons 2012/13 onward were not re-counted after the correction — same file
- Identity: players keyed by `player_api_id` with names in the `Player` table (11,060 rows, birthday, height, weight); teams by `team_api_id` — same file
- `possession` is a time-sampled XML series per match (e.g. `<homepos>56</homepos><awaypos>44</awaypos>` at `elapsed` 25), not a single final percentage — same file

**StatsBomb open data (full event data)**
- Terms: if you publish or share anything based on it you must credit StatsBomb and use its logo; JSON per competition-season, match, lineup and event file — [README](https://raw.githubusercontent.com/statsbomb/open-data/master/README.md)
- Premier League seasons listed: 2003/2004 and 2015/2016 only (competition id 2, season ids 44 and 27); also Champions League 1999/2000, 2003/2004, 2004/2005, 2006/2007, 2008/2009 to 2018/2019 — [competitions.json](https://raw.githubusercontent.com/statsbomb/open-data/master/data/competitions.json)
- 2003/04 Premier League (measured): the file lists 38 matches, all Arsenal's (19 home, 19 away), including both Arsenal v Manchester United games (match ids 3749552, 21 Sep 2003, 0-0; and 3749246, 28 Mar 2004, 1-1). Only 2 of Manchester United's 38 league matches exist — [matches/2/44.json](https://raw.githubusercontent.com/statsbomb/open-data/master/data/matches/2/44.json)
- 2015/16 Premier League (measured): 380 matches, 38 involving Manchester United — [matches/2/27.json](https://raw.githubusercontent.com/statsbomb/open-data/master/data/matches/2/27.json)
- Champions League: for 1999/2000, 2003/04, 2004/05, 2006/07, 2008/09, 2009/10, 2010/11 and 2011/12 each season file lists exactly one match (measured). The Manchester United ones are Fiorentina 2-0 Manchester United (1999-11-23), the 2009 final Barcelona 2-0 Manchester United (2009-05-27) and the 2010/11 file's Barcelona v Manchester United match (the 2011 final; its date was not printed). In total StatsBomb has 5 Manchester United matches in 1999-2012: 2 league, 3 Champions League — [matches/16/76.json](https://raw.githubusercontent.com/statsbomb/open-data/master/data/matches/16/76.json), [matches/16/41.json](https://raw.githubusercontent.com/statsbomb/open-data/master/data/matches/16/41.json)
- Per match: lineups JSON (about 12 KB, with `cards` per player and positions) and events JSON (about 3 MB for a league match, measured: 3,021,130 bytes) — [lineup 3749052](https://raw.githubusercontent.com/statsbomb/open-data/master/data/lineups/3749052.json), [events 3749052](https://raw.githubusercontent.com/statsbomb/open-data/master/data/events/3749052.json)
- Identity: StatsBomb numeric player and team ids; the app already supports StatsBomb as an optional overlay (see football.md)

**openfootball/england and footballcsv**
- Public domain ("dedicated to the public domain"); folders per season 2000-01 to 2026-27 in Football.TXT; updated 2026-12-01 — [repo](https://github.com/openfootball/england), [commit API](https://api.github.com/repos/openfootball/england/commits?per_page=1)
- Measured: `2003-04/1-premierleague.txt` and `2011-12/1-premierleague.txt` contain fixtures with kick-off time, full-time and half-time score only; no scorers, no cards, no lineups — [2003-04 file](https://raw.githubusercontent.com/openfootball/england/master/2003-04/1-premierleague.txt)

**Others checked and rejected**
- CTU Relational "PremierLeague": 380 matches (one season, not stated which), 10,716 rows, 217 columns, no licence stated, seasons not stated — [page](https://relational.fel.cvut.cz/dataset/PremiereLeague)
- Kaggle "English Premier League Match Events And Results" (josephvm): described by search results as matches, events and standings tables from 2001-2002 and scraped "from ESPN fixture pages", with example URLs for 2020-2021; I could not open the dataset page (Baselight host shut down, Kaggle page not reachable), so its coverage of 2000s lineups is unverified — [Baselight mirror listing](https://baselight.app/u/kaggle/dataset/josephvm_english_premier_league_game_events_and_results)
- Several Kaggle "Premier League 1992-2022 matches" datasets are results-only (the search summaries describe them as built from football-data.co.uk); not opened — [search listing](https://www.kaggle.com/datasets/evangower/premier-league-matches-19922022)

### Inferences
- `goals_time` is complete for scorers-and-minutes against the final score in the 36 of 38 United league games that had goals in 2003/04, so for scorers (both teams, with minutes) it is the strongest single bulk source. Its 100% goal-count match with the score for every season 1992/93-2011/12 suggests a source that is reconciled to the result; the README does not say how.
- The German country names in `goals_time2` filenames (`spanien_`, `italien_`) and the English team slugs resemble a German-language football site's URL scheme, but the README does not say so; the underlying provider and its terms are unknown. The ODC-By licence is the repository owner's, and does not by itself grant rights in the provider's data.
- Cards and substitutions for United 2003/04 league matches are available from `goals_time2`, but the file does not say who started, so it cannot produce a lineup on its own.

### Gaps
- Provider behind `schochastics/football-data` goal files is unnamed in the README. I did not check the repo's issues or git history for it.
- Whether `goals_time2` cards are complete (a missing booking is invisible without a second source) — not measured; compare against football-data's HY/AY/HR/AR totals would test it, not done.
- Kaggle dataset pages themselves (licence text, file lists, update dates) could not be fetched; ODbL comes from the Hugging Face mirror only.

## 2. Text-based sources: Wikipedia, Wikidata, RSSSF and fan sites

### Takeaway
Wikipedia's per-season club articles give Manchester United's own goalscorers with minutes, the attendance and a result link for the competitive matches of the 1992-2011 seasons (rows my parser could read were all internally consistent), and their wikilinks identify each player by Wikipedia article. RSSSF has lineups, substitutions, referee, attendance and scorers for Champions League matches in its 2002/03 to 2008/09 detail pages (the layout and fields vary by season; booking lists appear only in 2007/08 and 2008/09). mufcinfo.com has Manchester United's full lineup, substitutes and both teams' scorers for every match but is a copyrighted fan site with 55+ pages per season.

### Cited Findings

**Wikipedia club-season articles**
- Raw wikitext is available through `index.php?title=...&action=raw`; the 2003-04 article is 34,897 bytes, has sections Community Shield, FA Premier League, FA Cup, League Cup and UEFA Champions League (group stage and knockout) — [raw wikitext](https://en.wikipedia.org/w/index.php?title=2003%E2%80%9304_Manchester_United_F.C._season&action=raw), [article](https://en.wikipedia.org/wiki/2003%E2%80%9304_Manchester_United_F.C._season)
- Format (measured): hand-built `wikitable`s, not `{{Football box}}`: columns Date, [Round,] Opponents, H/A, Result F-A (linked to a match report), Scorers, Attendance, [League position]. Scorers are listed for Manchester United only, as `[[Ryan Giggs|Giggs]] (2) 35', 74'`, with own goals marked `([[Own goal|o.g.]])` — same raw wikitext
- Completeness (measured by my own parser on the raw wikitext of 13 seasons, 1999-00 to 2011-12): in every parsed competitive row the count of minute marks equals United's goals in the "Result F-A" cell; 53 to 60 rows per season were parsed. For 2003/04 it parsed 52 of the 55 competitive matches (mufcinfo's season record shows 55: 25 H, 27 A, 3 N), and all 52 were consistent; the three unparsed rows were not inspected. The same parser on the 1992-93 to 1998-99 articles read 50, 58, 54, 47, 53, 51 and 58 competitive rows, all consistent (measured; the 1999-00 to 2011-12 figures above cover 13 seasons) — [season articles](https://en.wikipedia.org/wiki/2003%E2%80%9304_Manchester_United_F.C._season), [mufcinfo 2003-2004](https://www.mufcinfo.com/manupag/season/2003-2004)
- The season article for 1999-2000 is titled `1999–2000 Manchester United F.C. season` (en dash and four-digit end year), so the title pattern is not uniform — raw fetch of `1999%E2%80%9300_...` returned 404, `1999%E2%80%932000_...` returned 200
- Result cells link to match reports: counting `bbc.co.uk/sport` links in the wikitext gives roughly 66-73 per season for 2000-01 to 2004-05, 40-53 in 2005-07, 100+ in 2007-09, and only 9 in 2010-11, where the links are to manutd.com (count of unique URLs, includes non-match links; approximate) — raw wikitext of each season article
- Opposing clubs' articles sometimes use `{{Football box collapsible}}` with scorers for both sides, e.g. Manchester City 2003-04 has 58 such boxes with `goals1`/`goals2`, `referee`, `attendance`, `stadium` fields; this is per-article and not uniform across clubs (checked only City) — [2003-04 Manchester City season](https://en.wikipedia.org/wiki/2003%E2%80%9304_Manchester_City_F.C._season)
- Individual finals have full lineups: the "2004 FA Cup final" article carries `{{footballbox}}` with scorers, referee, attendance and two starting XIs with `suboff`/`subon` markers — [2004 FA Cup final](https://en.wikipedia.org/wiki/2004_FA_Cup_final)
- Licence: Wikipedia text is CC BY-SA 4.0 and the app already stores revision, licence and attribution for the pages it imports (football.md, "Source stack and sync"); I did not re-fetch the licence page in this session — [football.md in repo](/media/xamir/Anglo/NaviHUB/docs/architecture/football.md)

**Wikidata**
- Only notable matches have items: searches found items for "2003 FA Community Shield", "2004 FA Cup Final" and "Battle of Old Trafford" (the 21 Sep 2003 league game) and nothing for a search "Manchester United v Arsenal 2003" — [wbsearchentities](https://www.wikidata.org/w/api.php?action=wbsearchentities&search=2004+FA+Cup+Final&language=en&type=item&format=json)
- Properties on a final's item (measured on Q2661161): claims present: participating team P1923, point in time P585, location P276, attendance P1110, referee P1652, part-of P361; no scorer or lineup properties — [Q2661161](https://www.wikidata.org/wiki/Special:EntityData/Q2661161.json), [Q4115266](https://www.wikidata.org/wiki/Special:EntityData/Q4115266.json)

**RSSSF (Champions League / European Cup detail pages)**
- `ec/ec<season>det.html` pages exist and were fetched for 2002-03 through 2008-09 (about 250-500 KB each); a 404 was returned for the det page names of 1992-93 to 2001-02 and for 2009-10 to 2011-12 (I tried the same naming only) — [2003-04 detail](https://www.rsssf.org/ec/ec200304det.html)
- Format (measured, plain text inside HTML) varies by season. 2003-04 and 2004-05: stadium, scorers with minutes for both sides, half-time score, `Att:`, `Ref:`, full starting XIs with shirt numbers and substitutions in the form `(24-Darren Fletcher 57)`; the 2003-04 and 2004-05 pages show `Sent off` text but no `Booked:` list. 2005-06 and 2006-07: scorers, lineups with coach and a `Referee:` line (the label differs; `Ref:`/`Booked:` counts were 0). 2007-08 and 2008-09: `Ref:`, `Att:` and `Booked:` lists (159 and 302 occurrences). 2002-03: a Word-exported page in a different layout (scorer lines like `90' Koplárovics 1-0`) with one `Ref:` and no `Booked:` string in the text I counted. Example: Manchester United 5-0 Panathinaikos, 16 Sep 2003 — [2003-04 detail](https://www.rsssf.org/ec/ec200304det.html), [2008-09 detail](https://www.rsssf.org/ec/ec200809det.html)
- Summary-only pages `ec/ec<season>.html` exist for 1999-2000 to 2011-12 with results by date (e.g. Group D, 14 Sep 1999) but no scorers in the sampled text; the 1999-2002 and 2009-2012 summary pages link only to neighbouring seasons (no `...det.html` link; only the 2002-03 summary links to `ec200203det.html`), so I found no detail pages for those seasons; the 2009-10 to 2011-12 summaries contain scorer-style lines but I did not inspect them — [1999-00 summary](https://www.rsssf.org/ec/ec199900.html), [2010-11 summary](https://www.rsssf.org/ec/ec201011.html)
- Licence on the 2003-04 detail page: "You are free to copy this document in whole or part provided that proper acknowledgement is given to the authors. All rights reserved." Authors Marcel Haisma and Hamdan Saaid, last updated 31 Jul 2008 — [2003-04 detail](https://www.rsssf.org/ec/ec200304det.html)
- RSSSF England pages: my fetches of two guessed English-cup URLs returned 404; I did not locate RSSSF English FA Cup or league match pages with lineups — [404 example](https://www.rsssf.org/tablese/engcup2004.html)

**mufcinfo.com (Manchester United fan database)**
- Each match page (`/manupag/match_data/match_sql.php?my_match_date=YYYY-MM-DD`) shows (measured on 21 Sep 2003 and 23 Aug 2003): competition, matchday, venue, attendance, the club's starting XI with shirt-less names and "Clean Sheets" lists, substitutes as `ON for O'Shea 76'`, Manchester United and opponent scorers with minutes (Newcastle 1 Alan Shearer 26', Manchester United 2 Van Nistelrooy 51', Scholes 59'), a text report line, manager names, and cards in prose (Vieira's second yellow at 80'). The opposing starting XI was not on the pages read. A referee was not seen on the two pages read — [21 Sep 2003](https://www.mufcinfo.com/manupag/match_data/match_sql.php?my_match_date=2003-09-21), [23 Aug 2003](https://www.mufcinfo.com/manupag/match_data/match_sql.php?my_match_date=2003-08-23)
- Page size about 140-145 KB each; the season index `/manupag/season/2003-2004` lists the match links (55 competitive matches for 2003-04) — [season page](https://www.mufcinfo.com/manupag/season/2003-2004)
- Footer: "not an official Manchester United website. All pages are designed, maintained and copyright © Mark Graham." No terms or disclaimer page was found (three guessed paths returned 404). `robots.txt` allows `/` for all agents and disallows only filtered result pages, `/manupag/match_reports/` and the player-profile `.php` modules; `sitemap-matches.xml` lists every `match_sql.php` URL — [robots.txt](https://www.mufcinfo.com/robots.txt), [sitemap-matches.xml](https://www.mufcinfo.com/sitemap-matches.xml)

**BBC Sport archived match reports (via Internet Archive)**
- The Wikipedia season tables link to `news.bbc.co.uk/sport2/...` reports. The Wayback copy of the 16 Aug 2003 Manchester United 4-0 Bolton report (measured) contains both teams' lineups with substitution minutes (`Solskjaer (Djemba-Djemba 67)`), unused substitutes, `Booked:` list, `Attendance: 67,647` and `Referee: P Durkin (Dorset)` as free text — [Wayback copy](http://web.archive.org/web/2020/http://news.bbc.co.uk/sport2/hi/football/eng_prem/3140899.stm)
- Names are surnames only, shirt numbers are absent, and the layout is prose; BBC copyright applies and I did not locate a BBC reuse licence for archived pages (unverified)

### Inferences
- Wikipedia scorer wikilinks (`[[Ryan Giggs|Giggs]]`) give canonical article titles, which the app's existing Wikimedia identity resolver already uses (football.md), so player identity for scorers could be exact without name guessing.
- Wikipedia lists only United's goals, so opponents' scorers must come from `goals_time` (both teams) or mufcinfo.
- The 52-of-55 parse for 2003/04 means my "100% consistent" figure applies to the rows my parser could read; the three unparsed rows are probably extra-time/penalty cells, but I did not check.
- RSSSF's 2002-03 to 2008-09 detail pages appear to cover every Champions League match of those seasons (the 2003-04 page includes United's group games); I did not check each United match.

### Gaps
- Lineups for United's league and cup matches have no bulk structured source in this section; mufcinfo and BBC are page-per-match.
- Referee for each non-league United match: Wikipedia season tables do not carry it; RSSSF does for Champions League 2002-09; BBC archive text does for 2003.
- Whether Wikipedia season articles for every other English club follow the box format: only City was checked.

## 3. Commercial and commercial-adjacent sites: coverage and automation terms

### Takeaway
worldfootball.net, 11v11, FBref and Sports Reference sit behind Cloudflare "Just a moment" challenges from this machine, so they are not practical for a button-triggered importer, and their terms either restrict copying (11v11) or restrict bots (FBref). Soccerway and FotMob forbid scraping in their terms. FBref lost its Opta-powered advanced data on 2026-01-20.

### Cited Findings
- From this machine, plain `curl` with a browser user-agent got HTTP 403 with the page title "Just a moment... Enable JavaScript and cookies to continue" for `https://www.11v11.com/terms-and-conditions-and-privacy-policy/`, `https://www.sports-reference.com/data_use.html`, `https://www.worldfootball.net/` and `https://fbref.com/en/matches/` (measured 2026-12-06). Claude's WebFetch could read the 11v11 terms page but got HTTP 403 for the 11v11 match page `https://www.11v11.com/matches/manchester-united-v-arsenal-21-september-2003-16672/` and HTTP 402 for `https://worldfootball.net/news/_n3247714_/matchdetails-which-competition-since-when`. `soccerbase.com` closed the TLS connection (`SSL_ERROR_SYSCALL`) and `football-data.co.uk` did the same — measured; cause not determined
- 11v11 terms: "You may download information from the Site for your own personal use only"; "You may not commercialise or otherwise copy it without our permission"; no clause on bots or scraping was found in the text fetched — [11v11 terms](https://www.11v11.com/terms-and-conditions-and-privacy-policy/)
- 11v11 does publish per-match pages with lineups for the era (search result URL `/matches/manchester-united-v-arsenal-21-september-2003-16672/`), but both curl and WebFetch were refused when I tried to open one (WebFetch got 403 on that URL) — [search hit](https://www.11v11.com/matches/manchester-united-v-arsenal-21-september-2003-16672/)
- FBref lost Opta advanced statistics on 20 Jan 2026; basic results, tables and scoring stats remain — [Awful Announcing report](https://awfulannouncing.com/soccer/sports-reference-pulls-advanced-data-agreement-violation-dispute.html)
- FBref has a 2004-03-28 Arsenal v Manchester United match report page and 2003-04 Manchester United scores-and-fixtures and player match-log pages listed by search, so Premier League 2003/04 match pages exist; I could not read their lineup/goal content (the snippet showed only headers) — [FBref match page](https://fbref.com/en/matches/a23094f0/Arsenal-Manchester-United-March-28-2004-Premier-League), [United 2003-04 fixtures](https://aws.fbref.com/en/squads/19538871/2003-2004/matchlogs/all_comps/schedule/Manchester-United-Scores-and-Fixtures-All-Competitions)
- Sports Reference data use: no building websites or tools from scraped data and no AI training without permission; bot traffic is limited and may be blocked (a third-party gist reports one request every 3 seconds, which is not an official figure) — [search summary of sports-reference.com/data_use.html](https://www.sports-reference.com/data_use.html), [bot-traffic page](https://sportsreference.com/bot-traffic.html); the page itself returned 403 to me
- soccerdata (a scraping library) lists FBref's `read_schedule` with attendance and referee, `read_lineup` (starter flag, minutes) and `read_events` (goal, yellow_card, substitute_in), and its FAQ warns that scraping can breach a site's terms — [soccerdata FBref docs](https://soccerdata.readthedocs.io/en/latest/datasources/FBref.html), [FAQ](https://soccerdata.readthedocs.io/en/stable/_sources/faq.rst.txt)
- Soccerway's terms bar scraping content without express consent and bar commercial use; FotMob's terms list scraping as prohibited — [Soccerway terms](https://www.soccerway.com/terms/), [FotMob terms](https://www.fotmob.com/tos.txt) (from search-result summaries, pages not opened)
- worldfootball.net: its terms of use were not found; the one search for them returned other sites — unverified either way

### Inferences
- None of these is a bulk, button-press-friendly source. The only plausible route to their lineups is manual per-page work by the user, not an importer.

### Gaps
- Content of FBref's 2003/04 match reports (whether lineups, goals and cards render for pre-2017 matches) — Cloudflare blocked the fetch.
- worldfootball.net terms and its coverage for 2003/04 match pages — blocked, not found.
- Soccerbase coverage and terms — host unreachable from here.

## 4. Best combination for Manchester United's 2000s league, FA Cup, League Cup and Champions League matches

### Takeaway
For scorers with minutes use `goals_time` CSVs (both teams, all four competitions, plus 0-0 results from the existing results data) cross-checked against Wikipedia's United scorer cells. For cards (from 2002/03) and substitutions (reliably from 2003/04) in the league use `goals_time2`. For referee, shots and card counts use football-data.co.uk (2000/01 onward). For lineups only the Kaggle database (2008/09-2011/12, starting XIs with complete goals and cards), RSSSF (Champions League 2002/03-2008/09, layout varies) and per-page sources (mufcinfo, archived BBC) exist; there is no bulk lineup dataset for 2000-2007 league or domestic cup matches.

### Cited Findings (coverage table for Manchester United, built from the measurements above)

| Need | Premier League | FA Cup, League Cup | Champions League |
|---|---|---|---|
| Result, date | `engsoccerdata` (in app) | `engsoccerdata` cups (in app) | OpenFootball / engsoccerdata (in app) |
| Scorers with minutes, both teams | `goals_time` 1992/93-2011/12, 100% goal-count consistency in measured seasons | `goals_time` FA Cup (6 of 6 ties in 2003/04), League Cup (2 of 2), completeness otherwise unverified | `goals_time`, but 2010/11 absent, 2008/09 partial; RSSSF detail 2002/03-2008/09; StatsBomb 3 matches |
| United scorers + attendance (own goals marked) | Wikipedia season tables, 13 seasons parsed | Wikipedia season tables | Wikipedia season tables |
| Cards | `goals_time2` 2002/03 onward (345-362 of 380 matches have any in 2003/04-2011/12); football-data counts (HY/AY/HR/AR) 2000/01 onward; Kaggle 2008/09-2011/12 with minute and player | none found | RSSSF `Booked:` lists only 2007/08-2008/09 |
| Substitutions with minutes | `goals_time2` 2003/04 onward (358-380 of 380 matches; only 220 of 380 in 2002/03) | none found | RSSSF 2003/04-2008/09 pages show them in the lineups |
| Starting lineups | Kaggle 2008/09-2011/12 only; StatsBomb 2 matches 2003/04; mufcinfo, archived BBC page by page | mufcinfo, archived BBC, Wikipedia finals | RSSSF 2002/03-2008/09 (both teams, shirt numbers) |
| Referee | football-data 2000/01 onward | Wikipedia finals only | RSSSF 2002/03-2008/09 |
| Attendance | football-data 2000/01-2001/02 only; Wikipedia season tables for United's matches | Wikipedia season tables | Wikipedia season tables, RSSSF |
| Shots, corners, fouls | football-data 2000/01 onward | none | none |

Sources for the table: sections 1 and 2 above.

- Identity keys: `goals_time` and football-data use club and player names only; Kaggle uses `player_api_id`/`team_api_id`; StatsBomb uses its own ids; Wikipedia scorers carry article titles; RSSSF uses plain names with shirt numbers — sections 1 and 2
- Request volume if only page-per-match sources were used for United 2003/04: 55 pages on mufcinfo (about 140 KB each, about 7.7 MB), or about 55 archived BBC reports via Wayback — [mufcinfo season page](https://www.mufcinfo.com/manupag/season/2003-2004)
- Request volume for the bulk route: 4 CSVs (about 6.7 MB) for scorers, 10 JSON files for cards and subs (about 0.84-1.0 MB per season; 9.2 MB for 2002/03-2011/12 summing the listing's sizes), 12 small CSVs for football-data — [goals_time listing](https://api.github.com/repos/schochastics/football-data/contents/data/goals_time)

### Inferences
- The combination of `goals_time` + `goals_time2` + football-data covers scorers, cards, substitutions, referee and shots for every United league match from 2003/04 without any page scraping; lineups are the one field that stays missing before 2008/09.
- A starting XI could be approximated for league matches from 2003/04 only by deduction (players who appear in substitution-out incidents were starters; players who never appear in any incident cannot be placed), so it would be incomplete; I did not test this.
- Since scorers from two independent sources (goals_time and Wikipedia's United cells) can be compared automatically per match (counts and minutes), disagreements can be surfaced as a data-quality flag rather than silently merged.

### Gaps
- No free bulk source for lineups of United's 2000/01-2007/08 league and 1992-2011 domestic cup matches was found.
- United's 2008/09 and 2010/11 Champions League matches have no scorers in `goals_time` (absent); the only structured sources found for them are StatsBomb (the two finals) and per-page sites. RSSSF detail pages for 2009-10 onward and for 1992-93 to 2001-02 were not found.
- 1992/93-1999/00 league matches: `goals_time` has scorers; no cards, substitutions, referees or shots found for those seasons (football-data has only scores and half-time results there).

## 5. Match statistics (possession, shots) before 2012

### Takeaway
Shots, shots on target, corners and fouls exist for every Premier League match from 2000/01 in football-data.co.uk. Possession exists only in the Kaggle European Soccer Database for Premier League 2008/09-2015/16, as sampled XML. No free source found has possession or shots for cup or European matches before 2012.

### Cited Findings
- football-data.co.uk 2000/01 to 2011/12: `HS/AS` shots, `HST/AST` shots on target, `HC/AC` corners, `HF/AF` fouls, `HY/AY`, `HR/AR` cards, all 380 of 380 populated (measured) — [2003/04 CSV](http://web.archive.org/web/2024/https://www.football-data.co.uk/mmz4281/0304/E0.csv)
- 2000/01 and 2001/02 additionally carry offsides, shots hitting the woodwork and booking points (`HBP/ABP`), per the header (measured) — [2000/01 CSV](http://web.archive.org/web/2024/https://www.football-data.co.uk/mmz4281/0001/E0.csv)
- Kaggle European Soccer Database `shoton`, `shotoff`, `foulcommit`, `corner`, `possession` XML columns are populated for 380 of 380 England matches in 2008/09 and 2010/11 (measured, `possession` 380 of 380 in 2008/09; `shoton`, `foulcommit` 380 and `corner` 379 in 2010/11) — [mirror file](https://huggingface.co/datasets/julien-c/kaggle-hugomathien-soccer/resolve/main/database.sqlite)
- StatsBomb has 5 Manchester United matches in the era with full events (Arsenal 2003/04 x2, Fiorentina 1999/00, the 2009 and 2011 finals); possession and shots can be derived from the events — [competitions.json](https://raw.githubusercontent.com/statsbomb/open-data/master/data/competitions.json)
- Source of the football-data match statistics: Sportinglife until 2011/12, BBC Football from 2012/13 — [data.php (Wayback)](http://web.archive.org/web/2024/https://www.football-data.co.uk/data.php)

### Inferences
- Pre-2008 possession is genuinely not available from any free source I found; FBref's Opta data (which covered possession and more) was withdrawn in 2026.

### Gaps
- Cup and European match shot statistics before 2012: not found.
- Kaggle `possession` values were not reduced to a single per-match percentage in this session.

## 6. Reachability and practicality from the owner's machine

### Takeaway
GitHub raw, Hugging Face, Wikipedia, Wikidata, RSSSF and mufcinfo answered normally from this machine; football-data.co.uk, soccerbase and several Cloudflare-fronted sites did not, so the football-data referee/shots layer needs a mirror or user-supplied files.

### Cited Findings (all measured 2026-12-06 from this machine with `curl`)
- Reachable with normal HTTP 200: `raw.githubusercontent.com` (StatsBomb, schochastics, openfootball), `api.github.com` (unauthenticated, rate-limited after several calls), `huggingface.co` (302 to a CDN, the 313 MB file downloaded in one call), `en.wikipedia.org` raw wikitext, `www.wikidata.org` entity API, `www.rsssf.org`, `www.mufcinfo.com`, `web.archive.org` (intermittent "Empty reply from server" on some URLs; retry with a different year worked) — [StatsBomb raw](https://raw.githubusercontent.com/statsbomb/open-data/master/data/competitions.json)
- Not reachable: `www.football-data.co.uk` (TLS closed with `SSL_ERROR_SYSCALL` on 7 attempts; Claude's WebFetch also failed with "Socket is closed"), `www.soccerbase.com` (TLS closed). The same CSVs were fetched through the Wayback Machine — [data.php](https://www.football-data.co.uk/data.php)
- Cloudflare challenge ("Just a moment") from curl, same URLs as in section 3: 11v11.com, fbref.com, sports-reference.com, worldfootball.net
- Wikimedia is already paced in the app by `wikimediaThrottle` (200 requests per minute for Wikipedia, Wikidata and Commons together), which would cover a Wikipedia wikitext import — [football.md](/media/xamir/Anglo/NaviHUB/docs/architecture/football.md)
- Wikidata SPARQL (`https://query.wikidata.org/sparql`) timed out after 60 seconds on a grouped count query over match items (measured); the entity API (`https://www.wikidata.org/wiki/Special:EntityData/Q2661161.json`) worked

### Inferences
- The Wayback Machine route for football-data CSVs is workable for a one-off research check but is a poor choice for the app: it adds a dependency on a third party that returned empty replies intermittently here.
- Whether football-data.co.uk is blocked for the owner generally, or only on this network at this moment, cannot be told from one session; the failure pattern (immediate TLS closure) is consistent with filtering but I did not establish a cause.

### Gaps
- Not tested: any route through the owner's PC network (this note is from the laptop).
- Rate limits and politeness expectations of raw.githubusercontent.com for a 20-30 file import (no issue seen for roughly 60 requests).
