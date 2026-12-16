/* Archive — rug homepage
   The rug is rebuilt knot by knot from the original artwork (40 × 60 grid).
   Each image is cut into squares that are scattered through the weave.
   Six rows of the rug can be pulled out to the right to go to another page. */

const PALETTE = ["#358db1", "#9f3e2b", "#df5b3d", "#5f221e", "#fffffe", "#f18360"];

const RUG = [
  "0000000000000000000000000000000000000000",
  "1123222321112422242111242224211123222321",
  "1232322232124242224212424222421232322232",
  "2322232321242224242124222424212322232321",
  "1232223211124222421112422242111232223211",
  "0000000000000000000000000000000000000000",
  "3333333333333333333333333333333333333333",
  "3333333333333333333333333333333333333333",
  "3333311111333111113333111113331111133333",
  "3323311111131113111331113111311111133233",
  "3424331131111130311111130311111311334243",
  "3323311303111310131111310131113031133233",
  "3424313111313331333113331333131113134243",
  "3323331303111310131331310131113031333233",
  "3333311131111130313333130311111311133333",
  "3323311111111113133223313111111111133233",
  "3424331414141111332442331111414141334243",
  "3323311144411113324004233111144411133233",
  "3424311414141133220000323311414141134243",
  "3323331111111332400110042331111111333233",
  "3333311111113322001441003233111111133333",
  "3313311111133240011111100423311111133133",
  "3414331111332200133113310032331111334143",
  "3313311113324001333333331004233111133133",
  "3414311133240013334334333100423311134143",
  "3313331132401143343333433411042311333133",
  "3333311132401143430000343411042311133333",
  "3313311132200133340110433310022311133133",
  "3313331132200130001441000310022311333133",
  "3222311132401140115335110411042311132223",
  "3222311132401140115335110411042311132223",
  "3313331132200130001441000310022311333133",
  "3313311132200133340110433310022311133133",
  "3333311132401143430000343411042311133333",
  "3313331132401143343333433411042311333133",
  "3414311133240013334334333100423311134143",
  "3313311113324001333333331004233111133133",
  "3414331111332200133113310022331111334143",
  "3313311111133240011111100423311111133133",
  "3333311111113322001441002233111111133333",
  "3323331111111332400110042331111111333233",
  "3424311414141133230000223311414141134243",
  "3323311144411113324004233111144411133233",
  "3424331414141111332442331111414141334243",
  "3323311111111113133223313111111111133233",
  "3333311131111130313333130311111311133333",
  "3323331303111310131331310131113031333233",
  "3424313111313331333113331333131113134243",
  "3323311301111310131111310131113031133233",
  "3424331131111130311111130311111311334243",
  "3323311111131113111331113111311111133233",
  "3333311111333111113333111113331111133333",
  "3333333333333333333333333333333333333333",
  "3333333333333333333333333333333333333333",
  "0000000000000000000000000000000000000000",
  "1153555351115455545111545554511153555351",
  "1535355535154545554515454555451535355535",
  "5355535351545554545154555454515355535351",
  "1535553511154555451115455545111535553511",
  "0000000000000000000000000000000000000000"
];

// Each image is cut into a grid of squares (cols × rows). A selection of those
// squares is scattered across the rug, each one filling a single missing knot.
const PHOTOS = [
  { src: "images/bar-mitzvah.jpg",      title: "Bension Varon Bar Mitzvah, 1945 - Varon Family Photo Collection",                    cols: 10, rows: 12 },
  { src: "images/istanbul-map.jpg",     title: "Istanbul Suburbs, map - Varon Family Photo Collection",          cols: 12, rows: 10 },
  { src: "images/bike.jpg",             title: "Bension Varon on bike, date unknown - Varon Family Photo Collection",                           cols: 9,  rows: 14 },
  { src: "images/lil-regine.jpg",       title: "Regine and Hasday - Varon Family Photo Collection",                     cols: 9,  rows: 12 },
  { src: "images/pont-de-stamboul.jpg", title: "Le Pont de Stamboul, postcard - Turkish Postcard Collection",  cols: 14, rows: 9  },
  { src: "images/varon-ve-sadaka.jpg",  title: "Varon ve Sadaka, shop card - Varon Family Photo Collection",     cols: 13, rows: 9  },
{ src: "images/dame turcque.png",     title: "Dame Turcque, postcard - Turkish Postcard Collection",               cols: 9,  rows: 14 },
  { src: "images/boats.jpg.webp",       title: "Bosporus Boats seen from Moving coach - Charles Cushman Collection",                                  cols: 13, rows: 9  },
  { src: "images/10.14.5.jpeg",         title: "Map of Spain and Portugal, Mercator, 1630 - Illustrations from Tale of a Name", cols: 13, rows: 9  },
  { src: "images/varon-fam.jpeg",       title: "Varon family 1954 - Varon Family Photo Collection",                           cols: 13, rows: 10 },
  { src: "images/regine70.jpeg",        title: "Regine Varon age 70 - Varon Family Photo Collection",                                 cols: 14, rows: 9  },
  { src: "images/mom and opi.png",      title: "Elizabeth and Bension Varon, 2000 - Varon Family Photo Collection",                            cols: 9,  rows: 13 },
  { src: "images/kilim-postcard1.png",  title: "Kilim Postcard 1 - Made by Me: Kilim Typeface Postcards",                         cols: 9,  rows: 13 },
  { src: "images/kilim-postcard3.png",  title: "Kilim postcard 3 - Made by Me: Kilim Typeface Postcards",                         cols: 9,  rows: 13 },
    { src: "images/galata.jpeg",  title: "Galata Kulesi - Charles Cushman Collection",                         cols: 9,  rows: 13 },


];

