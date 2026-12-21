/* Renders the page from data/site.js, data/projects.js and data/travel.js.
   No build step, no dependencies. */
(function () {
  "use strict";

  var SITE = window.SITE || {};
  var PROJECTS = window.PROJECTS || { featured: [], lab: [] };
  var TRAVEL = window.TRAVEL || { visited: [], photos: [] };
  var GH = SITE.github || "slavikmanukyan";

  var LANG_COLORS = {
    Kotlin: "#A97BFF", JavaScript: "#E0B400", TypeScript: "#3178C6",
    Go: "#00ADD8", "C++": "#F34B7D", Python: "#3572A5", Rust: "#DEA584",
    Swift: "#F05138", Java: "#B07219", HTML: "#E34C26", CSS: "#663399",
  };

  var ICONS = {
    github: "M12 1.5a10.5 10.5 0 0 0-3.3 20.5c.5.1.7-.2.7-.5v-1.8c-2.9.6-3.6-1.4-3.6-1.4-.5-1.2-1.2-1.6-1.2-1.6-1-.7.1-.7.1-.7 1 .1 1.6 1.1 1.6 1.1.9 1.6 2.5 1.1 3.1.9.1-.7.4-1.1.7-1.4-2.3-.3-4.8-1.2-4.8-5.2 0-1.1.4-2.1 1.1-2.8-.1-.3-.5-1.4.1-2.8 0 0 .9-.3 2.9 1.1a10 10 0 0 1 5.2 0c2-1.4 2.9-1.1 2.9-1.1.6 1.4.2 2.5.1 2.8.7.7 1.1 1.7 1.1 2.8 0 4-2.5 4.9-4.8 5.2.4.3.7 1 .7 2v2.9c0 .3.2.6.7.5A10.5 10.5 0 0 0 12 1.5Z",
    email: "M3 5h18a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1Zm1 2.2V17h16V7.2l-8 5.3-8-5.3ZM5.2 7 12 11.5 18.8 7H5.2Z",
    linkedin: "M4 3h16a1 1 0 0 1 1 1v16a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1Zm2.5 7v7.5H9V10H6.5Zm1.25-4a1.4 1.4 0 1 0 0 2.8 1.4 1.4 0 0 0 0-2.8ZM11 10v7.5h2.5v-4c0-1.1.6-1.7 1.5-1.7s1.3.6 1.3 1.7v4h2.5v-4.6c0-2.2-1.2-3.1-2.9-3.1-1.2 0-2 .6-2.4 1.2V10H11Z",
    instagram: "M7 2h10a5 5 0 0 1 5 5v10a5 5 0 0 1-5 5H7a5 5 0 0 1-5-5V7a5 5 0 0 1 5-5Zm0 2a3 3 0 0 0-3 3v10a3 3 0 0 0 3 3h10a3 3 0 0 0 3-3V7a3 3 0 0 0-3-3H7Zm5 3.5a4.5 4.5 0 1 1 0 9 4.5 4.5 0 0 1 0-9Zm0 2a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5Zm5-3.3a1.1 1.1 0 1 1 0 2.2 1.1 1.1 0 0 1 0-2.2Z",
    x: "M17.8 3h3.1l-6.8 7.7L22 21h-6.2l-4.9-6.4L5.3 21H2.2l7.3-8.3L2 3h6.4l4.4 5.8L17.8 3Zm-1.1 16.2h1.7L7.4 4.7H5.6l11.1 14.5Z",
    telegram: "M21.5 3.5 2.8 10.7c-1 .4-1 1.8.1 2.1l4.6 1.4 1.8 5.6c.3.8 1.3 1 1.9.4l2.6-2.5 4.6 3.4c.7.5 1.7.1 1.9-.7L23 4.8c.2-1-.7-1.7-1.5-1.3ZM9.4 14.4l8.5-7.6-6.6 8.9-.3 2.6-1.6-3.9Z",
    live: "M14 3h7v7h-2V6.4l-8.3 8.3-1.4-1.4L17.6 5H14V3ZM5 5h6v2H5v12h12v-6h2v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2Z",
  };

  /* ---------- tiny DOM helper (text only, never innerHTML for data) ---------- */
  function h(tag, attrs, kids) {
    var el = document.createElement(tag);
    if (attrs) for (var k in attrs) {
      if (attrs[k] == null || attrs[k] === false) continue;
      if (k === "class") el.className = attrs[k];
      else if (k === "text") el.textContent = attrs[k];
      else if (k === "style") el.setAttribute("style", attrs[k]);
      else el.setAttribute(k, attrs[k]);
    }
    (kids || []).forEach(function (c) { if (c) el.appendChild(typeof c === "string" ? document.createTextNode(c) : c); });
    return el;
  }
  function icon(name) {
    var ns = "http://www.w3.org/2000/svg";
    var s = document.createElementNS(ns, "svg"); s.setAttribute("viewBox", "0 0 24 24"); s.setAttribute("aria-hidden", "true");
    var p = document.createElementNS(ns, "path"); p.setAttribute("d", ICONS[name]); p.setAttribute("fill-rule", "evenodd");
    s.appendChild(p); return s;
  }
  function safeUrl(u) { return /^https:\/\//i.test(u || "") ? u : null; }
  function repoUrl(r) { return "https://github.com/" + GH + "/" + r; }
  var $ = function (s) { return document.querySelector(s); };

  /* ---------- text bindings ---------- */
  document.querySelectorAll("[data-bind]").forEach(function (el) {
    var v = SITE[el.dataset.bind]; if (v) el.textContent = v;
  });
  if (SITE.name) document.title = SITE.name + " · " + (SITE.role || "Software developer") + " & travel addict";
  $("#year").textContent = new Date().getFullYear();
  $("#gh-all").href = "https://github.com/" + GH + "?tab=repositories";

  /* ---------- projects ---------- */
  var cards = $("#projects");
  (PROJECTS.featured || []).forEach(function (p, i) {
    var color = LANG_COLORS[p.lang] || "var(--accent)";
    var links = [h("a", { href: repoUrl(p.repo), target: "_blank", rel: "noopener" }, [icon("github"), "Source"])];
    if (p.extra) links.push(h("a", { href: repoUrl(p.extra.repo), target: "_blank", rel: "noopener" }, [icon("github"), p.extra.label]));
    if (safeUrl(p.live)) links.push(h("a", { href: p.live, target: "_blank", rel: "noopener" }, [icon("live"), "Live"]));
    cards.insertBefore(h("article", { class: "card reveal" + (i === 0 ? " card--hero" : ""), style: "--lang:" + color }, [
      h("div", { class: "card__top" }, [
        h("span", { class: "lang", text: p.lang }),
        i === 0 ? h("span", { class: "card__badge", text: "Latest" }) : null,
      ]),
      h("h3", { text: p.name }),
      h("p", { text: p.blurb }),
      h("ul", { class: "tags" }, (p.tags || []).map(function (t) { return h("li", { text: t }); })),
      h("div", { class: "card__links" }, links),
    ]), $("#lab-card"));
  });

  var lab = $("#lab");
  (PROJECTS.lab || []).forEach(function (p) {
    lab.appendChild(h("a", { class: "chip", href: repoUrl(p.repo), target: "_blank", rel: "noopener", text: p.name }));
  });

  var langs = {};
  (PROJECTS.featured || []).concat(PROJECTS.lab || []).forEach(function (p) { if (p.lang) langs[p.lang] = 1; });
  $("#stat-langs").textContent = Object.keys(langs).length;

  // Live public-repo count (falls back to the number in the HTML).
  if (window.fetch) {
    fetch("https://api.github.com/users/" + encodeURIComponent(GH))
      .then(function (r) { return r.ok ? r.json() : null; })
      .then(function (u) { if (u && u.public_repos) $("#stat-repos").textContent = u.public_repos; })
      .catch(function () {});
  }

  /* ---------- travel ---------- */
  var regionName = (function () {
    try { var dn = new Intl.DisplayNames(["en"], { type: "region" }); return function (c) { return dn.of(c) || c; }; }
    catch (e) { return function (c) { return c; }; }
  })();
  function flag(code) {
    return code.toUpperCase().replace(/./g, function (ch) { return String.fromCodePoint(127397 + ch.charCodeAt(0)); });
  }

  var seen = {};
  var visited = (TRAVEL.visited || []).filter(function (v) {
    var c = (v.code || "").toUpperCase();
    if (!/^[A-Z]{2}$/.test(c) || seen[c]) return false;
    v.code = c; seen[c] = 1; return true;
  });
  var cityCount = visited.reduce(function (n, v) { return n + (v.cities ? v.cities.length : 0); }, 0);
  $("#stat-countries").textContent = visited.length;

  var ts = $("#travel-stats");
  function pill(num, label, cls) {
    ts.appendChild(h("div", { class: "pill" + (cls ? " " + cls : "") }, [h("strong", { text: String(num) }), h("span", { text: label })]));
  }
  pill(visited.length, visited.length === 1 ? "country" : "countries");
  if (cityCount) pill(cityCount, cityCount === 1 ? "city" : "cities");
  pill(Math.round((visited.length / 195) * 100) + "%", "of the world");
  if (TRAVEL.next) ts.appendChild(h("div", { class: "pill pill--next" }, [h("span", { text: "Next stop" }), h("strong", { text: TRAVEL.next })]));

  // World map: an SVG with one shape per country, tagged with its code.
  var map = $("#map"), tip = $("#map-tip");
  fetch("assets/world.svg").then(function (r) { return r.text(); }).then(function (svgText) {
    var doc = new DOMParser().parseFromString(svgText, "image/svg+xml");
    var svg = document.importNode(doc.documentElement, true);
    map.insertBefore(svg, tip);

    visited.forEach(function (v, i) {
      svg.querySelectorAll('[data-c="' + v.code + '"]').forEach(function (el) {
        el.classList.add("v"); el.style.setProperty("--i", i);
      });
    });
    var home = (TRAVEL.home || "").toUpperCase();
    if (home) svg.querySelectorAll('[data-c="' + home + '"]').forEach(function (el) { el.classList.add("home", "v"); });

    if (!visited.length) map.appendChild(h("p", { class: "map__empty", text: "✈ The first pins are on their way." }));

    // animate the fill when the map scrolls into view
    if ("IntersectionObserver" in window) {
      new IntersectionObserver(function (es, o) {
        es.forEach(function (e) { if (e.isIntersecting) { svg.classList.add("is-animating"); o.disconnect(); } });
      }, { threshold: .3 }).observe(svg);
    }

    svg.addEventListener("pointermove", function (e) {
      var t = e.target.closest && e.target.closest("[data-c]");
      if (!t) { tip.classList.remove("on"); return; }
      var c = t.getAttribute("data-c");
      var label = regionName(c);
      if (t.classList.contains("home")) label += " · home";
      else if (t.classList.contains("v")) label = flag(c) + " " + label + " · visited";
      tip.textContent = label;
      var r = map.getBoundingClientRect();
      tip.style.left = (e.clientX - r.left) + "px";
      tip.style.top = (e.clientY - r.top) + "px";
      tip.classList.add("on");
    });
    svg.addEventListener("pointerleave", function () { tip.classList.remove("on"); });
  }).catch(function () { map.hidden = true; });

  // Passport stamps
  var stamps = $("#stamps");
  visited.slice().sort(function (a, b) { return (b.year || 0) - (a.year || 0); }).forEach(function (v, i) {
    var rot = [-2, 1.5, -1, 2, -1.5, 1][i % 6];
    stamps.appendChild(h("article", { class: "stamp reveal", style: "--rot:" + rot + "deg" }, [
      h("div", { class: "stamp__flag", "aria-hidden": "true", text: flag(v.code) }),
      v.year ? h("span", { class: "stamp__year", text: String(v.year) }) : null,
      h("h4", { text: regionName(v.code) }),
      v.cities && v.cities.length ? h("p", { class: "stamp__cities", text: v.cities.join(" · ") }) : null,
      v.note ? h("p", { class: "stamp__note", text: "“" + v.note + "”" }) : null,
    ]));
  });

  // Postcards (only shown when there are photos)
  var photos = (TRAVEL.photos || []).filter(function (p) { return p && p.src; });
  if (photos.length) {
    $("#postcards").hidden = false;
    var grid = $("#postcards-grid");
    photos.forEach(function (p) {
      grid.appendChild(h("figure", { class: "postcard reveal" }, [
        h("img", { src: p.src, alt: p.caption || p.place || "Travel photo", loading: "lazy", decoding: "async" }),
        (p.place || p.caption) ? h("figcaption", null, [p.place ? h("strong", { text: p.place }) : null, p.caption || ""]) : null,
      ]));
    });
  }

  /* ---------- contact links ---------- */
  var links = $("#links"), L = SITE.links || {};
  function link(href, ic, label) { links.appendChild(h("a", { href: href, target: href.indexOf("mailto:") ? "_blank" : null, rel: "noopener" }, [icon(ic), label])); }
  link("https://github.com/" + GH, "github", "GitHub");
  if (L.email && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(L.email)) link("mailto:" + L.email, "email", "Email");
  if (safeUrl(L.linkedin)) link(L.linkedin, "linkedin", "LinkedIn");
  if (safeUrl(L.instagram)) link(L.instagram, "instagram", "Instagram");
  if (safeUrl(L.x)) link(L.x, "x", "X");
  if (safeUrl(L.telegram)) link(L.telegram, "telegram", "Telegram");

  /* ---------- theme toggle ---------- */
  var root = document.documentElement;
  $(".theme-toggle").addEventListener("click", function () {
    var dark = root.dataset.theme ? root.dataset.theme === "dark" : matchMedia("(prefers-color-scheme: dark)").matches;
    root.dataset.theme = dark ? "light" : "dark";
    localStorage.setItem("theme", root.dataset.theme);
  });

  /* ---------- nav state + scroll reveal ---------- */
  var nav = $(".nav");
  addEventListener("scroll", function () {
    nav.classList.toggle("is-scrolled", scrollY > 8);
    if (scrollY < 200) document.querySelectorAll(".nav__links a.is-active").forEach(function (a) { a.classList.remove("is-active"); });
  }, { passive: true });

  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } });
    }, { rootMargin: "0px 0px -8% 0px" });
    document.querySelectorAll(".reveal").forEach(function (el) { io.observe(el); });

    var navLinks = document.querySelectorAll(".nav__links a");
    var spy = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (!e.isIntersecting) return;
        navLinks.forEach(function (a) { a.classList.toggle("is-active", a.getAttribute("href") === "#" + e.target.id); });
      });
    }, { rootMargin: "-45% 0px -50% 0px" });
    ["code", "travel", "contact"].forEach(function (id) { var s = document.getElementById(id); if (s) spy.observe(s); });
  } else {
    document.querySelectorAll(".reveal").forEach(function (el) { el.classList.add("in"); });
  }
})();
