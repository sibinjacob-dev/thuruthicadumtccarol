import { windowFrame } from "./engraving";
import c from "./service.json";
export const sparkle =
  '<svg aria-hidden="true" width="20" height="24" viewBox="-10 -12 20 24"><path fill="currentColor" d="M0 -12 Q1 -1 10 0 Q1 1 0 12 Q-1 1 -10 0 Q-1 -1 0 -12"/></svg>';
const star = `<svg class="star" viewBox="-60 -80 120 180" fill="#fff3ce">
<circle r="23" stroke="#fcd895" fill="none" stroke-width=".45" stroke-dasharray="1 3"/>
<path d="M-31 -31L0 -3 31 -31 3 0 31 31 0 3 -31 31 -3 0Z" fill="#eac387"/>
<path d="M0 -77L4 -5 58 0 4 5 0 98 -4 5 -58 0 -4 -5Z"/>
<circle r="6" fill="white"/></svg>`;
function lights() {
  let html = "";
  for (const [x, y, u, v, count] of [
    [50, 78, 62, 75, 14],
    [62, 75, 84, 79, 24],
    [33, 79, 45, 76, 14],
  ]) {
    for (let j = 0; j < count; j++)
      html += `<i style="left:${x + ((u - x) * j) / count}%;top:${y + ((v - y) * j) / count}%"></i>`;
  }
  return html;
}
export function welcome() {
  let seen = false;
  try {
    seen = !!sessionStorage.intro;
    sessionStorage.intro = "1";
  } catch {}
  const stars = Array.from({ length: 63 }, (_, i) => {
    const x = (i * 61.73) % 100,
      y = (i * i * 7.43) % 46;
    return x > 53 && x < 71 && y > 9
      ? ""
      : `<i style="left:${x}%;top:${y}%;opacity:${0.3 + (i % 7) / 11}"></i>`;
  }).join("");
  return `<section class="cover ${seen || navigator.hardwareConcurrency <= 2 ? "still" : ""}">
 <div class="scene" aria-hidden="true"><div class="window">${windowFrame}<div class="photo"><div class="grade"></div><div class="lights">${lights()}</div></div>
 </div><div class="sky">${stars}</div><div class="beacon">${star}</div></div>
 <div class="invite"><div class="intro"><div class="parish">${c.church}</div>
 <h1>${c.title.replace(" ", "<br><em>")}</em></h1>
 <div class="caption" lang="en">${c.subtitle} ${c.year}</div>
 <div class="greeting">${c.greeting}</div></div>
 <a class="enter" href="#/songs">${c.enter} <span>→</span></a></div></section>`;
}