// Rows of the rug that can be pulled out to the right, and the page each one opens
const STRINGS = [
  { row: 8, href: "speakingwithghosts.html",   title: "Speaking with Ghosts", 
    media: ["ocean.jpeg", "young-opi.jpeg", "mom-and-opi.png", "street-postcard.jpeg"]},
 { row: 17, href: "strangerinproximity.html",   title: "Stranger in Proximity" },
    { row: 26,  href: "languageisaworld.html", title: "A Language is a World",
    media: ["Commuters from Bosporus Ferries in Istanbul", "Varon Family Portrait at Robert College", "Made by Me: Kilim typeface postcards"] },
  { row: 35, href: "writtensooner.html", title: "I Wish I Could Have Written to you Sooner" },
  { row: 44, href: "thequestionsaretheanswers.html",       title: "The Questions are the Answers" },
  { row: 52, href: "about.html",     title: "About the Archive" },
];
// Extra dropdowns in the collections overlay, under the string pages.
// Each item is either plain text: "name"
// or a link:                      { name: "name", href: "page-or-url" }
const GROUPS = [
  { title: "Photographs", items: [{ name: "Charles Cushman Collection", href: "https://digitalcollections.iu.edu/collections/2801pg36g?utf8=%E2%9C%93&sort=score+desc%2C+system_create_dtsi+desc&per_page=100&locale=en&view=gallery" }, 
    { name: "Varon Family Photos", href: "https://drive.google.com/drive/folders/1xw6EdDV1eVyV1w7lBQbPBbNeGkQyVkHz?usp=drive_link" }, 
    { name: "Turkish Postcard Collection", href: "https://drive.google.com/file/d/1OPx89mReiktJAxnAEDE8DMu0ddwg9jdM/view?usp=sharing" },
  { name: "Illustrations from Tale of a Name", href: "https://drive.google.com/file/d/1QBJDFlf0R7Vhl9Cu2tgDgj_IIqJ0TqlP/view?usp=sharing" },
  { name: "Film: Songs of the Sephardim in Izmir", href: "https://www.brookesaias.com/film-video/sephardim" }
  ] },
  { title: "Writing",     items: [{ name: "The Future of the Past", href: "https://www.sephardichorizons.org/Volume6/Issue2/Varon.html" },
    { name: "Introduction to Cultures in Counterpoint", href: "https://drive.google.com/file/d/1r9N5FW9TJXYJq4L-mBYd48cwxdw3Q01l/view?usp=sharing" },
    { name: "Preface to Gifts of Language", href: "https://drive.google.com/file/d/19dmsByn2b9yaNknjmZEtLbSVO8CiZ9EE/view?usp=sharing" },
  { name: "Foreward to Tale of a Name", href: "https://drive.google.com/file/d/1iFPvhEDlSeV1pujcc_DctNUzyITPeUwQ/view?usp=sharing"},
  { name: "Los Varones de Çanakkale, Dardanelles, Migdalim, Kale-i Sultaniye", href: "https://drive.google.com/file/d/1zAoDDOUTmKtWzS_KbHop8Dm_6pKbA8uf/view?usp=sharing"}
] },
  { title: "Made by Me",  items: [{ name: "Kilim typeface postcards", href: "https://drive.google.com/drive/folders/1lmmJoM354RpbOACs3FEAhA6sN5ZJ0tq_?usp=drive_link" },
    { name: "Tapestry Computations", href: "https://editor.p5js.org/ehitchco/full/Xjvs5okq4" },
    { name: "Photo Collages", href: "https://drive.google.com/drive/folders/1wnnlvtXgqceMQOdwUJR4unh17RBUvMoX?usp=drive_link" }
  ] },
];
// How many squares of each image are scattered into the rug
const PIECES_PER_IMAGE = 38;

