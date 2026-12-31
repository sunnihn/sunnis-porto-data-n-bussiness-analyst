# Sunni's Supermarket World (BA / DA edition)

Static site, no build step. Tagline: Turning Data into Business Decisions.

## Deploy to Vercel
1. Unzip, then run `npx vercel` in this folder (framework preset: Other, no build command, output directory `.`), or drag the folder into vercel.com/new.
2. Or push to GitHub and import the repository in Vercel.

## Edit content
- `data.js`: projects, experiences, awards, certificates (original data).
- `data2.js`: v2 layer. Screenshots, experience photos, three added projects (Love Calculator, EcDorH UI/UX, Poppy Playtime fan project), two added roles (BEM ITS Sosmas, GERIGI ITS 2024), and the Data Analyst / Business Analyst track tags.
- `insights.js`: charts. They are computed from the data files; no numbers are typed in.
- `style.css` + `v2.css`: styles. `app.js`: behaviour.
- `assets/`: images and logos. See `LOGO_CREDITS.md`.

## Motion
The hero uses a sharp pixel-art aisle image with a slow zoom. A Pause button stops the motion, and the motion is off when the visitor prefers reduced motion. No music.

Language: the EN/ID button in the navigation switches the whole page between English and Indonesian and remembers the choice. Text is written in English in the data files; `i18n.js`, `id-ui.js` and `id-data.js` hold the Indonesian translations. Technical names, tool names and some proper nouns stay in English on purpose. To add a translation, add an `English text: Indonesian text` pair to `id-data.js`.

## Items to verify before publishing
- miHoYo is labelled "Business Analyst Camp" as requested; the volunteer PDF calls it "Digital Marketing Intern".
- Group photos show other people; confirm consent.
- Poppy Playtime is an unofficial fan project; MetaFlow results are synthetic simulation.
- Project links: check each still opens.
- No phone number, address, GPA or private email is on the site.
