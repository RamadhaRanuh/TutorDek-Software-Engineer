# Which frontend approaches fit TutorDek?

Research for [issue #4](https://github.com/RamadhaRanuh/TutorDek-Software-Engineer/issues/4). Versions and docs checked 1 January 2027 (package versions from the npm and PyPI registries); code references are to commit `3d15528`. This note compares options. It does not choose one.

Labels: **Fact** comes from the code or a linked official source. **Measured** comes from a throwaway experiment ([method](#measurements)). **Judgement** is my reading.

## Comparison

All three options keep the Python server as the only running process and the only origin.

| | A. No build: Python-composed pages | B. Astro, static output | C. SvelteKit, static output |
| --- | --- | --- | --- |
| Version | Web platform, Python 3.10+ | Astro 7.5.8 | SvelteKit 3.7.1, Svelte 5.64.0 |
| Shared components | Python templates, plus custom elements for behaviour | `.astro` components, plus optional Svelte/React islands | Svelte components throughout |
| Real URLs | Python route table | One HTML file per page | One HTML file per page, plus client-side navigation |
| URLs with private IDs (one saved session) | Direct: Python handles the route | Python maps the pattern to one shell page | SvelteKit fallback page |
| Design tokens | CSS custom properties | Same, plus scoped styles | Same, plus component styles |
| API, cookie, CSRF changes | None | None in production; dev proxy setting | None in production; dev proxy setting |
| Server changes | Template rendering, routes, caching | Static resolver, caching | Static resolver (also `.json`), caching |
| JS on a filter page, gzipped (measured) | Not built; I expect it near B with a plain script | Under 1 kB; 17 kB with a Svelte island; 69 kB with a React island | 37 kB |
| Local start | `python server.py`, unchanged | Node build first, unless the output is committed | Same as B |
| Playwright suite | Same setup | Same setup, build first | Same setup, build first |
| Main cost | You build and maintain the component conventions | A second toolchain; client state across islands is manual | Most framework to learn; JS on every page by default |

## Deciding factors

1. **Must `python server.py` work on a fresh clone without Node?** Yes favours A. B and C can match it only by committing build output.
2. **How interactive are the screens?** Mostly content with a few interactive areas favours B. Booking, quizzes and the study room sharing live state favours C.
3. **What should the portfolio show?** Platform and Python skill favours A; modern component work with light pages favours B; app-style frontend work favours C.
4. **Is React itself a goal?** B with React islands is the closest fit. Next.js and a React SPA are possible but fit less well ([below](#considered-but-weaker-fits)).

Two things do **not** separate the options:

- **Hosting.** Each ships as one Python process plus files. The same hosts and the same server fixes apply.
- **Today's page weight.** The current home page transfers about 10.3 MB of images and 1.5 MB of fonts, against 45 kB of JavaScript (measured). Image and font work matters more than framework choice.

## What the current code requires

| Constraint | Evidence | Effect |
| --- | --- | --- |
| Only listed pages and folders are served | `tutordek/http.py:20-21`, `:234-235` | New routes and build folders (`_astro/`, `_app/`) return 404 until added |
| `/assets/…` is rewritten to `public/…` | `http.py:231-232` | Collides with Vite's [default `assets/` output folder](https://vite.dev/config/build-options) |
| No clean URLs; file suffixes are allowlisted | `http.py:225-246`, suffixes at `:239` | `/cari-tutor` needs a resolver; `.json` and `.txt` are blocked |
| Missing pages return JSON | `http.py:145-146` | An HTML 404 page needs a small addition |
| Every response is `no-store` | `http.py:68` | Hashed assets and fonts cannot be cached |
| No compression; HTTP/1.0 by default | `http.py:60-82`; no `protocol_version` is set ([Python docs](https://docs.python.org/3/library/http.server.html)) | Many small files cost more without a proxy in front |
| CSP allows same-origin and inline scripts, not `eval` | `http.py:73` | All tested builds ran under it. Tightening it later needs hashes for inline scripts |
| POST needs `X-TutorDek: 1`, JSON, and an `Origin` matching `Host` | `http.py:92-100` | Keep one shared `fetch` wrapper, as `Javascript/client.js` does now |
| `Host` must be localhost, 127.0.0.1 or one configured host | `http.py:128-134` | Affects dev proxies and hosting |
| Session cookie is `HttpOnly`, `SameSite=Lax` | `http.py:74-77` | Works unchanged on one origin. Scripts learn login state from `/api/me` |
| API returns JSON only | `http.py:60-62` | Suits client rendering. htmx typically expects [HTML responses](https://htmx.org/docs/) |
| Tests start two Python servers | `playwright.config.js:30-35` | Reusable by every option |
| CI runs Node 22 and no build | `.github/workflows/test.yml:16-23` | B and C add a build step before `npm test` |
| README promises no frontend build | `README.md:7` | B and C change that promise |

`tests/test_http.py:38-58` and much of `tests/browser/` assert the original pages. Any redesign must rewrite those, whichever option is chosen.

## Option A: no build, pages composed in Python

**Shape.** Python fills a shared layout (head, tab bar, footer) and page templates. Small ES modules add behaviour.

- **Fact:** [Jinja 3.1](https://jinja.palletsprojects.com/en/stable/templates/) provides template inheritance, includes and macros. It would be the project's first runtime dependency. Standard-library [`string.Template`](https://docs.python.org/3/library/string.html) avoids that but only substitutes `$name` values.
- **Fact:** [Import maps](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/script/type/importmap) are Baseline widely available, so modules can use short names without a bundler.
- **Fact:** Custom elements package behaviour as tags. Safari does not plan to support the [customized built-in form](https://developer.mozilla.org/en-US/docs/Web/API/Web_components/Using_custom_elements) (`is="…"`), so use standalone tags.
- **Fact:** [`@view-transition`](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/@view-transition) animates between same-origin pages with CSS only. MDN lists it as Baseline 2026, newly available, so treat it as an enhancement.
- **Fact:** Alpine 3.17.6 is a possible helper. Its standard build conflicts with this CSP; the [CSP build](https://alpinejs.dev/advanced/csp) avoids that but drops some expression syntax.

**Server changes.** Replace `PAGES` with a route table, add rendering with HTML escaping, and add asset caching. Python can render catalogue data and login state into the first response.

**Judgement.** Smallest toolchain and easiest clone-and-run. The risk is hand-written DOM updates: `repairs.js` and `booking.js` already total about 47 kB of source. Rich booking and quiz states would need firm conventions.

## Option B: Astro with static output

**Shape.** `astro build` writes plain HTML. Python serves it. Interactive parts are plain scripts or framework islands.

- **Fact:** Static is the [default output](https://docs.astro.build/en/reference/configuration-reference/). `build.format: 'file'` writes `cari-tutor.html`; assets go to `_astro/`.
- **Fact:** Components ship no client JavaScript unless given a `client:*` directive. React, Preact, Svelte, Vue and Solid [islands are supported](https://docs.astro.build/en/concepts/islands/).
- **Fact:** Dynamic pages must be listed at build time with [`getStaticPaths()`](https://docs.astro.build/en/guides/routing/). Tutor profiles fit, because `TUTORS` is fixed in `tutordek/content.py:61` and `:81`. Saved-session pages do not, so they need a shell page.
- **Fact:** Styles are [scoped by default](https://docs.astro.build/en/guides/styling/) and can read shared CSS variables.
- **Fact:** Requires [Node 22.23.4 or later](https://docs.astro.build/en/install-and-setup/), even-numbered releases only.

**Server changes.** Point the static root at the build folder; resolve `/x` to `x.html`; allow `_astro/`; cache hashed files. Map private-ID routes to a shell. The build also needs the catalogue as data, from a JSON export or `/api/catalogue`.

**Judgement.** Real components with the least shipped JavaScript. Static pages cannot know who is signed in, so signed-in areas load after `/api/me`. If most screens become large islands, C is simpler.

## Option C: SvelteKit with static output

**Shape.** One component framework for the whole app. `adapter-static` prerenders pages; the browser then handles navigation.

- **Fact:** [`adapter-static`](https://svelte.dev/docs/kit/adapter-static) prerenders the site and can write a fallback page for URLs it could not prerender.
- **Fact:** The docs warn that pure [SPA mode](https://svelte.dev/docs/kit/single-page-apps) has a large performance cost and advise prerendering as many pages as possible.
- **Fact:** [SvelteKit 3](https://svelte.dev/docs/kit/migrating-to-sveltekit-3) requires Node 22.17, TypeScript 6 and Vite 8, and moves configuration into `vite.config.js`. Many older tutorials show the v2 layout.

**Server changes.** As B, with `_app/` instead of `_astro/`, `.json` allowed for `_app/version.json`, and the fallback page for private-ID routes.

**Judgement.** Best for state shared across the booking flow, quizzes and the study room, and for a persistent phone tab bar. It costs more JavaScript per page and commits every screen to one framework. SvelteKit's own server features (form actions, server `load`) would go unused, since Python owns the backend.

## Considered, but weaker fits

- **Next.js 16.5.3.** Static export works, but [drops](https://nextjs.org/docs/app/guides/static-exports) cookies, rewrites, redirects, headers, Server Actions and default image optimization. The full feature set needs a [Node server or container](https://nextjs.org/docs/app/getting-started/deploying) beside Python. Measured: 141 kB of gzipped JS on the test page. My Windows build also logged 404s for prefetch files, though pages and navigation worked; I did not find the cause. Favoured only if Next.js itself is the skill to show.
- **React 19.3.1 SPA with Vite 8.4.6.** Simple to serve, but the HTML is empty until 81 kB of gzipped JS runs. React's docs [recommend starting with a framework](https://react.dev/learn/creating-a-react-app). Every route also needs a server fallback.

## Local development and testing

- **Two processes while editing (B, C).** Vite's dev server runs on [port 5173](https://vite.dev/config/server-options) and proxies `/api` to Python.
- **The default proxy setup fails the security checks.** Measured against the unmodified server:

  | Proxy setting | GET | POST |
  | --- | --- | --- |
  | Default | 403 (Host) | 403 (Host) |
  | `changeOrigin: true` | 200 | 403 (Origin) |
  | Default, with `TUTORDEK_PUBLIC_HOST=localhost:<vite port>` | 200 | Reaches validation |
  | `changeOrigin: true`, with the `Origin` header rewritten | 200 | Reaches validation |

  The third row needs no server code change and keeps both checks meaningful.
- **Testing.** Build, then run the existing Playwright setup against Python, so tests cover the real CSP, cookies and routes. Astro's docs also advise [testing production code](https://docs.astro.build/en/guides/testing/). Axe checks carry over.
- **Node version.** Node 22 reaches end of life on [30 April 2027](https://github.com/nodejs/Release/blob/main/schedule.json). Node 24 or 26 is the safer base for B or C.

## Design tokens

All options can share one `tokens.css` of custom properties. Tailwind 4.3 is optional: its [`@theme`](https://tailwindcss.com/docs/theme) turns tokens into both CSS variables and utility classes. It adds a build step to A. **Judgement:** tokens do not decide between the options.

## Hosting a live demo

SQLite is one file (`server.py:19`, `tutordek/service.py:56`), so saved accounts and bookings need a disk that survives restarts.

| Host | Storage | Cost shown | Fit |
| --- | --- | --- | --- |
| Render free | [Lost on redeploy, restart or spin-down](https://render.com/docs/free); no disk allowed | $0; sleeps after 15 idle minutes, about a minute to wake | Only if a resetting demo is acceptable |
| Render paid | [Persistent disk](https://render.com/docs/disks), one instance, brief downtime on deploy | [From $7/month plus $0.25/GB](https://render.com/pricing) | Direct |
| Fly.io | [Volume](https://docs.fly.io/volumes/overview); the root disk is ephemeral | [About $2.19/month for 256 MB (US East) plus $0.15/GB](https://docs.fly.io/about/pricing); a free allowance is listed | Direct |
| PythonAnywhere free | [512 MiB of disk](https://help.pythonanywhere.com/pages/FreeAccountsFeatures/) | $0; web app expires after one month unless renewed | Needs a WSGI adapter, because [binding your own port breaks](https://help.pythonanywhere.com/pages/502BadGateway/) |

**Server work before any public demo, whichever option is chosen:**

- Start with `--host 0.0.0.0` (the default is local only, `server.py:15`). `PORT` is already read (`:14`).
- Set `TUTORDEK_PUBLIC_HOST` and `TUTORDEK_SECURE_COOKIE=1`. Health checks must send an allowed `Host`; [Render's do](https://render.com/docs/health-checks).
- Fix the login limiter. It counts by socket address (`http.py:185`), so behind a proxy all visitors would probably share 20 attempts per 10 minutes.
- Python's docs say [`http.server` is not recommended for production](https://docs.python.org/3/library/http.server.html). A host's proxy reduces exposure but does not remove the warning.

B and C also need their build output on the host, through a multi-stage container, a CI artifact or committed files.

## Measurements

The same small screen was built in each tool: eight tutors, a subject filter, profile pages and navigation. Each build was served through this repo's request handler with only `static()` replaced, then loaded in Chromium. Filtering and opening a profile worked in every build.

| Build | HTML, gzipped | External JS, raw | External JS, gzipped | JS files |
| --- | --- | --- | --- | --- |
| Astro, plain script | 0.6 kB | 0 (inlined) | 0 | 0 |
| Astro, Svelte island | 2.7 kB | 43 kB | 17 kB | 3 |
| Astro, React island | 2.7 kB | 221 kB | 69 kB | 3 |
| SvelteKit static | 0.8 kB | 96 kB | 37 kB | 12 |
| React SPA with React Router 8.5.5 | 0.2 kB | 257 kB | 81 kB | 1 |
| Next.js static export | 2.1 kB | 468 kB | 141 kB | 7 |

Current pages, uncompressed as served today:

| Page | Images | Fonts | CSS | JS |
| --- | --- | --- | --- | --- |
| Home | 10.3 MB | 1.48 MB | 87 kB | 45 kB |
| Choose-a-tutor booking | 446 kB | none recorded | 322 kB | 179 kB |
| Packages | 3.2 MB | 1.16 MB | 86 kB | 33 kB |

**Limits.** These are framework baselines, not forecasts for finished screens. Gzip figures are calculated, since the server does not compress. Option A was not prototyped. Chromium only, on one Windows machine.

## Not verified

- No hosting account was created and nothing was deployed. Prices can change and vary by region; the Singapore rate for Fly.io's smallest machine was not visible.
- Exact Fly.io health-check `Host` behaviour, and whether Render's Python runtime can also run a Node build.
- Formatter support for `.astro` and `.svelte` files in the current Prettier check.
