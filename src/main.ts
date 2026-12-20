/// <reference types="vite/client" />
import "@fontsource/manjari/malayalam-700.css";
import "@fontsource/noto-sans-malayalam/malayalam-400.css";
import "@fontsource/cormorant-garamond/latin-600.css";
import "./style.css";
import { engraving } from "./engraving";
import c from "./service.json";
import data from "./songs.json";
import { welcome } from "./welcome";

type Texts<T> = Partial<Record<"ml" | "en" | "manglish", T>>;
type Song = {
  id: string;
  order: number;
  title: Texts<string>;
  language: string;
  placeholder?: boolean;
  sections: { type: string; number?: number; lyrics: Texts<string[]> }[];
};
const songs: Song[] = data.sort((a, b) => a.order - b.order);
const root = document.querySelector<HTMLElement>("#app")!;
const get = (key: string) => {
  try {
    return localStorage.getItem("carol." + key);
  } catch {
    return null;
  }
};
function save(key: string, value: string) {
  try {
    localStorage.setItem("carol." + key, value);
  } catch {}
}
let manglish = get("language") === "manglish",
  light = get("theme") === "light",
  size = Number(get("size")) || 24;
let query = "",
  listY = 0,
  current = -1,
  focusMode = false;
const lang = (s: Song) =>
  s.language === "en" ? "en" : manglish ? "manglish" : "ml";
const number = (s: Song) => String(s.order).padStart(2, "0");
const escapeText = (v = "") =>
  v.replaceAll("&", "&amp;").replaceAll("<", "&lt;");
const title = (s: Song) => escapeText(s.title[lang(s)]);
const link = (s: Song) => "#/song/" + s.id;
const paths = {
  sun: "M12 1v3m0 16v3M1 12h3m16 0h3M4 4l2 2m12 12 2 2M4 20l2-2M18 6l2-2M17 12a5 5 0 1 1-10 0 5 5 0 1 1 10 0",
  moon: "M20 15A9 9 0 0 1 9 3a9 9 0 1 0 11 12Z",
  full: "M3 9V3h6m6 0h6v6m0 6v6h-6m-6 0H3v-6",
  close: "M5 5l14 14M5 19 19 5",
  back: "M20 12H4m7-7-7 7 7 7",
  search: "M17 10a7 7 0 1 1-14 0 7 7 0 1 1 14 0Zm-2 5 6 6",
};
const icon = (key: keyof typeof paths) =>
  `<svg width="22" height="22" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="${paths[key]}"/></svg>`;
const button = (id: string, label: string, body: string, attrs = "") =>
  `<button id="${id}" aria-label="${label}" ${attrs}>${body}</button>`;
