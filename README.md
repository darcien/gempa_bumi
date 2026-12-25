# gempa_bumi

[![scraper](https://img.shields.io/github/actions/workflow/status/darcien/gempa_bumi/scrape.yml?event=schedule&label=scraper&style=flat-square)](https://github.com/darcien/gempa_bumi/actions/workflows/scrape.yml)
[![last scraper run](https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fapi.github.com%2Frepos%2Fdarcien%2Fgempa_bumi%2Factions%2Fworkflows%2Fscrape.yml%2Fruns%3Fper_page%3D1%26event%3Dschedule&query=%24.workflow_runs%5B0%5D.run_started_at&label=last%20scraper%20run&style=flat-square)](https://github.com/darcien/gempa_bumi/actions/workflows/scrape.yml)

Historical data of earthquakes scraped from
[Indonesia's BMKG (Badan Meteorologi, Klimatologi, dan Geofisika)](https://www.bmkg.go.id/).

Check `earthquakes/` for the data. Or view it using [Datasette Lite][datasette].
The oldest record is earthquake on 2022-12-14.

[datasette]: https://lite.datasette.io/?json=https://raw.githubusercontent.com/darcien/gempa_bumi/main/earthquakes/bmkg_earthquakes_felt.json#/data?sql=select+*+from+bmkg_earthquakes_felt+order+by+earthquakeAt+desc

## Data Quality

### Erroneous Data

Some earthquake records may contain a `meta.erroneousDataReason` field,
indicating a known error in BMKG's source data:

- **`FUTURE_EARTHQUAKE`**: The earthquake's timestamp is in the future compared
  to when the scraper ran. The API response and rendered shakemap image might
  show inconsistent timestamps. The timestamp might be off by several minutes to
  years.
- **`WRONG_COORDINATES`**: The earthquake's latitude or longitude does not match
  the location description. The rendered shakemap image might show the same wrong
  coordinates. The coordinates are kept as is.

### Shakemap URL

Each earthquake record includes a `shakeMapUrl` field that links to the shakemap
image on BMKG's servers. However, some of these URLs may return HTTP 404 errors.
Even the official BMKG website fails to load the image.

```shell
$ curl -i https://static.bmkg.go.id/20251221192114.mmi.jpg
HTTP/2 404
date: Wed, 24 Dec 2025 13:36:10 GMT
content-type: application/xml; charset=UTF-8
content-length: 127

<?xml version='1.0' encoding='UTF-8'?><Error><Code>NoSuchKey</Code><Message>The specified key does not exist.</Message></Error>
```

If you found an invalid shakemap URL in this repository, but the BMKG website
shows a valid image, please let me know.

## Attribution, license, data usage etc.

The source code available here is licensed under the MIT license.

I do not own the earthquakes data. The earthquakes data is owned by BMKG and
should be attributed to them. For usage rights of the data, please contact
[DATA ONLINE BMKG][dataonline].

[dataonline]: https://dataonline.bmkg.go.id
