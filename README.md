# DEVUnion Banner

A small, framework-independent attribution banner for customer websites.

**United by code. Built together.**

## Embed

Add this script before the closing `</body>` tag:

```html
<script
  src="https://cdn.jsdelivr.net/gh/DEVUnion-by-Adam/devunion-banner@main/banner.js"
  data-label="Built with DEVUnion"
  data-position="bottom-right"
></script>
```

The banner uses a Shadow DOM, has no runtime dependencies, and does not modify the host page's styles.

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

## Supabase backend

The backend is the Supabase project **SchoolServer Security**.

- `banner_sites` stores the customer-domain allowlist.
- `banner_events` stores aggregate impressions only.
- RLS is enabled and direct access for `anon` and `authenticated` is revoked.
- The Edge Function uses a server-side secret key. No secret key is shipped to customer websites.
- Event requests require an HTTPS Origin that exactly matches the approved domain.
- The endpoint has a per-site event ceiling and stores no cookies, IP addresses, or user identifiers.

### Register a customer domain

After applying the migration, add a domain from the Supabase SQL editor:

```sql
insert into public.banner_sites (domain)
values ('example.com')
returning id;
```

Use the returned UUID as `data-site-id`. Set `data-api` to the Supabase project URL and `data-key` to its publishable key:

```html
<script
  src="https://cdn.jsdelivr.net/gh/DEVUnion-by-Adam/devunion-banner@main/banner.js"
  data-label="Built with DEVUnion"
  data-position="bottom-right"
  data-site-id="YOUR-APPROVED-SITE-UUID"
  data-api="https://pembtvbgmgpmyhhijvkg.supabase.co"
  data-key="sb_publishable_R2xu3hXFwhV83pQ89kZYgQ_GE28emsR"
></script>
```

The publishable key is intended for public clients. Never place a Supabase secret/service-role key in website HTML.

## Local preview

Open `index.html` in a browser. The preview does not require a build step.

## Files

- `banner.js` – embeddable widget
- `index.html` – visual preview
- `supabase/migrations/` – database schema and access controls
- `supabase/functions/banner-event/` – server-side event validation

## Privacy

The banner itself does not set cookies or read visitor data. If analytics is enabled for a registered site, it sends a single impression event. Site owners should disclose analytics where required by applicable privacy rules.