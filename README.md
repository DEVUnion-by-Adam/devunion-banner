# DEVUnion Banner

The official, framework-independent DEVUnion attribution banner.

**United by code. Built together.**

## Live demo

The GitHub Pages site loads the actual `banner.js` file used by customer
websites. The demo mounts it directly below the headline so visitors can
inspect the real rendered banner, not a screenshot or a visual imitation.

## Embed

Add this script before the closing `</body>` tag:

```html
<script
  src="https://cdn.jsdelivr.net/gh/DEVUnion-by-Adam/devunion-banner@main/banner.js"
  data-label="Built with DEVUnion"
  data-position="bottom-right"
></script>
```

By default, the banner is fixed to the bottom-right corner. To place the same
banner in the document flow, provide a container:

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
| `data-label` | Any short label | `Built with DEVUnion` |
| `data-href` | HTTPS URL | DEVUnion GitHub |
| `data-position` | `bottom-right`, `bottom-left` | `bottom-right` |
| `data-placement` | `floating`, `inline` | `floating` |
| `data-container` | CSS selector for inline mount | None |
| `data-theme` | `light`, `dark` | `light` |
| `data-site-id` | Approved site UUID | Disabled |
| `data-api` | Supabase project URL | Disabled |
| `data-key` | Supabase publishable key | Disabled |

The visual banner is identical in floating and inline placement. Only its
position in the host page changes.

## Attribution and license

This repository is distributed under the **DEVUnion Attribution License 1.0**.
For public production deployments under this license, the visible attribution
must remain present and unobscured. Removing or hiding it without written
permission may breach the license or a separate customer agreement.

This is a license condition, not a claim that every possible removal is
automatically a criminal offence. See [LICENSE](./LICENSE).

## Optional aggregate analytics

Analytics are disabled unless all three attributes `data-site-id`,
`data-api`, and `data-key` are supplied.

The backend records only banner impressions for a pre-approved domain. It
does not store IP addresses, cookies, user IDs, referrers, or other visitor
identifiers. Never put a secret/service-role key in website HTML.

## Privacy

The visual banner works without analytics. If analytics is enabled, site
owners should disclose aggregate impression counting where required by
applicable privacy rules.
