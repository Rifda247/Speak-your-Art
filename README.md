# Speak Your Art

Premium single-page website for the **Speak Your Art** spoken-word poetry initiative.
Built with React + Vite and plain CSS. No other frameworks.

## Run it

You need [Node.js](https://nodejs.org) 18 or newer.

```bash
npm install
npm run dev
```

The site opens at http://localhost:5173. To make a production build, run `npm run build`
(output goes to `dist/`), and `npm run preview` to test that build locally.

## Add your photography

Photos are placeholders. Replace these files in `public/images/` with your own,
**keeping the same file names**. Nothing in the code needs to change.

| File              | Used in             | Suggested size / shape         |
| ----------------- | ------------------- | ------------------------------ |
| `hero.jpg`        | Home (hero)         | Portrait, about 1200 x 1500    |
| `about.jpg`       | About               | Portrait, about 1000 x 1300    |
| `competition.jpg` | The Competition     | Landscape, about 1400 x 1000   |

Tips: use JPG or WebP under about 400 KB each. Put the performer or microphone in the
centre of the frame, because the shapes crop the edges. If you use a different file name,
update the paths in `src/config.js`.

## Plug in your real links

Everything you are likely to change is in **`src/config.js`**:

- `SUBMISSION_URL`: your official Google Docs / Google Forms submission link. While it
  is empty, the button in The Competition sends visitors to the contact section.
- `CONTACT_EMAIL`, `INSTAGRAM_URL`, `TIKTOK_URL`: currently placeholders. Replace them.
- `FORM_ENDPOINT`: optional. Add a service such as Formspree to receive form messages
  directly. See "Contact form" below.

## Contact form

The form validates name, email, subject and message in the browser.

- **No `FORM_ENDPOINT` set (default):** on a valid submit the visitor's email app opens
  with the message pre-filled, addressed to `CONTACT_EMAIL`. The page says clearly that
  the message has **not** been sent until they press Send. Nothing is faked.
- **`FORM_ENDPOINT` set:** the form posts to that service and shows "Message sent" only
  when the service confirms success. If it fails, an error is shown.

## Logo and favicon

- The logo used on the site is `src/assets/logo.png` (your supplied logo, with its baked-in
  checkerboard background removed so it sits cleanly on black). The original file you
  supplied is kept in `assets-source/logo-original.jpeg`.
- For the sharpest result, replace `src/assets/logo.png` with a true transparent PNG or
  SVG export of the logo (same file name works as is).
- Favicons are in `public/favicon/`, cropped from the pen-microphone mark of the logo.

## Project structure

```
speak-your-art/
├── public/
│   ├── images/            hero.jpg, about.jpg, competition.jpg (placeholders)
│   └── favicon/
├── src/
│   ├── assets/logo.png
│   ├── components/        Navbar, Hero, About, Competition, HowItWorks,
│   │                      Judges, Contact, Footer, Photo, Reveal
│   ├── hooks/             useReveal, useActiveSection
│   ├── styles/            global.css, sections.css, responsive.css
│   ├── config.js          links, email, image paths
│   ├── App.jsx
│   └── main.jsx
├── assets-source/         original logo upload
├── index.html
├── package.json
└── vite.config.js
```

## Notes

- Fonts (Cormorant Garamond and Manrope) are installed through npm and bundled with the
  site, so there are no external font requests.
- Animations are light and switch off automatically for visitors who prefer reduced motion.
- No competition dates, prizes, themes, eligibility rules or judges are invented. Those
  areas read "To be announced" or "To be unveiled" until you add real details in the
  components (`Competition.jsx` for the overview list, `Judges.jsx` for the judge cards).
- The Mission, Vision and What We Believe paragraphs in `About.jsx` were drafted from
  your About copy. Edit them freely.
