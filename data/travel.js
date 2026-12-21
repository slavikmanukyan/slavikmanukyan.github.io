/*
 * ─────────────────────────────────────────────────────────────
 *  TRAVEL  ·  ✈️  fill this in!
 * ─────────────────────────────────────────────────────────────
 *  visited → every country you've been to. The map, the counters
 *            and the passport stamps are all built from this list.
 *
 *    code    two-letter country code (ISO 3166-1 alpha-2), e.g. "FR", "JP", "AM"
 *            full list: https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2
 *    year    optional, the year of your first (or favourite) trip
 *    cities  optional list of places
 *    note    optional one-liner shown on the stamp
 *
 *  photos → your own pictures. Put the files in assets/img/travel/
 *           (JPG or WebP, around 1600px wide is plenty) and list them here.
 *           Leave the list empty and the Postcards section stays hidden.
 *
 *  home   → where your trips start (shown as a pin on the map). Optional.
 *  next   → your next destination. Optional; leave "" to hide it.
 */
window.TRAVEL = {
  home: "",          // e.g. "AM"
  next: "",          // e.g. "Japan, spring 2027"

  visited: [
    // { code: "GE", year: 2022, cities: ["Tbilisi", "Kazbegi"], note: "Khachapuri at midnight" },
    // { code: "IT", year: 2023, cities: ["Rome", "Florence"] },
  ],

  photos: [
    // { src: "assets/img/travel/kazbegi.jpg", place: "Kazbegi, Georgia", caption: "Gergeti at sunrise" },
  ],
};
