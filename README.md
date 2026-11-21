# Endless Smiles · BASIS Cedar Park

A responsive, photo-rich website for the Endless Smiles Foundation chapter at BASIS Cedar Park. Built with semantic HTML, CSS, and small vanilla JavaScript enhancements. No runtime packages, API keys, or installation required.

## Run locally

Requires Node.js 22+ for building/checks and Python 3 for the development server.

```sh
npm run dev
```

Open http://localhost:3000. Build a static deployment with `npm run build`; the output is `dist/`. Run `npm run check` to validate scripts, navigation targets, assets, content sources, and hosting configuration.

## Included

- Responsive scrapbook homepage and mobile navigation.
- Happenings noticeboard linking to the chapter Instagram and Substack.
- Accessible upcoming/past event tabs with keyboard navigation.
- Fall fundraiser at Bluffview on Sunday, November 22, 2026, from 2–6 p.m. CT.
- Future Projects section introducing the planned ESF × HOSA monthly newsletter, with November and December awareness topics supplied by the chapter.
- Goals, chapter and foundation accomplishments, and a history timeline.
- Photo gallery with an accessible modal, previous/next controls, and keyboard support.
- Get involved dialog linking directly to the chapter's actual communication channels.
- Locally hosted photographs and fonts; no third-party scripts or tracking.

## Content and sources

The chapter supplied its name, school, social channels, official logo, photos, and confirmed fundraiser schedule. Chapter programs and the Bluffview location come from the ESF Mass Document.

- Chapter Instagram: https://www.instagram.com/esf_basiscedarpark/
- Chapter journal: https://substack.com/@endlesssmilesfoundationbcpk
- Foundation mission and photographs: https://www.endlesssmilesfoundation.org/
- Foundation history: https://www.endlesssmilesfoundation.org/our-story
- Foundation projects and camp figures: https://www.endlesssmilesfoundation.org/projects
- Chapter listing: https://www.endlesssmilesfoundation.org/chapters

The 50 children, 15 volunteers, and $1,000 raised are the **wider foundation's STEAM camp figures**, not chapter totals. The past projects section now opens with confirmed chapter activities: nurse appreciation baskets and goodies, and cards for hospitalized children. Wider-foundation projects are labeled separately. Substack and Instagram could not be read in the build environment, so links are provided without an invented social feed.

`assets/nurseappreciation.png` and `assets/cards.png` were uploaded by the site owner and show confirmed BASIS Cedar Park chapter activities. They appear in the hero scrapbook, past activities, and photo viewer. Other images in `assets/` were published by the wider foundation. `assets/fonts/` contains Google Fonts: Bricolage Grotesque, DM Sans, and Caveat, distributed under the SIL Open Font License; license texts are included alongside the font files.

## Editing

Edit each page’s HTML for its content, the shared styles in `styles.css`, and interactions in `app.js`. For event changes, update `events.html`, the Updates noticeboard, and the site-wide announcement and Get involved dialog. Once the fundraiser is past, move its confirmed recap to `#past-panel` and update the upcoming tab's count.

The contact links do not submit data on visitors' behalf. Subscriptions and messages happen on the linked platforms. There is no donation checkout, registration database, or signup form.

`.openai/hosting.json` configures the private Sites deployment. `scripts/build.mjs` prepares a portable static directory that can also be hosted elsewhere.

## Chapter document update

Content was reconciled with the user-authorized ESF Mass Document in connected Google Drive. Public updates include chapter programs, the Storytime Magic and cards-and-bracelets milestone, meeting guidance, newsletter and project interest forms, and the $3,000 fundraising target. Personal email addresses, attendance data, member hours spreadsheets, internal document links, and shopping assignments are not published. No medical eligibility or hospital-access requirements are invented. Newsletter sections remain planned, not published issues.

## Separate pages

The site now has seven independently accessible static pages: `index.html` (Home), `about.html` (mission and history), `updates.html` (happenings), `events.html` (upcoming and past events), `projects.html` (future and ongoing projects), `gallery.html` (chapter photos), and `impact.html` (goals and accomplishments). Shared menus identify the current page. Old homepage section links redirect through `page-map.js`; cross-page links work without JavaScript. Gallery code only initializes on pages with gallery controls.

Run `npm ci` before building. `npm run dev` builds and serves `dist/`, including the existing Vercel Speed Insights module. `npm run check` validates links, targets, headings, metadata, and local files across all seven pages. The build copies every root HTML page and the shared assets to `dist/`, which is served by Vercel and Sites. Vercel Analytics and Speed Insights integrations are retained.