function language() {
  return (
    '<div class="switch">' +
    button("ml", "മലയാളം", "മലയാളം", 'aria-pressed="' + !manglish + '"') +
    button(
      "manglish",
      "Manglish",
      "Manglish",
      'aria-pressed="' + manglish + '"',
    ) +
    "</div>"
  );
}
function rows() {
  const q = query.trim().toLowerCase().normalize();
  return (
    songs
      .filter((s) =>
        [number(s), ...Object.values(s.title)].some((v) =>
          v?.normalize().toLowerCase().includes(q),
        ),
      )
      .map(
        (s) =>
          `<a class="row" href="${link(s)}"><small>${number(s)}</small><span lang="${lang(s) === "ml" ? "ml" : "en"}">${title(s)}</span><b>›</b></a>`,
      )
      .join("") || '<p role="status">ഗാനം കണ്ടെത്തിയില്ല</p>'
  );
}
function book(s?: Song) {
  const theme = button(
    "theme",
    light ? "Dark mode" : "Light mode",
    icon(light ? "moon" : "sun"),
  );
  const back = `<a href="${s ? "#/songs" : "#/"}" aria-label="${s ? "ഗാനങ്ങൾ" : "ആമുഖം"}">${icon("back")}${s ? " ഗാനങ്ങൾ" : ""}</a>`;
  if (!s)
    return `<header><div class="bar">${back}<div class="caption" lang="en">${c.subtitle} · ${c.year}</div>${theme}</div>
 ${engraving}<div class="name">${c.church}</div><h1>കരോൾ ഗാനങ്ങൾ</h1></header>
 ${language()}<label>${icon("search")}<input type="search" aria-label="ഗാനം തിരയുക" placeholder="ഗാനം തിരയുക"></label><nav>${rows()}</nav>`;
  const k = lang(s);
  const sections = s.sections
    .map(
      (
        v,
      ) => `<section><small>${v.type === "chorus" ? (k === "ml" ? "പല്ലവി" : k === "en" ? "Chorus" : "Pallavi") : (v.number ?? "")}</small>
 <div>${v.lyrics[k]?.map((line) => escapeText(line)).join("<br>") ?? "[Pending]"}</div></section>`,
    )
    .join("");
  const prev = songs[current - 1],
    next = songs[current + 1];
  return `<aside><div class="bar">${back}<div>${theme}${button("focus", "Reading mode", icon(focusMode ? "close" : "full"), 'aria-pressed="' + focusMode + '"')}</div></div>
 <div class="bar controls">${language()}<div>${button("minus", "Decrease font size", "A−", size <= 18 ? "disabled" : "")}${button("plus", "Increase font size", "A+", size >= 40 ? "disabled" : "")}</div></div></aside>
 <article lang="${k === "ml" ? "ml" : "en"}"><small>${number(s)}</small><h1>${title(s)}</h1>${s.placeholder ? '<p lang="en">Placeholder · Lyrics pending</p>' : ""}${sections}</article>
 <footer>${prev ? `<a href="${link(prev)}">‹ മുൻപത്തെ ഗാനം</a>` : ""}${next ? `<a class="next" href="${link(next)}">അടുത്ത ഗാനം ›</a>` : ""}</footer>`;
}
let lock: WakeLockSentinel | undefined;
async function wake() {
  try {
    if (current < 0) {
      await lock?.release();
      return;
    }
    if (document.hidden || !navigator.wakeLock || (lock && !lock.released))
      return;
    lock = await navigator.wakeLock.request("screen");
    if (current < 0) await lock.release();
  } catch {}
}
document.addEventListener("visibilitychange", wake);
function render() {
  const page = location.hash;
  current = songs.findIndex((s) => link(s) === page);
  const home = page === "" || page === "#/";
  root.className = home
    ? ""
    : "book" + (light ? " light" : "") + (focusMode ? " reading" : "");
  root.style.setProperty("--size", size / 16 + "rem");
  root.innerHTML = home ? welcome() : book(songs[current]);
  const input = root.querySelector("input");
  if (input) {
    input.value = query;
    input.oninput = () => {
      query = input.value;
      root.querySelector("nav")!.innerHTML = rows();
    };
  }
}
root.onclick = (e) => {
  const el = (e.target as Element).closest("a,button");
  if (!el) return;
  if (el.matches(".row")) listY = scrollY;
  if (el.tagName === "A") return;
  const id = el.id;
  if (id === "theme") {
    light = !light;
    save("theme", light ? "light" : "dark");
  }
  if (id === "ml" || id === "manglish") {
    manglish = id === "manglish";
    save("language", id);
  }
  if (id === "plus" || id === "minus") {
    size = Math.max(18, Math.min(40, size + (id === "plus" ? 2 : -2)));
    save("size", String(size));
  }
  if (id === "focus") {
    focusMode = !focusMode;
    if (document.fullscreenElement) document.exitFullscreen().catch(() => {});
    else if (focusMode) root.requestFullscreen?.().catch(() => {});
  }
  const y = document.fullscreenElement ? root.scrollTop : scrollY;
  render();
  if (document.fullscreenElement) root.scrollTop = y;
  else scrollTo(0, y);
  document.getElementById(id)?.focus({ preventScroll: true });
};
document.onfullscreenchange = () => {
  if (!document.fullscreenElement && focusMode) {
    focusMode = false;
    render();
  }
};
history.scrollRestoration = "manual";
window.onhashchange = () => {
  focusMode = false;
  if (document.fullscreenElement) document.exitFullscreen().catch(() => {});
  render();
  root.tabIndex = -1;
  root.focus({ preventScroll: true });
  scrollTo(0, location.hash === "#/songs" ? listY : 0);
  wake();
};
render();
wake();
if (import.meta.env.PROD && "serviceWorker" in navigator)
  navigator.serviceWorker.register("./sw.js").catch(() => {});
