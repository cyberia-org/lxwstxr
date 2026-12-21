const FALLBACK_TRACKS = [
  { id: 1, video_id: "TvgqdbxJoP0", title: "LXWSTXR - VLADA FUNK 2.0 (Ultra Slowed) [Official Music]", category: "Ultra Slowed", published: "2026-07-07", duration_secs: 142, bpm: 128, summary: "126k+ views — Ultra Slowed dark Brazilian funk built for midnight drives." },
  { id: 2, video_id: "YerP2uUUYJg", title: "LXWSTXR - MONTAGEM CAVEIRA (Ultra Slowed) [Official Music]", category: "Ultra Slowed", published: "2026-07-08", duration_secs: 136, bpm: 122, summary: "26k+ views — Heavy distorted 808s and eerie ultra-slowed phonk atmosphere." },
  { id: 3, video_id: "d8Rb7EK59Z0", title: "LXWSTXR - VLADA FUNK (Ultra Slowed) [Official Music]", category: "Ultra Slowed", published: "2026-07-09", duration_secs: 138, bpm: 126, summary: "15k+ views — Signature VLADA FUNK bassline slowed to late-night tempo." },
  { id: 4, video_id: "GKEAVHi3SE8", title: "LXWSTXR - MONTAGEM MUEVE LA (Original / Slowed / Sped Up)", category: "Brazilian Funk", published: "2025-07-05", duration_secs: 285, bpm: 132, summary: "233k+ views — Viral Brazilian funk release with Original, Slowed & Sped Up cuts." },
  { id: 5, video_id: "LoNe8UWp3SM", title: "LXWSTXR - PASSO BEM LENTO (Original / Slowed / Sped Up)", category: "Brazilian Funk", published: "2025-07-06", duration_secs: 274, bpm: 130, summary: "24k+ views — Full 3-speed phonk/funk pack for edits and gym sessions." },
  { id: 6, video_id: "XyzHBiC354w", title: "LXWSTXR - GODFUNK (Original / Slowed / Sped Up)", category: "Brazilian Funk", published: "2025-07-04", duration_secs: 268, bpm: 136, summary: "23k+ views — Aggressive high-energy Brazilian funk and drift phonk anthem." },
  { id: 7, video_id: "cVqsb92g70c", title: "LXWSTXR, Ashris & KAXCOTA - MONTAGEM QUENTE (Official Music)", category: "Brazilian Funk", published: "2026-06-12", duration_secs: 124, bpm: 134, summary: "Collaborative Afterdark Music Group banger with Ashris & KAXCOTA." },
  { id: 8, video_id: "eS3FDxAOSdk", title: "How I Made 'VLADA FUNK' (Phonk Tutorial) | LXWSTXR", category: "Tutorials", published: "2025-07-11", duration_secs: 540, bpm: 130, summary: "12k+ views — Studio breakdown of the sound design and 808s behind VLADA FUNK." },
];

const SPEED_PRESETS = [
  { id: "ultra_slowed", label: "Ultra Slowed", rate: 0.78 },
  { id: "slowed", label: "Slowed", rate: 0.85 },
  { id: "original", label: "Original", rate: 1.00 },
  { id: "sped_up", label: "Sped Up", rate: 1.18 },
  { id: "nightcore", label: "Nightcore", rate: 1.25 },
];

let wasm = null;
const badge = document.getElementById("wasm-badge");

try {
  wasm = await import("./pkg/lxwstxr_wasm.js");
  await wasm.default();
  if (badge) {
    badge.textContent = "Rust + WASM Active";
    badge.classList.add("active");
  }
} catch (err) {
  console.info("WASM unavailable locally, using JS fallback:", err.message);
  wasm = null;
  if (badge) badge.textContent = "JS Fallback Mode";
}

const getTracks = (category, query) => {
  if (wasm) return JSON.parse(wasm.tracks_json(category, query));
  const q = query.trim().toLowerCase();
  return FALLBACK_TRACKS.filter((t) => {
    const catOk = category === "All" || t.category === category;
    if (!catOk) return false;
    if (!q) return true;
    return (
      t.title.toLowerCase().includes(q) ||
      t.category.toLowerCase().includes(q) ||
      t.summary.toLowerCase().includes(q)
    );
  });
};

const getSetlistSummary = (ids) => {
  if (wasm) return JSON.parse(wasm.setlist_summary_json(ids.join(",")));
  const uniq = [...new Set(ids)].filter((id) => FALLBACK_TRACKS.some((t) => t.id === id));
  const items = uniq.map((id) => FALLBACK_TRACKS.find((t) => t.id === id));
  const total_secs = items.reduce((sum, t) => sum + t.duration_secs, 0);
  const avg_bpm = items.length ? Math.floor(items.reduce((s, t) => s + t.bpm, 0) / items.length) : 0;
  return { count: uniq.length, total_secs, avg_bpm };
};

const getSpeedPreset = (baseBpm, mode) => {
  if (wasm) return JSON.parse(wasm.speed_preset_json(baseBpm, mode));
  const rate = SPEED_PRESETS.find((p) => p.id === mode)?.rate ?? 1.0;
  const effective_bpm = Number((baseBpm * rate).toFixed(1));
  const semitones = Number((12 * Math.log2(rate)).toFixed(1));
  return { mode, rate, effective_bpm, semitones };
};

const STORAGE_KEY = "lxwstxr_setlist_v1";
const CATEGORIES = ["All", "Ultra Slowed", "Brazilian Funk", "Tutorials"];

let currentCategory = "All";
let currentQuery = "";
let currentMode = "ultra_slowed";
let setlist = [];

try {
  const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
  if (Array.isArray(saved)) setlist = saved.filter((n) => Number.isInteger(n));
} catch {
  setlist = [];
}

