# Portfolio site

Plain HTML, CSS and JavaScript. No build step. Open `index.html` through any web server.

- `js/content.js`: contact details, voice and video captions, WhatsApp chats, Claude answers, emails
- `js/show.js`: the Netflix window: the seven ads, why each one worked or didn’t, the player and the guess
- `js/notion.js`: every page in the Notion library
- `index.html`: the painting, the desktop, About, FaceTime, Gmail
- `js/main.js`: password, menus, windows, dock and how each app behaves
- `css/style.css`: all styling

To swap the voice message, video or CV, replace the file in `assets/` and check its path in `SETTINGS` at the top of `js/content.js`. The captions sit in the same file and need new timings if the recording changes. The CV also has a picture version, `assets/img/cv.webp`, so replace both.

The password is a joke, not security. Everything on the site is public.
App names and logos belong to their owners. Icons come from Simple Icons. Fonts are Inter, Source Serif 4 and Nanum Pen Script (SIL Open Font License).
