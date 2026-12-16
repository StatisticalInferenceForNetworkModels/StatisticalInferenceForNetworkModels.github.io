# SINM website (sinm.network)

A plain static site: no Jekyll, no build step, nothing to install.
GitHub Pages publishes it directly from this repository.

## What's in the repository

```
index.html     the home page (shows the current year)
years/         ← THE CONTENT: one file per year (2027.js, 2026.js, …)
archive/       past years, one folder each (2014 … 2026)
assets/        design and files: css, js, images, files (PDFs), icons
404.html       "page not found"; also forwards old links to their new place
CNAME          keeps the sinm.network domain (don't delete)
.nojekyll      tells GitHub to publish the files as they are (don't delete)
```

Day to day, you only touch **`years/`**, **`assets/js/config.js`**, and sometimes **`assets/images/`** or **`assets/files/`**.

## Editing this year's page

Open `years/2027.js` in any text editor and change the text.

- **Key dates and links** for the left-hand sidebar are in `keyDates` and `links`.
- **The main text** is in `intro`, between the ` backticks. It's ordinary HTML.
- **Schedule:** add one line per slot, like
  `{ time: "9:00-9:20", title: "...", speaker: "...", type: "Contributed" },`.
  For breaks, leave `speaker` and `type` empty and the row is shaded.
- **Invited speakers:** `{ name: "...", affiliation: "...", url: "https://..." },`
- **Organizers:** in the same format. The line under the list comes from `organizersNote`.
- **A new PDF or photo:** put it in `assets/files/` or `assets/images/` and link to it as `/assets/files/name.pdf`.

Watch the commas and quotes. If the page goes blank, a comma or quote is usually missing near your last edit.

## Starting a new year (for example 2028)

1. **Archive this year:** in `archive/`, copy any of the 2020–2026 folders and rename the copy `2027`.
   The folders are all identical, so don't change anything inside.
2. **Make next year's content:** copy `years/2027.js` to `years/2028.js` and edit it: year, tagline, date, city,
   banner photo (put it in `assets/images/`), dates, speakers and text.
3. **Update the settings:** in `assets/js/config.js`, set `currentYear: 2028` and add `2028` to the front of `years`.

The home page now shows 2028, and 2027 moves to sinm.network/archive/2027/ and the year menu.

## Previewing before you publish

The pages use absolute links (`/assets/...`), so double-clicking `index.html` won't display the site properly. To preview it locally:

```
cd ~/Desktop/HKU/SINM/SINM-website-repo
python3 -m http.server 8000
```

Then open http://localhost:8000 and press Ctrl+C in the terminal when you're done.

## Publishing

```
cd ~/Desktop/HKU/SINM/SINM-website-repo
git pull
# ...make your edits...
git add -A
git commit -m "Describe what you changed"
git push
```

The site updates about a minute later.

- **Undoing a mistake:** `git revert --no-edit HEAD`, then `git push`, restores the previous version.
- **The old Jekyll site (up to 2026)** is saved permanently in the `old-site-2026-branch` branch and the `old-site-2026` tag.
