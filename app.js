const badge = document.getElementById("wasm-badge");

let wasm;
try {
  wasm = await import("./pkg/lxwstxr_wasm.js");
  await wasm.default();
  if (badge) {
    badge.textContent = "Rust + WASM Active";
    badge.classList.add("active");
  }
} catch (err) {
  console.error("Rust + WASM bundle failed to load:", err);
  if (badge) badge.textContent = "WASM Required";
  throw err;
}

const syncScreenTier = () => {
  document.documentElement.dataset.screen = wasm.viewport_tier(window.innerWidth);
};
syncScreenTier();
window.addEventListener("resize", syncScreenTier);

const CATEGORIES = JSON.parse(wasm.categories_json());
const SPEED_PRESETS = JSON.parse(wasm.speed_presets_json());
const STORAGE_KEY = "lxwstxr_setlist_v1";

let currentCategory = CATEGORIES[0] || "All";
let currentQuery = "";
let currentMode = SPEED_PRESETS[0]?.id || "ultra_slowed";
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
  const { count, total_secs, avg_bpm } = JSON.parse(wasm.setlist_summary_json(setlist.join(",")));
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
  const res = JSON.parse(wasm.speed_preset_json(clamped, currentMode));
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
  const tracks = JSON.parse(wasm.tracks_json(currentCategory, currentQuery));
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
        setlist = setlist.includes(t.id)
          ? setlist.filter((id) => id !== t.id)
          : [...setlist, t.id];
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
