"""Verify a media link's library id through Wikidata, and print the key the
media file must use. themoviedb.org is closed to Claude agents and AniList is
often DNS-blocked, so the ids come from Wikidata's statements.

usage: films.py movie 643 13783 ...   TMDB movie ids          -> source tmdb
       films.py tv 8068               TMDB TV ids             -> source tmdb
       films.py anime 101922          AniList anime ids       -> source anilist
       films.py manga 30013           AniList manga ids       -> source anilist
       films.py vn 11                 VNDB ids (with or without the v) -> source vndb
       films.py game Q7889 ...        Wikidata items of games -> source wikidata
       films.py book Q170583 ...      Wikidata items of books -> source wikidata

Games and books are keyed by their Wikidata item: the library's game rows come
from several importers and its books from Hardcover, and both record the item
in media_external_link, which History matches (src/main/history/library.ts).
Prints each id's Wikidata item, English label, first publication year and
what the item is an instance of, so a wrong subject is visible."""
import json, sys, time, urllib.parse
import fetch

PROP = {'movie': 'P4947', 'tv': 'P4983', 'anime': 'P8729', 'manga': 'P8731', 'vn': 'P3180'}
SOURCE = {'movie': 'tmdb', 'tv': 'tmdb', 'anime': 'anilist', 'manga': 'anilist', 'vn': 'vndb', 'game': 'wikidata', 'book': 'wikidata'}
MEDIA_TYPE = {'movie': 'movie', 'tv': 'tv', 'anime': 'anime', 'manga': 'manga', 'vn': 'visual_novel', 'game': 'game', 'book': 'book'}


def api(params):
    url = 'https://www.wikidata.org/w/api.php?' + urllib.parse.urlencode(params)
    for wait in (3, 10, 30, 60):
        time.sleep(wait)
        try:
            return json.loads(fetch.decode(fetch.get(url)))
        except Exception as e:
            if '429' not in str(e):
                raise
    raise SystemExit('Wikidata keeps answering 429; try later')


def labels(ids):
    if not ids:
        return {}
    ents = api({'action': 'wbgetentities', 'ids': '|'.join(ids[:50]), 'format': 'json', 'props': 'labels', 'languages': 'en'})['entities']
    return {k: v.get('labels', {}).get('en', {}).get('value', k) for k, v in ents.items()}


def describe(qid):
    e = api({'action': 'wbgetentities', 'ids': qid, 'format': 'json', 'props': 'labels|claims', 'languages': 'en'})['entities'][qid]
    if 'missing' in e:
        return (qid, None, None, [])
    claims = e.get('claims', {})
    label = e.get('labels', {}).get('en', {}).get('value')
    dates = [c['mainsnak'].get('datavalue', {}).get('value', {}).get('time', '') for c in claims.get('P577', [])]
    years = sorted({d[1:5] for d in dates if d})
    kinds = [c['mainsnak'].get('datavalue', {}).get('value', {}).get('id') for c in claims.get('P31', [])]
    names = labels([k for k in kinds if k])
    return (qid, label, years[0] if years else None, [names.get(k, k) for k in kinds if k])


def lookup(kind, ident):
    if kind in ('game', 'book'):
        return [describe(ident)]
    value = f'v{ident.lstrip("v")}' if kind == 'vn' else ident
    hits = api({'action': 'query', 'list': 'search', 'format': 'json',
                'srsearch': f'haswbstatement:{PROP[kind]}={value}'})['query']['search']
    return [describe(h['title']) for h in hits]


def key(kind, ident):
    ext = ident.lstrip('v') if kind == 'vn' else ident
    return {'source': SOURCE[kind], 'mediaType': MEDIA_TYPE[kind], 'externalId': ext}


if __name__ == '__main__':
    kind = sys.argv[1]
    if kind not in SOURCE:
        raise SystemExit(__doc__)
    for i in sys.argv[2:]:
        print(i, key(kind, i), lookup(kind, i))
