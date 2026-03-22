## Learned User Preferences

- When testing or automating the site in a browser, run the dev server from `website/` so Vite serves on the usual localhost port for the URL you open.
- Prefer no em dashes in user-facing marketing copy; use commas, colons, or sentence breaks instead.

## Learned Workspace Facts

- The Fresh Aura marketing app lives in `website/`; run `npm run dev`, `npm run build`, and `npm run lint` from that directory.
- Quote submission uses a `submitQuote` async boundary; production email/API/CRM wiring is deferred. `submitQuote` logs payloads only in development (`import.meta.env.DEV`). The hidden honeypot field (`name="website"`) aborts submit client-side when filled; reject the same on the server when a backend exists.
- Production builds inject a Content-Security-Policy meta via `vite.config.ts` (not during `vite dev`); `connect-src` includes `https://api.emailjs.com` and `'self'` for same-origin APIs—extend the CSP string when adding new outbound API origins (e.g. a bare `*.workers.dev` URL). `index.html` includes referrer and Permissions-Policy meta tags.
- Base UI `Checkbox` does not reliably apply consumer `onFocus`. For the consent control, lock `window.scrollY` in a ref on `pointerdown` capture before focus, restore with delayed `scrollTo` bursts (and `focusCapture` for keyboard paths); use `pointerdown` capture so touch behaves like mouse.
