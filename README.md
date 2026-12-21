# slavikmanukyan.github.io

My personal site: software developer & travel addict.
Plain HTML, CSS and a little JavaScript. No build step, served straight from this branch by GitHub Pages.

## Edit the content

Everything you see on the page comes from three files in `data/`:

| File | What's in it |
| --- | --- |
| `data/site.js` | Name, tagline, intro and contact links (email, LinkedIn, Instagram, X, Telegram). Empty links are hidden. |
| `data/projects.js` | The project cards and "The lab" chips. |
| `data/travel.js` | ✈️ Countries you've visited (by two-letter code), optional cities, years and notes, your next trip, and travel photos. |

### Travel

```js
visited: [
  { code: "GE", year: 2022, cities: ["Tbilisi", "Kazbegi"], note: "Khachapuri at midnight" },
  { code: "IT" },
],
```

The map, the counters and the passport stamps are built from this list.
Country codes: [ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2).

Photos go in `assets/img/travel/` and are listed under `photos` in the same file.
The **Postcards** section stays hidden until there's at least one photo.

## Run it locally

```sh
python3 -m http.server 8000   # then open http://localhost:8000
```

(The world map is loaded with `fetch`, so open it through a local server rather than as a file.)

## Notes

- `assets/world.svg` is generated from [Natural Earth](https://www.naturalearthdata.com/) data via [world-atlas](https://github.com/topojson/world-atlas) (public domain). Small countries and islands that don't show at this scale appear as dots once visited.
- Light and dark themes follow the system setting; the toggle in the top bar remembers your choice.