// How far (in knots) a strand must be pulled before it comes free
const SNAP_DISTANCE = 8;

const COLS = RUG[0].length;
const ROWS = RUG.length;
const strungRows = new Set(STRINGS.map((s) => s.row));

// Small seeded random so the rug wears the same way on every visit
let seed = 1931;
const rand = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
const shuffle = (arr) => {
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
};

const rugEl = document.getElementById("rug");
const photosEl = document.getElementById("photos");
const weaveEl = document.getElementById("weave");
const captionEl = document.getElementById("caption");
// The orange subhead: a hint by default, an image's title while you hover one of its pieces
const CAPTION_DEFAULT = "the varon archive";
const caption = (text) => { captionEl.textContent = text || CAPTION_DEFAULT; };
caption();

const label = (i) => PHOTOS[i].title;
/* ---------- Skip the weave-in when arriving with the back/forward buttons ---------- */
const navType = (performance.getEntriesByType("navigation")[0] || {}).type;
const cameBack = navType === "back_forward" || sessionStorage.getItem("skipWeave") === "1";
sessionStorage.removeItem("skipWeave");
if (cameBack) document.body.classList.add("no-weave");
/* ---------- Weave-in on load: warp drops first, then the rows fill downward ---------- */
const WARP_TIME = 0.5;    // seconds for the warp threads to drop in
const ROW_STEP = 0.022;   // seconds between one row and the next
const weaveDelay = (r) => (WARP_TIME * 0.9 + r * ROW_STEP).toFixed(3) + "s";
/* ---------- Weave ---------- */
const knots = [];
const frag = document.createDocumentFragment();
for (let r = 0; r < ROWS; r++) {
  knots.push([]);
  for (let c = 0; c < COLS; c++) {
    const knot = document.createElement("div");
    knot.className = "knot";
    knot.style.setProperty("--in", weaveDelay(r)); // when this row weaves in on load
    knot.style.setProperty("--c", PALETTE[+RUG[r][c]]);
    if (strungRows.has(r)) {
      knot.classList.add("strung");
      // the row's two ends close the hover outline
      if (c === 0) knot.classList.add("row-start");
      if (c === COLS - 1) knot.classList.add("row-end");
    }
    if ((r + c) % 2 === 1) knot.classList.add("shade"); // checkerboard of slightly darker knots
    knots[r].push(knot);
    frag.appendChild(knot);
  }
}
weaveEl.appendChild(frag);

/* ---------- Scattered pieces ---------- */
// Spots for pieces: anywhere except the pull-rows, never touching another piece
const spots = [];
for (let r = 0; r < ROWS; r++)
  for (let c = 0; c < COLS; c++) if (!strungRows.has(r)) spots.push([r, c]);
shuffle(spots);
const taken = new Set();
const free = (r, c) => {
  for (let dr = -1; dr <= 1; dr++)
    for (let dc = -1; dc <= 1; dc++) if (taken.has((r + dr) * COLS + c + dc)) return false;
  return true;
};

// Pick which squares of each image get used, then deal them out in turn
// so the images are mixed together across the rug
const decks = PHOTOS.map((p, i) => {
  const all = [];
  for (let y = 0; y < p.rows; y++) for (let x = 0; x < p.cols; x++) all.push([i, x, y]);
  return shuffle(all).slice(0, PIECES_PER_IMAGE);
});
const pieces = [];
for (let n = 0; n < PIECES_PER_IMAGE; n++) for (const d of decks) if (d[n]) pieces.push(d[n]);

