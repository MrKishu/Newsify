/* ---------- Public website settings ---------- */
const CONFIG = {
  COUNTRY: "in",
  LANG: "en",
  CACHE_MINUTES: 15,
  ALL_LIMIT: 31 // 1 lead story + 30 cards
};

const CATS = ["All", "World", "Technology", "Business", "Sports", "Entertainment", "Science", "Health"];
const API_CATS = ["general", "world", "technology", "business", "sports", "entertainment", "science", "health"];
const DEMO_MODE = false;

/* ---------- Sample stories (used only until a key is added) ---------- */
const SOURCES = ["The Daily Ledger", "Metro Wire", "Open Press", "Harbor Times", "Signal News", "Civic Post"];
const DEMO = {
  World: [
    ["Leaders agree on shared plan to ease cross-border trade delays", "Ministers from twelve countries signed a framework meant to cut waiting times at major land crossings."],
    ["Coastal cities begin joint flood warning network", "Eight port cities will share tide and rainfall data so residents get warnings earlier."],
    ["Aid convoy reaches isolated mountain towns after road repairs", "Crews cleared landslides over the weekend, letting food and medicine get through."],
    ["Regional summit ends with new rules for river water sharing", "Three neighbours agreed on seasonal limits after months of talks."],
    ["Airlines add routes as long-haul travel demand climbs", "Carriers are bringing back flights that were cut in earlier years."]
  ],
  Technology: [
    ["Budget phones bring on-device AI to everyday users", "Cheaper handsets can now translate and edit photos without an internet connection."],
    ["Open source group ships faster tool for building web apps", "The new release cuts build times and removes a long list of setup steps."],
    ["Chipmakers promise cooler laptops with next processor line", "Early test units ran longer on battery while staying quiet under heavy work."],
    ["Cities test self-driving shuttles on fixed campus routes", "The slow, short trips are meant to build trust before wider use."],
    ["Security teams urge users to switch on two-step sign-in", "Experts say it blocks most account takeovers, even when passwords leak."]
  ],
  Business: [
    ["Retail sales rise as festive shopping starts early", "Stores report busier weeks than last year, led by clothing and home goods."],
    ["Small manufacturers see orders pick up after slow months", "Owners say demand is back, but rising material costs are squeezing profit."],
    ["Banks cut loan approval time with simpler online forms", "Customers can now finish most small loan requests in a single sitting."],
    ["Startup funding shifts toward climate and farming tech", "Investors are backing companies that help farms use less water and fuel."],
    ["Fuel prices hold steady as supply worries ease", "Analysts expect little change at the pumps over the next few weeks."]
  ],
  Sports: [
    ["Home side seals series with late batting fightback", "A calm partnership in the final overs turned a shaky chase into a win."],
    ["Young striker scores twice as league leaders come from behind", "Two goals in ten minutes flipped the match after a quiet first half."],
    ["National squad names 18 players for upcoming tournament", "The list has four first-time picks and a few familiar faces back from injury."],
    ["Marathon organisers add new route to cut city traffic", "The changed course avoids two busy junctions and finishes near the old stadium."],
    ["Qualifier stuns top seed in three tight sets", "The unseeded player saved four break points in the decider."]
  ],
  Entertainment: [
    ["Small-budget drama tops weekend box office charts", "Strong word of mouth pushed the quiet family film past bigger releases."],
    ["Music festival announces three-day lineup for spring", "Organisers say tickets will go on sale next week in two phases."],
    ["Streaming mystery series renewed for a third season", "Writers have hinted that the new run will move to a different city."],
    ["Theatre troupe revives classic play with a young cast", "The staging keeps the original script but sets it in the present day."],
    ["Street food documentary wins audience award", "The film follows five vendors over a single monsoon season."]
  ],
  Science: [
    ["Telescope team spots faint galaxy cluster in deep survey", "The group is far away and very dim, which makes it useful for studying early space."],
    ["Researchers grow salt-tolerant rice in coastal test fields", "Early harvests were close to normal size, even with salty soil."],
    ["Study links city green spaces to better sleep", "People living near parks reported fewer night wakings in a large survey."],
    ["Lab builds battery material that charges in minutes", "The material is still small scale, but tests show it holds up over many cycles."],
    ["Deep-sea mission records fish species not seen before", "Cameras captured several unknown animals more than three kilometres down."]
  ],
  Health: [
    ["Doctors urge yearly eye checks for people who work on screens", "Long hours of close focus can cause strain and dryness, they say."],
    ["Walking 30 minutes a day tied to lower stress, review finds", "The effect showed up in adults of all ages, even with a slow pace."],
    ["Hospitals roll out quicker blood tests for heart patients", "Results that took hours can now come back in under half an hour."],
    ["Winter flu season arrives early, clinics advise vaccination", "Doctors say it is not too late to get the shot."],
    ["Schools add mental health hours to weekly timetable", "Short sessions will cover stress, sleep and how to ask for help."]
  ]
};

