# Minh Le website and visitor analytics

This directory contains the personal website, its Cloudflare Worker analytics collector, an authenticated administration dashboard, database schema, tests, and a read-only daily report query.

## Configure

Copy `wrangler.example.jsonc` to `wrangler.jsonc` locally. Fill in your Cloudflare account and D1 identifiers, Supabase public URL and publishable key, and the permitted administrator email. The real deployment configuration is ignored by Git. Never commit secrets, visitor IPs, database exports, or email delivery logs.

The Supabase publishable key is intended for public clients; do not use a service-role key. Report reads verify the Supabase user, confirmed email, and configured administrator allowlist on the server. A public example account must never be allowed to read visitor data.

## Validate and deploy

Run `node --test analytics.test.mjs`. Install Wrangler using its official npm package, then run `wrangler d1 execute <database-name> --remote --file schema.sql` for initial setup and `wrangler deploy --config wrangler.jsonc` to publish. The Worker preserves static assets and injects the analytics script into served HTML pages.

`dist/` contains deployable public assets. `content/` and `scripts/` contain website authoring inputs. `media-source/source.json` contains public media provenance; original media downloads and intermediate research files are not included.

See `ANALYTICS.md` for collection semantics and privacy boundaries.

## Private local console

Run `WRANGLER_CLI=/absolute/path/to/wrangler/bin/wrangler.js node local-console.mjs` from this directory with your existing Cloudflare CLI login and ignored deployment configuration. Open `http://127.0.0.1:8799` on that computer. It is a read-only console bound to loopback, protected against foreign Host headers and browser cross-site requests. It serves the same dashboard using private CLI access; the public Worker continues to require the configured administrator's Supabase session.

For existing databases, apply `migrations/002-ip-map.sql` once after `schema.sql` to enable IP coordinate and region collection. New events record Cloudflare's estimated coordinates. Earlier events without coordinates can display the latest observed location of the same IP, with its observation timestamp. The map supports city and street zoom and an external OpenStreetMap view. Coordinates are reference points; no street address is inferred or stored.