let s0 = 0;
for (const [i, x, y] of pieces) {
  while (s0 < spots.length && !free(spots[s0][0], spots[s0][1])) s0++;
  if (s0 >= spots.length) break;
  const [r, c] = spots[s0++];
  taken.add(r * COLS + c);
  const p = PHOTOS[i];

  const tile = document.createElement("div");
  tile.className = "tile";
  tile.style.setProperty("--in", weaveDelay(r)); // appears with its row
  tile.style.left = (c / COLS) * 100 + "%";
  tile.style.top = (r / ROWS) * 100 + "%";
  tile.style.backgroundImage = `url("${p.src}")`;
  tile.style.backgroundSize = `${p.cols * 100}% ${p.rows * 100}%`;
  tile.style.backgroundPosition = `${(x / (p.cols - 1)) * 100}% ${(y / (p.rows - 1)) * 100}%`;
  tile.setAttribute("role", "button");
  tile.setAttribute("tabindex", "0");
  tile.setAttribute("aria-label", "A piece of " + p.title);
  tile.addEventListener("mouseenter", () => caption(label(i)));
  tile.addEventListener("mouseleave", () => caption(""));
  tile.addEventListener("focus", () => caption(label(i)));
  tile.addEventListener("blur", () => caption(""));
  tile.addEventListener("click", () => openViewer(i));
  tile.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") { e.preventDefault(); openViewer(i); }
  });
  photosEl.appendChild(tile);

  knots[r][c].classList.add("gone");
}

/* ---------- Strings ---------- */
const SVG = "http://www.w3.org/2000/svg";
const svg = document.createElementNS(SVG, "svg");
svg.setAttribute("class", "rug__strings");
svg.setAttribute("viewBox", `0 0 ${COLS} ${ROWS}`);
svg.setAttribute("preserveAspectRatio", "none");
rugEl.insertBefore(svg, weaveEl); // beneath the knots: the loom shows only where a row is pulled away

const el = (tag, attrs, parent) => {
  const n = document.createElementNS(SVG, tag);
  for (const k in attrs) n.setAttribute(k, attrs[k]);
  (parent || svg).appendChild(n);
  return n;
};

const WARP_X = [0.26, 0.74]; // two warp threads per column of knots

// Build one pull-row. The row keeps its own knots and pattern; pulling it slides
// the whole row out to the right, leaving bare loom and warp behind it.
function makeStrand(s) {
  const idx = s.row;
  const LEN = COLS;
  const g = el("g", { class: "strand" });
  const row = knots[idx];

  // The bare band of loom behind the row, only seen as the row is drawn out
  el("rect", { x: 0, y: idx, width: COLS, height: 1, class: "strand__band" }, g);
  for (let c = 0; c < COLS; c++)
    for (const wx of WARP_X)
      el("rect", { x: c + wx - 0.04, y: idx, width: 0.08, height: 1, class: "strand__warp" }, g);

  // The whole row is the handle
  const hit = el("rect", { x: 0, y: idx, width: COLS, height: 1, class: "strand__hit" }, g);
  hit.setAttribute("tabindex", "0");
  hit.setAttribute("role", "link");
  hit.setAttribute("aria-label", "Pull this row to the right to go to " + s.title);

  // A small tag on the row itself, next to the pointer: "Pull → Archive I"
  const tag = document.createElement("div");
  tag.className = "strand-tag";
  tag.textContent = "Pull this thread → " + s.title;
  tag.style.top = (idx / ROWS) * 100 + "%";
  tag.setAttribute("aria-hidden", "true");
  rugEl.appendChild(tag);
  let tagX = 0; // where the tag sits along the row, in knots

  const toPos = (e) => {
    const box = svg.getBoundingClientRect();
    return ((e.clientX - box.left) / box.width) * COLS;
  };

  let held = false, start = 0, offset = 0, anim = null;
  // The tag rides along with the row as it is pulled
  const placeTag = () => { tag.style.left = `calc(var(--cell) * ${tagX + offset})`; };
  const draw = () => {
    const t = offset ? `translateX(calc(var(--cell) * ${offset}))` : "";
    for (const k of row) k.style.transform = t;
    placeTag();
  };
  // Put the tag just right of the pointer, or just left of it near the right edge
  const followPointer = (e) => {
    const x = toPos(e);
    const cell = svg.getBoundingClientRect().width / COLS;
    const tagW = tag.offsetWidth / cell;
    tagX = x + 0.6 + tagW > COLS ? x - 0.6 - tagW : x + 0.6;
    placeTag();
  };

  // Ease the strand to a target offset
  const slideTo = (target, speed) => {
    cancelAnimationFrame(anim);
    const step = () => {
      offset += (target - offset) * speed;
      if (Math.abs(target - offset) < 0.02) { offset = target; draw(); return; }
      draw();
      anim = requestAnimationFrame(step);
    };
    step();
  };

  const snap = () => {
    held = false;
    tag.textContent = "→ " + s.title;
    // The strand is drawn the rest of the way out through the warp
    document.body.classList.add("is-leaving");
    slideTo(LEN + 1, 0.12);
    setTimeout(() => (window.location.href = s.href), 600);
  };

  // Hover: the row lightens a little and its tag appears
  const highlight = (on) => {
    row.forEach((k) => k.classList.toggle("is-hover", on));
    tag.classList.toggle("is-shown", on);
  };
  hit.addEventListener("pointerenter", (e) => { followPointer(e); highlight(true); });
  hit.addEventListener("pointerleave", () => { if (!held) highlight(false); });
  hit.addEventListener("focus", () => { tagX = 0.5; placeTag(); highlight(true); });
  hit.addEventListener("blur", () => highlight(false));
  hit.addEventListener("pointerdown", (e) => {
    held = true;
    cancelAnimationFrame(anim);
    hit.setPointerCapture(e.pointerId);
    start = toPos(e) - offset;
    g.classList.add("is-held");
  });
  hit.addEventListener("pointermove", (e) => {
    if (!held) { followPointer(e); return; }
    // Only one way out; the row resists a little as it is drawn out
    offset = Math.max(0, toPos(e) - start) * 0.9;
    draw();
    if (offset > SNAP_DISTANCE) snap();
  });
  const release = () => {
    if (!held) return;
    held = false;
    g.classList.remove("is-held");
    if (!hit.matches(":hover")) highlight(false);
    slideTo(0, 0.18); // not far enough: it settles back into the weave
  };
  hit.addEventListener("pointerup", release);
  hit.addEventListener("pointercancel", release);
  hit.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") { e.preventDefault(); snap(); }
  });
}

