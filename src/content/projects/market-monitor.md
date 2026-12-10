---
title: Intraday market monitor
summary: A set of containers that collect quotes and company news, store them in TimescaleDB and flag unusual moves, clusters and sector rotations to Discord.
status: active
started: 2026-04-15
updated: 2026-10-20
topics: [coding, engineering]
stack: [Python, Docker, PostgreSQL, TimescaleDB, Discord webhooks]
---

A research and alerting tool, not a trading bot and not advice. It is a monorepo of small services, each in its own container, sharing one PostgreSQL/TimescaleDB database.

## Services

- **DataFetcher** collects intraday quotes.
- **EqsNewsFetcher** extracts company announcements in near real time and links them to securities by ISIN.
- **PatternDetector** looks for things worth a second look (below).
- **TrendAnalysis** builds trend views on top of the collected data.

Alerts go out as formatted Discord embeds. A `DRY_RUN` switch lets every service run end to end without sending anything.

## Pattern detection in three stages

1. **Per instrument:** anomalies against an exponentially weighted moving average, scored as Z-scores.
2. **Across instruments:** clusters of anomalies among securities that share a sector or label.
3. **Between groups:** rotation, when money visibly moves from one group of stocks to another.

The detector keeps its learned baselines in four PostgreSQL tables, so it improves over time and survives restarts.

## Lessons so far

A review of the detector turned up the kind of bugs that only show with real data: the sign of a move derived the wrong way, keys that need to combine ISIN and trading venue, a watermark kept on row id instead of timestamp, and a fetch window anchored to `NOW()` that silently skipped data after downtime.
