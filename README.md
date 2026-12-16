# SINM website (sinm.network)

This is a plain static site: no Jekyll, no build step, nothing to install.
The same folder works on GitHub Pages or on Netlify.

## What's where

| Path | What it is |
|---|---|
| `js/config.js` | **Settings:** the current year and the list of years in the menu |
| `years/2027.js` | **All the content for one year:** text, dates, schedule, speakers, organizers |
| `images/` | Banner photos (`dresden.png`, `boston.jpg`, …) |
| `files/` | PDFs linked from the pages |
| `2020/` … `2027/` | One small, identical `index.html` per year. Don't edit these |
| `2014/` … `2019/` | The original saved Weebly pages, kept as they were |
| `assets/sinmXXXX/`, `sinm2026/`, `invited/` | Redirects, so old links still work |
| `css/style.css`, `js/site.js`, `index.html` | Shared design and page engine. You shouldn't need to edit these |

## Editing this year's page

Open `years/2027.js` in any text editor and change the text.
For example, when the abstract deadline is set, change `"Abstract deadline: TBA"` in `keyDates`,
and the deadline sentences in `intro`.

- Schedule: add one line per slot, like `{ time: "9:00-9:20", title: "...", speaker: "...", type: "Contributed" },`.
  For breaks, leave `speaker` and `type` empty and the row is shaded.
- Invited speakers: `{ name: "...", affiliation: "...", url: "https://..." },`
- Watch the commas and quotes. If the page goes blank, a comma or quote is usually missing near your last edit.

## Starting a new year (for example 2028)

1. **Copy a year folder:** duplicate the `2027` folder and rename the copy `2028`. Don't change anything inside it.
2. **Copy the content file:** duplicate `years/2027.js` as `years/2028.js` and edit it: the year, tagline, date, city, banner
   (put the new photo in `images/`), dates, speakers and text.
3. **Update the settings:** in `js/config.js`, set `currentYear: 2028` and add `2028` to the front of `years`.

That's all. The home page now shows 2028, and 2027 stays available at sinm.network/2027/ and in the year menu.

## Checking before you publish

The pages use absolute links (`/css/...`), so double-clicking `index.html` won't display the site properly. To preview it locally:

```
cd path/to/this/folder
python3 -m http.server 8000
```

Then open http://localhost:8000 and press Ctrl+C in the terminal when you're done.

## Publishing with GitHub (keeps the sinm.network domain)

The `CNAME` file keeps the custom domain, and `.nojekyll` tells GitHub to serve the files as they are.
After the first switch-over, a yearly update is just this:

```
cd path/to/your/repo
git pull
# ...make your edits...
git add -A
git commit -m "Update 2028 schedule"
git push
```

The site updates about a minute later.

**Undoing a mistake:** `git revert --no-edit HEAD` followed by `git push` restores the previous version.

## Publishing with Netlify instead

Drag this folder onto https://app.netlify.com/drop.
To keep sinm.network on Netlify, add it under *Domain management* and change the domain's DNS records as Netlify instructs.
