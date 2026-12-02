# DEVUnion Banner

The official, framework-independent DEVUnion attribution banner.

**United by code. Built together.**

## Live demo

The preview page in this repository loads the actual `banner.js` file used by customer
websites. It mounts the banner directly below the headline, so visitors can inspect
the real rendered element rather than a screenshot or visual imitation.

The banner is also embedded in [Marta's Blumenladen](https://devunion.pntr.dev),
a fictional customer demo created to showcase DEVUnion Services.

## Embed

Add this script before the closing `</body>` tag:

```html
<script
  src="https://cdn.jsdelivr.net/gh/DEVUnion-by-Adam/devunion-banner@main/banner.js"
  data-label="Built with DEVUnion"
  data-position="bottom-right"
></script>
```

By default, the banner is fixed to the bottom-right corner. Use
`data-position="bottom-left"` to move it to the bottom-left corner.

To place the banner in the document flow, provide a container:

```html
<div id="devunion-attribution"></div>
<script
  src="https://cdn.jsdelivr.net/gh/DEVUnion-by-Adam/devunion-banner@main/banner.js"
  data-label="Built with DEVUnion"
  data-placement="inline"
  data-container="#devunion-attribution"
></script>
```

## Options

| Attribute | Values | Default |
| --- | --- | --- |
| `data-label` | Short accessible label | `Built with DEVUnion` |
| `data-href` | HTTPS destination URL | DEVUnion GitHub |
| `data-position` | `bottom-right`, `bottom-left` | `bottom-right` |
| `data-placement` | `floating`, `inline` | `floating` |
| `data-container` | CSS selector for inline mount | None |
| `data-site-id` | UUID for an approved site | Disabled |
| `data-api` | Supabase project URL or banner-event endpoint | Disabled |
| `data-key` | Public publishable key (`sb_publishable_...`) | Disabled |

The visual banner works without analytics. Invalid or missing inline containers
fall back to a normal document-flow placement instead of breaking the host page.

## Optional aggregate analytics

Analytics are disabled unless all three attributes `data-site-id`, `data-api`,
and `data-key` are supplied:

```html
<script
  src="https://cdn.jsdelivr.net/gh/DEVUnion-by-Adam/devunion-banner@main/banner.js"
  data-site-id="YOUR_APPROVED_SITE_UUID"
  data-api="https://fysvluopryeajeltermn.supabase.co"
  data-key="YOUR_PUBLIC_PUBLISHABLE_KEY"
></script>
```

The script sends one `impression` event to the `banner-event` Edge Function.
The server checks the request origin against the approved domain before storing
the event. Only aggregate impression events are recorded; the system does not
store IP addresses, cookies, user IDs, referrers, or other visitor identifiers.

**Never put a Supabase service-role key or any other secret in website HTML.**
Use only the project's public publishable key (`sb_publishable_...`). This public
endpoint has JWT verification disabled because the Edge Function validates the
HTTPS origin against its approved-domain allowlist and checks the site UUID.
The server-side service-role key stays inside the Edge Function. If the analytics
endpoint is unavailable or rejects an event, the visual banner remains visible
and the host website continues to work.

Site owners should disclose aggregate impression counting where required by
applicable privacy rules.

## Attribution and license

This repository is distributed under the **DEVUnion Attribution License 1.0**.
For public production deployments under this license, the visible attribution
must remain present and unobscured. Removing or hiding it without written
permission may breach the license or a separate customer agreement.

This is a license condition, not a claim that every possible removal is
automatically a criminal offence. See [LICENSE](./LICENSE).
