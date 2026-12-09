# Analytics behavior

## Collection

The Worker stores browser page-view events in D1. Event IDs are unique; retries use the same ID and are deduplicated. IP, country, and city are obtained from Cloudflare request metadata. Client-supplied location data is not trusted. Browser identifiers estimate browsers, not people. A session expires after 30 minutes of inactivity. Dates are grouped in Asia/Ho_Chi_Minh (UTC+7).

Source precedence: UTM source, external referring hostname, Facebook click-parameter hint, internal site referral, then direct/unknown. Source parameters can be modified or forwarded and do not prove where a person came from. Store bounded UTM fields and the referring hostname; never store full click identifiers, referring URL query strings, or form values.

Known bots and explicitly marked tests are excluded from standard totals. Some automated traffic may remain unrecognized. JavaScript blocking or network failure may prevent collection. Loading an administrator page does not produce an event. A successful admin login opts that browser out of subsequent personal-site collection.

IP location is approximate. It does not identify a person's residence, street, or house number. Visitor IPs are accessible only after server-side authorization and must not be published or committed to Git.

## Administration

The report endpoint validates a Supabase access token, confirmed email, and deployment-specific administrator allowlist. Configure the real email only in the ignored local deployment file. The dashboard provides domain and source filters, date ranges, countries, Vietnam cities, page views, browser and IP counts, campaign attribution, paginated visitor records, and current-page CSV export.

## Daily report

`daily-report.mjs` performs read-only aggregate SQL queries. It never emits raw visitor IPs or identifiers. Configure `WRANGLER_CLI` with the absolute path to an installed official Wrangler CLI. The database name is `binhorizon-traffic`; adjust it if deploying elsewhere. Pass YYYY-MM-DD to choose a Vietnam calendar date; by default it queries the prior complete Vietnam day.

Schedule report delivery in your private automation environment. Keep recipients, sender accounts, automation IDs, local paths and delivery logs out of this repository. Check saved delivery records before sending to avoid duplicate daily messages. Dates before confirmed collection began must be reported as unavailable, not as zero traffic.

## Verification

`analytics.test.mjs` checks domain matching, attribution precedence, local-day boundaries, trusted geolocation, validation, administrator exclusion, authorization, SQL filters and pagination, and frontend syntax. Deployment should also be tested with explicitly marked browser visits and verified database writes. Keep deployment IDs and real test records in private operational notes.
