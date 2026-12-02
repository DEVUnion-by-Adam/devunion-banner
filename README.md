# DEVUnion Banner

A lightweight, framework-independent attribution banner for websites built with DEVUnion.

**United by code. Built together.**

## Live preview

Open `index.html` locally or publish this repository with GitHub Pages.

## Embed

Add this script before the closing `</body>` tag:

```html
<script
  src="https://cdn.jsdelivr.net/gh/DEVUnion-by-Adam/devunion-banner@main/banner.js"
  data-label="Built with DEVUnion"
  data-position="bottom-right"
></script>
```

The banner:
- Uses a closed Shadow DOM to isolate its styles.
- Has no runtime dependencies.
- Does not modify the host page's layout or CSS.
- Supports keyboard focus and reduced-motion preferences.
- Does not set cookies or read visitor identifiers.

## Options

| Attribute | Values | Default |
| --- | --- | --- |
| `data-label` | Any short label | `Built with DEVUnion` |
| `data-href` | HTTPS URL | DEVUnion GitHub |
| `data-position` | `bottom-right`, `bottom-left` | `bottom-right` |
| `data-theme` | `light`, `dark` | `light` |
| `data-site-id` | Approved site UUID | Disabled |
| `data-api` | Supabase project URL | Disabled |
| `data-key` | Supabase publishable key | Disabled |

## Optional aggregate analytics

Analytics are disabled unless all three attributes `data-site-id`, `data-api`, and `data-key` are supplied.

The backend records only banner impressions for a pre-approved domain. It does not store IP addresses, cookies, user IDs, referrers, or other visitor identifiers. The endpoint checks the browser's HTTPS Origin against the registered domain and applies a per-site request ceiling.

### Database setup

Apply the SQL migration in `supabase/migrations/` to the DEVUnion banner Supabase project. It creates:

- `banner_sites`: approved domains and enable/disable state.
- `banner_events`: aggregate impression events.

Both tables have RLS enabled and deny direct access to `anon` and `authenticated`. The Edge Function uses a server-side secret key; never put a secret/service-role key in website HTML.

### Register a website

After applying the migration, run this in the Supabase SQL editor:

```sql
insert into public.banner_sites (domain)
values ('example.com')
returning id;
```

Use the returned UUID and your project's public publishable key:

```html
<script
  src="https://cdn.jsdelivr.net/gh/DEVUnion-by-Adam/devunion-banner@main/banner.js"
  data-label="Built with DEVUnion"
  data-position="bottom-right"
  data-site-id="APPROVED-SITE-UUID"
  data-api="https://YOUR-PROJECT-REF.supabase.co"
  data-key="sb_publishable_YOUR_PUBLIC_KEY"
></script>
```

A publishable key is designed for public clients. Never expose a secret key.

## Local development

No build step or package installation is required. Open `index.html` in a browser.

## Repository structure

- `banner.js` — embeddable widget
- `index.html` — live preview
- `assets/devunion-mark.svg` — project mark
- `favicon.svg` — browser icon
- `supabase/migrations/` — database schema
- `supabase/functions/banner-event/` — server-side event validation

## Privacy

The visual banner works without analytics. If analytics is enabled, site owners should disclose aggregate impression counting where required by applicable privacy rules.