STRINGS.forEach((s) => makeStrand(s));

/* ---------- Fringe ---------- */
// Each warp thread ends in a loose, cut strand of its own length and lean
const FRINGE_DEPTH = 5; // in knots
function makeFringe(container, fromTop) {
  const f = document.createElementNS(SVG, "svg");
  f.setAttribute("viewBox", `0 0 ${COLS} ${FRINGE_DEPTH}`);
  f.setAttribute("preserveAspectRatio", "none");
  container.appendChild(f);
  const base = fromTop ? FRINGE_DEPTH : 0; // edge of the rug
  const dir = fromTop ? -1 : 1;            // which way the threads hang
  for (let c = 0; c < COLS; c++)
    for (const wx of WARP_X) {
      const x = c + wx;
      // mostly long, some short; a few curl over
      const long = rand() < 0.8;
      const len = long ? 2 + rand() * 2.8 : 0.7 + rand() * 1.4;
      const lean = (rand() - 0.5) * (long ? 0.7 : 1.2);
      const bend = (rand() - 0.5) * (long ? 0.25 : 0.7);
      const ex = x + lean, ey = base + dir * len;
      const cx = x + lean * 0.2 + bend, cy = base + dir * len * 0.55;
      const p = document.createElementNS(SVG, "path");
      p.setAttribute("d", `M ${x} ${base + dir * -0.1} Q ${cx} ${cy} ${ex} ${ey}`);
      p.setAttribute("stroke", rand() < 0.55 ? "#e3d8bd" : "#a3937a");
      f.appendChild(p);
    }
}
makeFringe(document.getElementById("fringe-top"), true);
makeFringe(document.getElementById("fringe-bottom"), false);

/* ---------- Whole rug button ---------- */
const wholeBtn = document.getElementById("whole-btn");
wholeBtn.addEventListener("click", () => {
  const whole = document.body.classList.toggle("is-whole");
  wholeBtn.setAttribute("aria-pressed", whole);
  wholeBtn.textContent = whole ? "Zoom in" : "Zoom out";
  window.scrollTo(0, 0);
});
// The page opens zoomed out while the rug weaves, then zooms in.
// Coming back with the back button skips straight to the zoomed-in view.
const AUTO_ZOOM_AFTER = 2000; // milliseconds
const zoomIn = () => {
  document.body.classList.remove("is-whole");
  wholeBtn.setAttribute("aria-pressed", "false");
  wholeBtn.textContent = "Zoom out";
};
const autoZoom = cameBack ? null : setTimeout(zoomIn, AUTO_ZOOM_AFTER);
if (cameBack) zoomIn();
// If the visitor presses the button first, leave the view to them
wholeBtn.addEventListener("click", () => clearTimeout(autoZoom));