const tabsEl = document.getElementById("tabs");
const gridEl = document.getElementById("track-grid");
const searchEl = document.getElementById("search");
const countEl = document.getElementById("setlist-count");
const timeEl = document.getElementById("setlist-time");
const bpmEl = document.getElementById("setlist-bpm");
const clearBtn = document.getElementById("clear-setlist");
const baseBpmEl = document.getElementById("base-bpm");
const modesEl = document.getElementById("speed-modes");
const outBpmEl = document.getElementById("out-bpm");
const outRateEl = document.getElementById("out-rate");
const outSemiEl = document.getElementById("out-semi");

function formatTime(secs) {
  const m = Math.floor(secs / 60);
  const s = secs % 60;
  return `${m}:${String(s).padStart(2, "0")}`;
}

function saveSetlist() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(setlist));
  } catch {
    // ignore storage errors
  }
}

function updateSetlistBar() {
  const { count, total_secs, avg_bpm } = getSetlistSummary(setlist);
  if (countEl) countEl.textContent = String(count);
  if (timeEl) timeEl.textContent = formatTime(total_secs);
  if (bpmEl) bpmEl.textContent = String(avg_bpm);
}

function renderSpeedModes() {
  if (!modesEl) return;
  modesEl.replaceChildren(
    ...SPEED_PRESETS.map((p) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.textContent = p.label;
      btn.setAttribute("aria-pressed", String(p.id === currentMode));
      btn.onclick = () => {
        currentMode = p.id;
        renderSpeedModes();
        updateBpmLab();
      };
      return btn;
    })
  );
}

function updateBpmLab() {
  const raw = Number(baseBpmEl?.value || 128);
  const clamped = Math.max(60, Math.min(220, Number.isFinite(raw) ? Math.round(raw) : 128));
  const res = getSpeedPreset(clamped, currentMode);
  if (outBpmEl) outBpmEl.textContent = String(res.effective_bpm);
  if (outRateEl) outRateEl.textContent = `${res.rate.toFixed(2)}x`;
  if (outSemiEl) outSemiEl.textContent = `${res.semitones > 0 ? "+" : ""}${res.semitones} st`;
}

function renderTabs() {
  if (!tabsEl) return;
  tabsEl.replaceChildren(
    ...CATEGORIES.map((cat) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.textContent = cat;
      btn.setAttribute("role", "tab");
      btn.setAttribute("aria-selected", String(cat === currentCategory));
      btn.onclick = () => {
        currentCategory = cat;
        renderTabs();
        renderTracks();
      };
      return btn;
    })
  );
}

function renderTracks() {
  if (!gridEl) return;
  const tracks = getTracks(currentCategory, currentQuery);
  if (tracks.length === 0) {
    const empty = document.createElement("p");
    empty.className = "section-sub";
    empty.textContent = "No matching tracks found. Try clearing your search!";
    gridEl.replaceChildren(empty);
    return;
  }

  gridEl.replaceChildren(
    ...tracks.map((t) => {
      const card = document.createElement("article");
      card.className = "track-card";

      const thumbWrap = document.createElement("a");
      thumbWrap.className = "thumb-wrap";
      thumbWrap.href = `https://www.youtube.com/watch?v=${t.video_id}`;
      thumbWrap.target = "_blank";
      thumbWrap.rel = "noopener noreferrer";

      const img = document.createElement("img");
      img.src = `https://i.ytimg.com/vi/${t.video_id}/hqdefault.jpg`;
      img.alt = t.title;
      img.loading = "lazy";

      const dur = document.createElement("span");
      dur.className = "duration-tag";
      dur.textContent = `${formatTime(t.duration_secs)} · ${t.bpm} BPM`;
      thumbWrap.append(img, dur);

      const body = document.createElement("div");
      body.className = "track-body";

      const cat = document.createElement("span");
      cat.className = "track-cat";
      cat.textContent = `${t.category} · ${t.published}`;

      const title = document.createElement("h3");
      title.className = "track-title";
      title.textContent = t.title;

      const summary = document.createElement("p");
      summary.className = "track-summary";
      summary.textContent = t.summary;

      const actions = document.createElement("div");
      actions.className = "track-actions";

      const link = document.createElement("a");
      link.className = "watch-link";
      link.href = `https://www.youtube.com/watch?v=${t.video_id}`;
      link.target = "_blank";
      link.rel = "noopener noreferrer";
      link.textContent = "Play on YouTube →";

      const pickBtn = document.createElement("button");
      pickBtn.type = "button";
      const inList = setlist.includes(t.id);
      pickBtn.className = `pick-btn${inList ? " picked" : ""}`;
      pickBtn.textContent = inList ? "In Setlist ✓" : "+ Setlist";
      pickBtn.onclick = () => {
        if (setlist.includes(t.id)) {
          setlist = setlist.filter((id) => id !== t.id);
        } else {
          setlist = [...setlist, t.id];
        }
        saveSetlist();
        updateSetlistBar();
        renderTracks();
      };

      actions.append(link, pickBtn);
      body.append(cat, title, summary, actions);
      card.append(thumbWrap, body);
      return card;
    })
  );
}

if (searchEl) {
  searchEl.addEventListener("input", (e) => {
    currentQuery = e.target.value;
    renderTracks();
  });
}

if (clearBtn) {
  clearBtn.onclick = () => {
    setlist = [];
    saveSetlist();
    updateSetlistBar();
    renderTracks();
  };
}

if (baseBpmEl) {
  baseBpmEl.addEventListener("input", updateBpmLab);
}

renderTabs();
renderTracks();
updateSetlistBar();
renderSpeedModes();
updateBpmLab();
