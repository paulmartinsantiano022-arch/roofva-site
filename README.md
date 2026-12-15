# Roof VA Solutions website

Plain HTML/CSS/JS site for roofvasolutions.com. No build step and no framework.

## Where things live
- `index.html`: Home page. Each other page is a folder with its own `index.html` (`services/`, `how-it-works/`, `pricing/`, `about/`, `blog/`, `contact/`).
- `assets/styles.css`: All colors, fonts and layout. Brand colors are at the top (`--pink`, `--navy`).
- `assets/site.js`: Header, footer, email, phone, Calendly link, and the contact form's Google Form connection.
- `blog/<post-name>/index.html`: One folder per blog post.

## Contact form
The form on `/contact/` sends answers to the Google Form "Roof VA Solutions – Get Started".
Responses appear in that form's **Responses** tab.
If you add, remove or rename a question in the Google Form, the field IDs in `assets/site.js` (`GOOGLE_FORM.fields`) must be updated to match.

## Hosting
Hosted on GitHub Pages from the `main` branch. Every push to `main` goes live in a minute or two.
The `CNAME` file holds the custom domain (roofvasolutions.com). Don't delete it.