/* ---------- COLLECTIONS---------- */
const indexEl = document.getElementById("index");
const indexBtn = document.getElementById("index-btn");
const indexClose = document.getElementById("index-close");
const num = (n) => "Nº " + String(n).padStart(2, "0");



// Pages: one link per string, in order down the rug
const pagesEl = document.getElementById("index-pages");
STRINGS.forEach((s) => {
  const li = document.createElement("li");
  const a = document.createElement("a");
  a.className = "index__item";
  a.href = s.href;
  a.innerHTML = `<span class="index__num" aria-hidden="true">→</span>`;
  const t = document.createElement("span");
  t.textContent = s.title;
  a.appendChild(t);
  li.appendChild(a);
  pagesEl.appendChild(li);
});
// Second list of dropdowns: photographs, writing, made by me
const groupsEl = document.getElementById("index-groups");
GROUPS.forEach((g) => {
  const li = document.createElement("li");
  const details = document.createElement("details");
  details.className = "index__page";

  const summary = document.createElement("summary");
  summary.className = "index__item";
  summary.innerHTML = `<span class="index__num" aria-hidden="true">+</span>`;
  const t = document.createElement("span");
  t.textContent = g.title;
  summary.appendChild(t);
  details.appendChild(summary);

  const drop = document.createElement("div");
  drop.className = "index__drop";
  const list = document.createElement("ul");
  list.className = "index__media";
  (g.items || []).forEach((item) => {
    const m = document.createElement("li");
    if (typeof item === "string") {
      m.textContent = item;
    } else {
      const a = document.createElement("a");
      a.className = "index__link";
      a.href = item.href;
      a.textContent = item.name;
      m.appendChild(a);
    }
    list.appendChild(m);
  });
  if (!g.items || !g.items.length) {
    const m = document.createElement("li");
    m.className = "index__empty";
    m.textContent = "Nothing listed yet";
    list.appendChild(m);
  }
  drop.appendChild(list);
  details.appendChild(drop);

  details.addEventListener("toggle", () => {
    summary.querySelector(".index__num").textContent = details.open ? "–" : "+";
  });

  li.appendChild(details);
  groupsEl.appendChild(li);
});
function openIndex() {
  indexEl.hidden = false;
  indexBtn.setAttribute("aria-expanded", "true");
  indexEl.querySelector(".index__item").focus();
}
function closeIndex(returnFocus = true) {
  indexEl.hidden = true;
  indexBtn.setAttribute("aria-expanded", "false");
  if (returnFocus) indexBtn.focus();
}
indexBtn.addEventListener("click", () => (indexEl.hidden ? openIndex() : closeIndex()));
indexClose.addEventListener("click", () => closeIndex());
indexEl.addEventListener("click", (e) => { if (e.target === indexEl) closeIndex(); });
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && !indexEl.hidden) closeIndex();
  // keep Tab inside the index while it's open
  if (e.key === "Tab" && !indexEl.hidden) {
    const f = [...indexEl.querySelectorAll("button, a, summary")].filter((el) => el.getClientRects().length);
    const first = f[0], last = f[f.length - 1];
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  }
});

/* ---------- Viewer ---------- */
const viewer = document.getElementById("viewer");
const viewerImg = document.getElementById("viewer-img");
const viewerCap = document.getElementById("viewer-cap");
const closeBtn = document.getElementById("viewer-close");
let lastFocus = null;

function openViewer(i, returnTo) {
  lastFocus = returnTo || document.activeElement;
  viewerImg.src = PHOTOS[i].src;
  viewerImg.alt = PHOTOS[i].title;
  viewerCap.textContent = label(i);
  viewer.hidden = false;
  closeBtn.focus();
}
function closeViewer() {
  viewer.hidden = true;
  if (lastFocus) lastFocus.focus();
}
closeBtn.addEventListener("click", closeViewer);
viewer.addEventListener("click", (e) => { if (e.target === viewer) closeViewer(); });
document.addEventListener("keydown", (e) => { if (e.key === "Escape" && !viewer.hidden) closeViewer(); });

window.addEventListener("pageshow", (e) => {
  if (e.persisted) {
    sessionStorage.setItem("skipWeave", "1"); // this reload is a "back", not a refresh
    window.location.reload();
  }
});