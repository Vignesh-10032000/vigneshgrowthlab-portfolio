# VGL website analytics

The marketing site uses GA4 web stream `G-FDQ2NEH7L1`. Vite production mode, `VITE_GA4_ENABLED=true` and an allowlisted marketing path at the exact HTTPS production origin are all required. Preview builds, localhost, the restaurant demo and the billing application are outside the collection scope.

The site remembers the visitor's choice in browser storage. The Google script loads asynchronously after opt-in. The footer's **Cookie Settings** control changes or revokes the choice. Advertising consent stays denied. On revocation the adapter disables collection and expires its accessible analytics cookies and reloads to unload the vendor script.

The adapter uses Google's explicit `gtag/js` loader and configures `send_page_view: false` before emitting its own page view. The supplied `gtm.js` bootstrap for the same ID emitted an extra page view with the browser referrer during a local test with collection requests intercepted.

## Events

| Event | Parameters beyond the page context | Meaning |
| --- | --- | --- |
| `page_view` | — | One view per consented document. Section navigation stays within that view. |
| `whatsapp_click` | — | A direct WhatsApp link activation. |
| `phone_click` | — | A telephone link activation. |
| `enquiry_click` | — | An enquiry link to the contact section. |
| `enquiry_whatsapp_handoff` | — | A valid form requested a WhatsApp handoff. |
| `service_select` | `service_id` | A service CTA or a named footer service link. |
| `portfolio_filter` | `category_id` | A change to the portfolio category filter. |
| `project_open` | `project_id` | A case study opened. |
| `project_link_click` | `project_id` | A link from a project card or case study was activated. |

Page context is the canonical marketing path and a blank referrer. The adapter accepts only predefined event names and catalog IDs. It sends no form values, raw URLs, WhatsApp text or user IDs. A service or project CTA can also record a WhatsApp intent when it opens WhatsApp. These are distinct events. Treat all contact events as intent. The application cannot verify a sent message, qualified lead or sale.

## Before enabling collection

1. In GA4 **Admin → Data streams**, open the VGL web stream. Confirm its website URL is `https://vigneshgrowthlab.dev/` and its measurement ID is `G-FDQ2NEH7L1`.
2. Turn off Enhanced Measurement for this stream. In **Configure tag settings → Manage automatic event detection**, confirm that form interactions, outbound clicks, browser-history page views and other optional automatic events are off for this destination. Those events can capture raw form destinations and outbound URLs, including prefilled WhatsApp links. Keep this stream free of duplicate tags, additional destinations and cross-domain settings for billing or internal applications.
3. Enable email redaction in the web stream and configure URL query-parameter redaction for any fields the site or its campaigns might use for personal data. Use redaction as a second layer alongside the site's allowlist.
4. After release approval, set the public build variable `VITE_GA4_ENABLED=true` for the **Production** context in Netlify. Deploy the approved source through the existing workflow. The build contains no API secret.

[GA4 Enhanced Measurement](https://support.google.com/analytics/answer/9216061) · [Google tag settings](https://support.google.com/analytics/answer/12131703) · [GA4 data redaction](https://support.google.com/analytics/answer/13544947)

## Verify after deployment

1. Open a clean browser profile. Use **Google Tag Assistant** to connect to the homepage. Decline first and confirm the tag stays blocked. Open **Cookie Settings** in the footer and opt in. Confirm one tag with the expected ID and one `page_view`, including after navigating between homepage sections.
2. In browser DevTools, inspect Google Analytics collection requests while using the service, portfolio and contact controls with synthetic input. Verify the destination ID, event names, canonical page location and allowed parameters. Check that `form_start`, `form_submit` and automatic outbound `click` events are absent. Close WhatsApp without sending the test message.
3. In GA4 **Reports → Realtime**, look for `page_view` and a test interaction. Open **Admin → DebugView** with the Tag Assistant test session and inspect the event sequence and parameters.
4. Use GA4 **Custom definitions** to register event-scoped dimensions for `service_id`, `project_id` and `category_id` if reporting needs them. Keep verified lead or sale metrics separate from website intent.

[Tag Assistant and debugging](https://developers.google.com/analytics/devguides/collection/ga4/troubleshoot) · [GA4 event parameters](https://developers.google.com/analytics/devguides/collection/ga4/event-parameters)

## Local verification

Build with `VITE_GA4_ENABLED=true` and serve with Vite Preview. Set `BASE_URL` to the local server and `VGL_ANALYTICS_TEST=1`, then run `npx playwright test tests/analytics.spec.js --project=desktop-chromium --project=mobile-android --project=mobile-iphone`. The suite maps the production origin to the local build and intercepts Google requests.
