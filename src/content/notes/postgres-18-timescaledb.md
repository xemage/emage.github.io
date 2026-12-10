---
title: Upgrading PostgreSQL 14 to 18 with TimescaleDB
summary: Moving a time-series database four major versions forward on the dev server, with TimescaleDB 2.29.2 on the new side.
date: 2026-10-10
topic: engineering
projects: [market-monitor]
---

The database behind the market monitor started on PostgreSQL 14. In October 2026 I migrated it to PostgreSQL 18 with TimescaleDB 2.29.2, first on the development database server.

## Things to plan for

- **The extension decides the order.** TimescaleDB has to be available in a version that supports both the old and the new PostgreSQL release, so check its compatibility table before touching PostgreSQL itself.
- **Hypertables are not plain tables.** A dump and restore of a TimescaleDB database needs the extension's restore procedure, not just `pg_dump` and `psql`.
- **Test on a copy first.** A structure-only dump of the schema is a cheap way to check that every object comes across before moving the data.
- **Re-check the application side.** Connection strings, driver versions and anything that depends on catalogue details.

Production follows once the dev server has run on the new version for a while.
