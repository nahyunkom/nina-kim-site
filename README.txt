NINA KIM — Cargo reference reconstruction

Open dist/index.html in a browser, or serve the dist folder with a static web server.
All displayed artwork and the reference typeface are stored locally in dist/assets.
No Cargo editor, Cargo API, account credentials, or subscription logic is included.

Verified reference screens
- Homepage: original bilingual introduction, five-column layout, dark background,
  horizontal image marquee with the original 41.82rem / 30rem / 36% media sizing.
- Index: original 12 entries, thumbnail height 17.05rem, original type styles.
- Gayageum detail: five original images, original bilingual text and columns.
- Image enlargement, return to index, Escape navigation, responsive columns.

Typography verification against the live source at a 2040 x 986 viewport:
Family: Monument Grotesk Variable; weight: 500.
Body: 17.045px; line height: 18.7495px; letter spacing: 0.10227px.
Header column widths: 659 / 489.5 / 489 / 150 / 149.775px.
The original viewport-dependent rem sizing and half-pixel column rounding
are retained, so these pixel values change with the browser dimensions.
original-design.css is extracted from the user's saved HTML.

Scope and remaining checks
- The reference currently links every index entry to the same Gayageum example
  detail page. This existing behavior and the template rows 004–012 are retained.
- About follows the user-supplied reference: black two-column composition, large
  headline, introduction, three practice strengths, and the user’s installation
  photograph. No unverified experience, project-count or follower statistics are used.
- Contact opens a mail draft; no message is sent automatically.
- Marquee speed follows the source setting -7 (approximately 42 CSS px/s).
  The timing of a looping marquee depends on when the page is opened.
- Mobile stacking is implemented and checked for layout, but no original mobile
  recording was supplied for visual comparison.
- Cargo's font CSS contains a Cargo-only use notice. This package uses the
  original font for the requested private visual review; independent public
  deployment requires the appropriate font license or a separately approved font.

Files
dist/index.html: page content
dist/original-design.css: original design declarations
dist/site.css: independent layout implementation
dist/site.js: sizing, marquee, navigation, image viewer
asset-sources.json: original image and font source references
.openai/hosting.json: private preview hosting configuration

Font note (GitHub)
- dist/assets/MonumentGrotesk.woff2 is NOT included in this repository because of
  its Cargo-only license. Place a properly licensed copy at that path locally,
  or the browser will fall back to another font.