function demoArticles(cat) {
  const make = (c, list) => list.map(([title, description], i) => ({
    title, description, content: "",
    url: "https://example.com/" + encodeURIComponent(title.toLowerCase().replace(/\W+/g, "-")),
    image: "https://picsum.photos/seed/" + encodeURIComponent(c + i) + "/900/506",
    publishedAt: new Date(Date.now() - (i * 7 + CATS.indexOf(c)) * 23 * 60000).toISOString(),
    source: { name: SOURCES[(i + CATS.indexOf(c)) % SOURCES.length] },
    cat: c
  }));
  if (cat !== "All") return make(cat, DEMO[cat]);
  return interleave(Object.keys(DEMO).map(c => make(c, DEMO[c])));
}

/* ---------- Helpers ---------- */
const $ = (id) => document.getElementById(id);
const esc = (s) => String(s ?? "").replace(/[&<>"']/g, ch => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[ch]));
const safeUrl = (u) => /^https?:\/\//i.test(u || "") ? u : "";

function timeAgo(iso) {
  const m = Math.round((Date.now() - new Date(iso)) / 60000);
  if (isNaN(m)) return "";
  if (m < 1) return "Just now";
  if (m < 60) return m + "m ago";
  if (m < 1440) return Math.floor(m / 60) + "h ago";
  return new Date(iso).toLocaleDateString("en-IN", { day: "numeric", month: "short" });
}
const fullDate = (iso) => isNaN(new Date(iso)) ? "" : new Date(iso).toLocaleString("en-IN", { dateStyle: "medium", timeStyle: "short" });

function interleave(lists) {
  const out = [], seen = new Set();
  const max = Math.max(0, ...lists.map(l => l.length));
  for (let i = 0; i < max; i++) {
    for (const l of lists) {
      const a = l[i];
      if (a && !seen.has(a.url)) { seen.add(a.url); out.push(a); }
    }
  }
  return out;
}

function normalize(list, cat) {
  return (list || []).filter(a => a && a.title && safeUrl(a.url)).map(a => ({
    title: a.title, description: a.description || "", content: a.content || "",
    url: a.url, image: safeUrl(a.image), publishedAt: a.publishedAt,
    source: { name: (a.source && a.source.name) || "Unknown source" }, cat
  }));
}

/* ---------- Data layer ---------- */
const labelOf = (apiCat) => apiCat === "general" ? "Top" : apiCat[0].toUpperCase() + apiCat.slice(1);

async function getJson(url) {
  const res = await fetch(url);
  if (!res.ok) throw new Error("HTTP " + res.status);
  const data = await res.json();
  if (data.errors) throw new Error("API error");
  return data;
}

async function fetchCategory(apiCat, force) {
  const key = "newsify:" + apiCat;
  if (!force) {
    try {
      const c = JSON.parse(localStorage.getItem(key));
      if (c && Date.now() - c.t < CONFIG.CACHE_MINUTES * 60000) return c.list;
    } catch (e) { /* ignore bad cache */ }
  }
  const url = `/api/news?category=${encodeURIComponent(apiCat)}`;
  const data = await getJson(url);
  const list = normalize(data.articles, labelOf(apiCat));
  try { localStorage.setItem(key, JSON.stringify({ t: Date.now(), list })); } catch (e) { /* storage full */ }
  return list;
}

async function loadNews(cat, query, force) {
  if (DEMO_MODE) {
    await new Promise(r => setTimeout(r, 450));
    let list = demoArticles(cat);
    if (query) {
      const q = query.toLowerCase();
      list = demoArticles("All").filter(a => (a.title + " " + a.description).toLowerCase().includes(q));
    }
    return query || cat !== "All" ? list : list.slice(0, CONFIG.ALL_LIMIT);
  }
  if (query) {
    const url = `/api/news?q=${encodeURIComponent(query)}`;
    return normalize((await getJson(url)).articles, "Search");
  }
  if (cat !== "All") return fetchCategory(cat.toLowerCase(), force);
  const results = await Promise.allSettled(API_CATS.map(c => fetchCategory(c, force)));
  const ok = results.filter(r => r.status === "fulfilled").map(r => r.value);
  if (!ok.length) throw new Error("All requests failed");
  return interleave(ok).slice(0, CONFIG.ALL_LIMIT);
}

/* ---------- UI ---------- */
const state = { cat: "All", query: "", cols: 3, items: [] };
let reqId = 0;

function buildChips() {
  $("chips").innerHTML = CATS.map(c => `<button class="chip" data-cat="${c}" aria-current="${c === state.cat && !state.query}">${c}</button>`).join("");
}

function cardHtml(a, i, lead) {
  const img = a.image ? `<img src="${esc(a.image)}" alt="" loading="lazy">` : "";
  return `<button class="card${lead ? " lead" : ""}" data-i="${i}">
    <div class="thumb${a.image ? "" : " noimg"}">${img}<p class="tag">${esc(a.cat)}</p></div>
    <div class="body">
      <h3>${esc(a.title)}</h3>
      ${a.description ? `<p class="desc">${esc(a.description)}</p>` : ""}
      <div class="foot-row"><b>${esc(a.source.name)}</b><span>${esc(timeAgo(a.publishedAt))}</span></div>
    </div></button>`;
}

function skeletons() {
  const one = `<div class="card sk"><div class="thumb"></div><div class="body"><i style="width:90%"></i><i style="width:70%"></i><i style="width:40%"></i></div></div>`;
  $("feed").innerHTML = one.repeat(9);
}

function showState(title, text, withRetry) {
  $("feed").innerHTML = `<div class="state"><h2>${title}</h2><p>${text}</p>${withRetry ? `<button class="btn" id="retry">Try Again</button>` : ""}</div>`;
  if (withRetry) $("retry").onclick = () => refresh(true);
}

function render() {
  const feed = $("feed");
  if (!state.items.length) return showState("No news found.", "Try another word or pick a different category.");
  const useLead = !state.query && state.items.length >= 7;
  feed.innerHTML = state.items.map((a, i) => cardHtml(a, i, useLead && i === 0)).join("");
  feed.querySelectorAll("img").forEach(im => im.addEventListener("error", () => {
    im.parentElement.classList.add("noimg");
  }));
}

async function refresh(force) {
  const id = ++reqId;
  $("title").textContent = state.query ? `Results for “${state.query}”` : state.cat;
  $("meta").textContent = "Loading…";
  buildChips();
  skeletons();
  try {
    const items = await loadNews(state.cat, state.query, force);
    if (id !== reqId) return;
    state.items = items;
    $("meta").textContent = `${items.length} ${items.length === 1 ? "story" : "stories"} · Updated ${new Date().toLocaleTimeString("en-IN", { hour: "numeric", minute: "2-digit" })}`;
    render();
  } catch (e) {
    if (id !== reqId) return;
    state.items = [];
    $("meta").textContent = "";
    showState("Unable to load news.", navigator.onLine ? "Check your API key and daily limit, then try again." : "You look offline. Check your connection.", true);
  }
}

/* ---------- Article modal ---------- */
function openArticle(a) {
  const img = $("mImg");
  img.classList.toggle("noimg", !a.image);
  img.src = a.image || "";
  img.onerror = () => img.classList.add("noimg");
  $("mTag").textContent = a.cat;
  $("mTitle").textContent = a.title;
  $("mMeta").textContent = `${a.source.name} · ${fullDate(a.publishedAt)}`;
  $("mDesc").textContent = a.content && a.content.length > a.description.length ? a.content : (a.description || "No preview is available for this story.");
  $("mLink").href = safeUrl(a.url) || "#";
  $("modal").showModal();
}

/* ---------- Events ---------- */
$("chips").addEventListener("click", (e) => {
  const b = e.target.closest(".chip");
  if (!b) return;
  state.cat = b.dataset.cat; state.query = ""; $("searchInput").value = "";
  refresh(false);
});
$("logo").addEventListener("click", (e) => {
  e.preventDefault();
  state.cat = "All"; state.query = ""; $("searchInput").value = "";
  window.scrollTo({ top: 0 }); refresh(false);
});
$("searchForm").addEventListener("submit", (e) => {
  e.preventDefault();
  state.query = $("searchInput").value.trim();
  refresh(false);
});
$("refreshBtn").addEventListener("click", () => refresh(true));
$("feed").addEventListener("click", (e) => {
  const c = e.target.closest(".card[data-i]");
  if (c) openArticle(state.items[+c.dataset.i]);
});
document.querySelectorAll(".seg button").forEach(b => b.addEventListener("click", () => {
  state.cols = +b.dataset.cols;
  $("feed").dataset.cols = state.cols;
  document.querySelectorAll(".seg button").forEach(x => x.setAttribute("aria-pressed", x === b));
  try { localStorage.setItem("newsify:cols", state.cols); } catch (e) { /* ignore */ }
}));
$("mClose").addEventListener("click", () => $("modal").close());
$("modal").addEventListener("click", (e) => { if (e.target === $("modal")) $("modal").close(); });

/* Theme: follows the system, button overrides it */
function setTheme(t) { document.documentElement.dataset.theme = t; try { localStorage.setItem("newsify:theme", t); } catch (e) { /* ignore */ } }
(function initTheme() {
  let t = null;
  try { t = localStorage.getItem("newsify:theme"); } catch (e) { /* ignore */ }
  document.documentElement.dataset.theme = t || (matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
})();
$("themeBtn").addEventListener("click", () => setTheme(document.documentElement.dataset.theme === "dark" ? "light" : "dark"));

/* Start */
try {
  const c = localStorage.getItem("newsify:cols");
  if (c === "2" || c === "3") {
    state.cols = +c; $("feed").dataset.cols = c;
    document.querySelectorAll(".seg button").forEach(x => x.setAttribute("aria-pressed", x.dataset.cols === c));
  }
} catch (e) { /* ignore */ }
$("demoNote").hidden = !DEMO_MODE;
refresh(false);

/* Basic Browser Inspection Restrictions */

(function () {
    "use strict";

    // Disable right-click context menu
    document.addEventListener("contextmenu", function (event) {
        event.preventDefault();
    });

    // Block common inspection shortcuts
    document.addEventListener("keydown", function (event) {
        const key = event.key.toUpperCase();

        // F12
        if (key === "F12") {
            event.preventDefault();
            event.stopPropagation();
            return false;
        }

        // Ctrl + Shift + I
        if (event.ctrlKey && event.shiftKey && key === "I") {
            event.preventDefault();
            event.stopPropagation();
            return false;
        }

        // Ctrl + Shift + J
        if (event.ctrlKey && event.shiftKey && key === "J") {
            event.preventDefault();
            event.stopPropagation();
            return false;
        }

        // Ctrl + Shift + C
        if (event.ctrlKey && event.shiftKey && key === "C") {
            event.preventDefault();
            event.stopPropagation();
            return false;
        }

        // Ctrl + U
        if (event.ctrlKey && key === "U") {
            event.preventDefault();
            event.stopPropagation();
            return false;
        }
    }, true);

})();
