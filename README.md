# Clockly — Online Clock, Alarm and Countdown

Clockly is a lightweight website with three tools:

- **Online clock** — large live local time, date, 12/24-hour format, full-screen mode and a light/dark theme.
- **Online alarm clock** — multiple alarms, labels, sounds, daily repeat, snooze and stop.
- **Countdown timer** — hours, minutes and seconds, quick-start presets, pause, resume and reset.

The site is built with React, Vite, plain JavaScript and CSS. It has no backend, no database and no user accounts.

## Run locally

```bash
npm install
npm run dev
```

Open the address that Vite prints (normally http://127.0.0.1:5173).

## Build for production

```bash
npm run build
npm run preview
```

The built files are in `dist/`. Upload the content of `dist/` to your web host.

Because Clockly is a single-page app with these routes, configure your host to send
all unknown paths to `index.html` (a "rewrite" or "SPA fallback" rule):

- `/` — online clock
- `/alarm` — alarm clock
- `/countdown` — countdown timer
- `/about`, `/contact`, `/privacy`, `/terms`

## Put the site online (Netlify)

The file `public/_redirects` holds the rewrite rule for Netlify:

```
/*  /index.html  200
```

Vite copies it to `dist/_redirects` during the build. It makes direct links such as
`/alarm` and `/countdown` work.

Option A — connect GitHub (automatic deploys):

1. Sign in at https://app.netlify.com and choose **Add new site** → **Import an existing
   project** → **GitHub**.
2. Select the repository `mrjc251/countdown`.
3. Set **Build command** to `npm run build` and **Publish directory** to `dist`.
4. Click **Deploy**. Netlify builds and publishes the site. Each push to `main` deploys again.

Option B — upload by hand:

1. Run `npm run build`.
2. Go to https://app.netlify.com/drop and drag the `dist` folder into the page.

Upload the content of `dist/` only: `index.html`, `assets/`, `favicon.svg`, `robots.txt`,
`sitemap.xml`, `ads.txt` and `_redirects`.

## Replace the placeholder values

| Value | Where |
| --- | --- |
| Domain name | `src/config/site.js` (`SITE_URL`), `index.html`, `public/robots.txt`, `public/sitemap.xml` |
| Contact email | `src/config/site.js` (`CONTACT_EMAIL`) |
| AdSense publisher ID and slot IDs | `.env` (see below) |
| Ads.txt record | `public/ads.txt` |

## Configure Google AdSense

Ads stay hidden until you set a real publisher ID. No placeholder or fake advertisement is
ever shown.

The publisher ID `ca-pub-5274880953841670` is in the AdSense script tag inside
`index.html`, and in `.env` on the owner's computer. Keep the two the same.
`public/ads.txt` has the matching record:
`google.com, pub-5274880953841670, DIRECT, f08c47fec0942fa0`.

Because the script tag is in `index.html`, the script loads on every host, and Auto ads
can show ads if you turn Auto ads on in AdSense.

`.env` is not in the repository. For a Netlify build, add the same names as environment
variables in Netlify (Site configuration → Environment variables): `VITE_ADSENSE_CLIENT`,
and if you have them, `VITE_ADSENSE_SLOT_MAIN` and `VITE_ADSENSE_SLOT_TOOL`.

To use the labelled banner spots in the pages, also set the slot IDs:

1. Create or open your Google AdSense account and add your website.
2. In AdSense, create display ad units. Copy the **publisher ID** (`ca-pub-…`) and the
   **slot ID** (the number in `data-ad-slot`) of each unit.
3. Copy `.env.example` to `.env` and fill in the values:

   ```env
   VITE_ADSENSE_CLIENT=ca-pub-1234567890123456
   VITE_ADSENSE_SLOT_MAIN=1234567890
   VITE_ADSENSE_SLOT_TOOL=1234567890
   ```

   - `VITE_ADSENSE_CLIENT` — publisher ID. Must start with `ca-pub-`.
   - `VITE_ADSENSE_SLOT_MAIN` — banner below the clock on the home page.
   - `VITE_ADSENSE_SLOT_TOOL` — banner on the alarm and countdown pages.

4. Run `npm run build` again. Vite writes the values into the built site.
5. `public/ads.txt` already has the official line for this account
   (`google.com, pub-5274880953841670, DIRECT, f08c47fec0942fa0`). Change it only if
   your AdSense account shows a different record.
6. Upload the site. Check that `https://your-domain.com/ads.txt` shows that line.

### How the ad component works

`src/components/AdBanner.jsx` uses the AdSense script that `index.html` loads and
inserts one responsive `<ins class="adsbygoogle">` unit. It reads its settings from `src/config/ads.js`, which
checks that the IDs have a valid format. If they are missing or invalid, the component
returns nothing, so no empty box or fake ad appears.

To add another placement, use the component with a slot ID:

```jsx
<AdBanner slot={AD_SLOTS.tool} />
```

Keep ads away from the clock, alarm and countdown controls. The small
"Advertisement" label above each unit helps to prevent accidental clicks.

## How the tools keep accurate time

- **Internet time**: when the page opens, Clockly asks public time services for the
  real UTC time (`src/utils/networkTime.js`). It tries `utctime.app`, then
  `analogueclock.com`, then `time.io`. It measures the request time and stores the
  offset between the internet time and the device clock. The clock, alarm and countdown
  all use that corrected time (`nowMs()`). The page syncs again every 15 minutes, and
  when a tab returns after a long pause. If every service fails, the page shows a
  message and uses the device clock. All services are free and need no API key.
- **Clock**: refreshes at every whole second of the corrected time. It never adds up
  timer ticks, so it does not drift when the tab is hidden.
- **Alarm**: compares the corrected time with the alarm time and fires when the alarm
  minute falls between the last check and now. Alarms ring only while the page stays
  open. They cannot ring after the browser closes, the device shuts down, or the
  operating system suspends the browser.
- **Countdown**: stores an end timestamp from the corrected time and works out the time
  left on every update, also after a tab was inactive.

Sound is made with the Web Audio API. Browsers allow sound only after a user gesture,
so Clockly prepares audio on your first click, tap or key press.

## Preferences and storage

LocalStorage is used only for simple settings and alarms:

- `clockly.prefs` — theme (light/dark) and 12-hour/24-hour format
- `clockly.alarms` — saved alarms

Browser notifications are optional. Clockly asks for permission only when you press the
notification button on the alarm page.
