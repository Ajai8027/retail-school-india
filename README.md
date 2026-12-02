# Retail School India — Seasonal Learning Drive

A clean, no-build static landing page for the Retail School India seasonal learning campaign. The project uses semantic HTML, organized CSS, plain JavaScript, and local SVG artwork. It works directly from the file system or from any static web host.

## Live links

- **Website:** https://retail-school-india.vercel.app
- **GitHub repository:** https://github.com/Ajai8027/retail-school-india
- **Vercel project:** https://vercel.com/ajaikarthicks-projects/retail-school-india

## Project structure

```text
.
├── index.html
├── index-mobile-preview.png
├── index-preview-qr.png
├── google-sites-embed.html
├── manifest.webmanifest
├── styles.css
├── script.js
├── README.md
├── assets/
│   ├── favicon.svg
│   ├── apple-touch-icon.png
│   ├── icon-192.png
│   ├── icon-512.png
│   ├── icon-maskable-512.png
│   ├── logo.svg
│   ├── learning-illustration.svg
│   ├── icon-customer-conversations.svg
│   ├── icon-store-fundamentals.svg
│   ├── icon-professional-confidence.svg
│   ├── icon-privacy.svg
│   └── icon-contact.svg
└── screenshots/
    ├── mobile-390.png
    ├── mobile-preview-390.png
    ├── tablet-768.png
    └── desktop-1440.png
```

## Preview

### Offline

Open `index.html` directly in a modern browser. No server, package manager, or build step is required.

### Online

Upload the folder unchanged to any static host. The entry point is `index.html`. All CSS, JavaScript, and image paths are relative, and there are no external dependencies.

### Live preview on a phone

Open **https://retail-school-india.vercel.app** on your phone. The responsive layout automatically shows the mobile design.

To install it as an app-style shortcut with the Retail School icon:

- **iPhone (Safari):** Share → **Add to Home Screen** → **Add**.
- **Android (Chrome):** **⋮** menu → **Add to Home screen** (or **Install app**).

The site includes `manifest.webmanifest`, PNG app icons, an Apple touch icon, and the matching meta tags, so the installed shortcut opens full-screen with the brand icon.

## Google Drive preview options

Google Drive does not render HTML files as live websites on mobile — it shows the source or offers a download. Use one of these options to make a preview visible from the Drive folder:

### A. Static preview image

Upload `index-mobile-preview.png` to the Drive folder. Drive displays it as an image thumbnail on mobile.

### B. QR code

Upload `index-preview-qr.png` to the Drive folder. Scan it with a phone camera to open the live website.

### C. Google Sites embed

1. Create a page in Google Sites.
2. Choose **Insert → Embed → By URL** and paste `https://retail-school-india.vercel.app/`.
   - Alternatively, choose **Insert → Embed → Embed code** and paste:

     ```html
     <iframe src="https://retail-school-india.vercel.app/" title="Retail School India live preview" width="100%" height="720" style="border:0;" loading="lazy" referrerpolicy="no-referrer" allowfullscreen></iframe>
     ```

3. Publish the Site and set viewing to **Anyone**.
4. Open the published Site on mobile to see the live page embedded inside it.
5. In the Drive folder, choose **New → Shortcut** and paste the published Site URL so the preview is one tap away from Drive.

`google-sites-embed.html` is a standalone, full-screen version of this embed. It is published at `https://retail-school-india.vercel.app/google-sites-embed.html` and can be opened directly on any device.

### D. Live link and home screen

Open **https://retail-school-india.vercel.app/** on your phone and use **Add to Home Screen** as described above.

## Source files

- `index.html` — semantic page structure, content, and local asset references.
- `styles.css` — design tokens, reset, layout, components, responsive rules, and reduced-motion support.
- `script.js` — mobile navigation and local registration validation in a strict-mode IIFE.
- `assets/` — supplied brand logo and illustration, favicon, and module icons.

The JavaScript is intentionally a classic script rather than an ES module so the page continues to work when opened through `file://`.

## Page features

- Responsive hero, registration form, benefits, curriculum, FAQ, privacy, contact, and footer sections.
- Sticky header with an accessible mobile menu.
- Native `<details>` FAQ accordion.
- Visible focus states, skip link, semantic landmarks, ordered headings, and descriptive labels.
- Smooth in-page navigation with correct sticky-header offsets.
- `prefers-reduced-motion` support.
- Installable on mobile with a branded icon, standalone display mode, and themed launch screen.
- No external fonts, CDNs, APIs, analytics, or network requests.

## Registration behavior

- **Full name:** required; at least two non-space characters.
- **Email address:** required; common email format.
- **Mobile number:** required; numeric input, exactly 10 digits without a country code.
- Invalid fields display inline errors and expose `aria-invalid` and `aria-describedby`.
- The first invalid field receives focus after an invalid submission.
- Valid submission clears the form and shows an `aria-live` success message.
- No value is sent, logged, stored, or passed to a backend. `fetch` and `XMLHttpRequest` are not used by the page.

## Screenshots

PNG captures are included in `screenshots/`:

- `mobile-preview-390.png` — phone-viewport preview at 390×844, showing exactly what fits on a mobile screen.
- `mobile-390.png` — full-page mobile capture at 390px.
- `tablet-768.png` — full-page tablet capture at 768px.
- `desktop-1440.png` — full-page desktop capture at 1440px.

For easy upload to Google Drive (where HTML files do not render as live previews on mobile), a copy of the mobile viewport preview is also included at `index-mobile-preview.png` in the project root.

## Quality assurance

- **277/277 automated browser checks passed** in both offline `file://` mode and local HTTP mode.
- Verified at 320, 375, 390, 425, 768, 1024, 1440, and 1920px.
- No horizontal document overflow, visible element overflow, clipped text, broken images, console errors, warnings, page exceptions, or failed requests.
- Navigation, mobile menu, keyboard behavior, FAQ accordion, field validation, success state, and anchor offsets verified.
- No network, `fetch`, `XMLHttpRequest`, cookie, `localStorage`, or `sessionStorage` activity on form submission.
- axe-core WCAG 2.1 A/AA and best-practice audit: **0 violations** at 390px, 768px, and 1440px.

No ZIP archive is included. The folder above is the complete hand-off.
