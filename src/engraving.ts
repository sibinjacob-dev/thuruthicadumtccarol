// Pointed window inspired by the tower. The two outlines follow the photograph mask.
export const windowFrame = `<svg class="tracery" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
<defs><clipPath id="arch" clipPathUnits="objectBoundingBox"><path d="M0 1V.55Q0 .21 .5 .025Q1 .21 1 .55V1Z"/></clipPath></defs>
<g fill="none" stroke="currentColor" stroke-width=".25">
<path d="M0 100V55Q0 21 50 2.5Q100 21 100 55V100"/>
<path opacity=".55" d="M-1.6 100V55Q-1.6 20 50 .8Q101.6 20 101.6 55V100"/>
</g></svg>`;

export const engraving = `<svg class="etch" viewBox="0 0 300 132" aria-hidden="true" fill="none" stroke="currentColor" stroke-linejoin="round" stroke-width=".85">
<g opacity=".4"><path d="M95 74a66 66 0 0 1 132 10M90 74a71 71 0 0 1 142 11" stroke-dasharray="1 3"/>
${[24, 49, 75, 117, 139, 197, 216, 245, 274].map((x, i) => `<path transform="translate(${x} ${20 + ((i * i * 13) % 56)})" d="M0 -4V4M-2 0H2"/>`).join("")}</g>
<path d="M4 117H295M39 121H262M85 125H224"/>
<path d="M178 4V23M172 10L185 13M154 40L176 22 203 32 183 44Z M154 40L183 41 203 32M159 41V56M180 43V53M198 35V57M155 58L180 52 202 57 180 56Z M158 58V80M180 56V81M199 57V83 M182 80V67Q182 61 190 59Q197 63 197 68V82 M190 64V74M186 67L194 69 M162 77V68Q162 62 170 59Q177 62 177 68V81"/>
<path d="M158 72L146 65 97 86 127 78 158 80M146 65L127 78M127 78L127 100M132 93V87L137 82 142 87V91M112 79V69M109 72H115"/>
<path d="M123 97L180 80 242 96 180 92Z M180 80V92M123 97L180 95 242 98M60 103L110 89 132 94M62 105L110 99 124 100M110 89V99M70 104V116M85 103V116M106 100V117M127 98V117M145 97V117M178 95V117M182 95V117M206 97V117M234 98V117"/>
<path d="M187 116V101Q193 94 199 101V116M213 111V102Q219 96 225 102V111Z M151 110V101Q158 95 165 101V110Z M91 112V105H99V112Z"/>
<g stroke-width=".55" opacity=".7">${[1, 2, 3, 4, 5, 6, 7, 8].map((i) => `<path d="M${180 - i * 2} ${80 + i * 0.6}l${-i * 5} ${i * 1.5} M${180 + i * 2} ${80 + i * 0.55}l${i * 5.5} ${i * 1.4}"/>`).join("")}</g>
<path d="M48 117Q48 84 38 82M24 89Q30 74 38 82Q27 69 18 78Q30 64 39 80Q36 63 50 62Q40 67 40 80Q56 66 65 81Q51 74 41 82Q55 81 56 96Q47 83 39 82M253 117Q253 92 266 83M247 89Q251 75 265 83Q255 67 246 71Q261 64 266 81Q271 64 284 72Q273 71 268 82Q283 74 290 90Q277 80 267 84Q277 85 278 97Q274 87 266 83"/>
</svg>`;
