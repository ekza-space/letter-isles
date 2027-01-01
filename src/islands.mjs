// All art shares the same transparent 360 x 270 stage. Sea, shore and
// foliage are layered behind the emblem, with flowers in the foreground.
const colors = {
  beach: ['#ffed97', '#ffbc52'],
  sand: ['#ffe593', '#f0933f'],
  grass: ['#cdf453', '#78cd3b', '#44b938'],
  leaf: ['#8ce44b', '#1dbe5e', '#068661'],
  palm: ['#9bec58', '#42cd47', '#0aab63'],
  bark: ['#ffbd59', '#ca6330'],
  rose: ['#ff9b72', '#ff5a56', '#e6354a'],
  pages: ['#fffff8', '#fff6db', '#ffebbe'],
  gold: ['#fff475', '#ffbf29', '#fa8128'],
  aqua: ['#8ffff3', '#29e4dc', '#00afbe'],
  deep: ['#2b8bab', '#17517c', '#203964'],
  shell: ['#ffe8ae', '#ff9d89', '#ff617e'],
  coral: ['#ffab8b', '#ff7380', '#dc4076'],
};

const path = (d, fill) => `<path fill="${fill}" d="${d}"/>`;
const ink = (d, color, size = 3) =>
  `<path d="${d}" fill="none" stroke="${color}" stroke-width="${size}" stroke-linecap="round" stroke-linejoin="round"/>`;
const ellipse = (x, y, rx, ry, fill) =>
  `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${fill}"/>`;
const rect = (x, y, w, h, r, fill) =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}"/>`;
const at = (transform, art) => `<g transform="${transform}">${art}</g>`;
const place = (x, y, s, art) => at(`translate(${x} ${y}) scale(${s})`, art);
const sparkle = (x, y, s = 1) => place(x, y, s,
  path('M0-12Q2-2 10 0Q2 2 0 12Q-2 2-10 0Q-2-2 0-12', '#fffede'));

function flower(x, y, size, fill) {
  const petals = Array.from({length: 5}, (_, i) =>
    at(`rotate(${i * 72})`, ellipse(0, -6, 4.7, 6, fill)));
  return place(x, y, size, petals.join('') + ellipse(0, 0, 4.5, 4.5, '#ffb817'));
}

function shore(g) {
  return [
    ellipse(178, 202, 163, 60, '#007bad45'),
    ellipse(179, 194, 169, 60, '#6dfffa94'),
    ellipse(179, 191, 157, 57, '#c6ffeb'),
    ink('M12 173Q24 160 49 156M322 168Q342 175 347 184M29 227Q44 238 72 241M313 231Q301 238 283 242M111 256Q132 262 162 262', '#dbfffd', 4),
    ink('M9 215h15M37 241h7M325 224h16M253 256h11M16 161h9', '#ecffff', 3),
    path('M34 183Q34 167 73 154Q156 115 256 141Q330 152 329 190Q334 205 302 217Q262 246 173 244Q85 243 59 216Q25 208 34 183', g('sand')),
    path('M34 179Q38 164 76 150Q97 130 155 127Q243 120 291 151Q318 155 328 176Q333 204 300 208Q254 237 187 235Q99 237 63 210Q32 203 34 179', g('beach')),
    ink('M41 183Q42 198 65 203M80 212Q92 219 115 222M314 171Q328 187 309 198', '#fff6b8', 4),
    path('M51 175Q46 161 75 153Q89 136 132 131Q212 114 278 149Q322 154 310 179Q311 196 265 197Q236 217 201 213Q147 224 112 203Q59 203 51 175', '#f2a83c'),
    path('M52 168Q52 152 77 147Q105 126 145 128Q196 116 262 135Q280 136 292 147Q332 166 294 186Q274 195 255 191Q220 213 180 206Q125 214 103 193Q52 194 52 168', '#349d37'),
    path('M50 163Q53 146 84 141Q102 124 144 123Q176 111 226 123Q263 124 290 142Q310 145 310 163C310 180 281 189 252 185Q229 203 185 198Q136 209 104 185Q54 186 50 163', g('grass')),
    ink('M58 163Q55 174 82 178M123 187Q145 197 164 194M277 178Q300 175 303 162', '#daff5d', 4),
    ...[[105,216,3],[114,211,2],[214,222,4],[231,219,2],[239,223,2],[297,202,3],[83,201,2],[73,197,3],[168,226,2]]
      .map(([x,y,r]) => ellipse(x,y,r,r*.65,'#efaa43')),
  ].join('');
}

function bush(g, x, y, scale = 1) {
  return place(x, y, scale,
    [-59, -35, -7, 29, 59].map((angle, i) => at(`rotate(${angle}) scale(${[.78,1.05,1.3,1,.8][i]})`,
      path('M0 0Q-16-18-4-38Q14-29 5-6L0 0', i % 2 ? g('leaf') : g('palm'))+
      ink('M0-3Q2-13-2-31','#dcff6d79',2))).join(''));
}

function palm(g, x, y, scale, mirror = false) {
  const frond = path('M0 1Q14-36 50-20Q65-12 69 2L50-3L41-11L43-4L25-5L18-12L19-5Q6-4 0 1', g('palm'))+
    ink('M4-4Q24-27 53-11','#dbff79',3);
  return at(`translate(${x} ${y}) scale(${mirror ? -scale : scale} ${scale})`,
    path('M-10 0Q0-60-23-105L-10-105Q17-57 12 0Q0 5-10 0', g('bark'))+
    ink('M-2-36l14-4M-5-57l12-3M-10-76l11-3','#ab522d',4)+
    ink('M-3-18Q3-53-16-92','#ffd478',4)+
    at('translate(-17 -101)',
      at('rotate(151) scale(.85 -.9)',frond)+at('rotate(201) scale(.86 -1)',frond)+
      at('rotate(-27) scale(.86)',frond)+at('rotate(23) scale(.89)',frond)+
      at('rotate(74) scale(.75)',frond)+
      ellipse(-5,5,8,8,'#976032')+ellipse(6,6,8,8,'#c67a30')+ellipse(0,-2,7,7,'#e99831')));
}

function rocks(x, y, s) {
  return place(x, y, s,
    path('M-20 1Q-19-13-11-17L-1-18Q7-17 13 0Q3 6-20 1', '#588e9a')+
    path('M-18-3L-13-14L-5-17L2-15L-3-5Z','#b6ddc9')+
    path('M0 4Q4-8 12-9L20-6L24 3Q16 9 0 4','#7fb3b4')+
    path('M3 0Q7-9 13-8L18-6L14 0Z','#e7f2ce'));
}

function fringe(g, flip) {
  return at(flip ? 'translate(360 0) scale(-1 1)' : 'translate(0 0)',
    bush(g,82,181,.83)+bush(g,68,181,.47)+rocks(62,186,.81)+
    flower(74,164,.76,'#fffbe7')+flower(88,173,.82,'#ff5773')+
    bush(g,279,179,.64)+rocks(289,186,.73)+flower(278,172,.75,'#ffebec')+
    bush(g,137,202,.49)+flower(144,199,.55,'#fffdec')+flower(130,197,.45,'#ff7755')+
    rocks(248,208,.42));
}

function book(g) {
  const pencil = at('translate(306 34) rotate(30)',
    rect(-13,0,26,149,10,'#ed614d')+rect(-12,0,22,21,8,'#ff9b88')+
    rect(-13,21,26,125,2,'#ee7820')+rect(-12,24,18,119,1,'#ffbd12')+
    rect(-9,27,6,115,2,'#ffec70')+rect(-14,17,28,15,3,g('aqua'))+
    path('M-13 142Q-9 137-4 143Q1 137 6 143Q10 138 13 142L0 170Z','#ffde93')+
    path('M-5 159H5L0 171Z','#283967'));
  const apple = at('translate(251 158) rotate(10)',
    ink('M-1-12Q-1-27-9-33','#894428',5)+
    path('M0-20Q24-18 25-35Q4-40 0-20',g('leaf'))+
    path('M0-15C-28-33-36 3-16 20Q-11 25-2 22Q20 30 25 0Q24-26 0-15',g('rose'))+
    ink('M-17 1Q-19-9-12-10','#fff2c2',5));
  return ellipse(179,170,101,21,'#227a524d')+pencil+
    at('rotate(-6 176 122)',
      path('M88 64L156 65Q180 69 192 64L257 61Q274 59 273 75V174Q273 185 262 185H196Q178 198 157 185H88Q74 186 74 174V76Q74 64 88 64','#b62942')+
      path('M84 59L171 61L257 54Q272 53 273 66V170Q270 179 257 178L193 179Q177 192 158 178H84Q72 179 72 163V73Q71 57 84 59',g('rose'))+
      path('M86 64Q143 45 172 70Q203 43 260 58V167Q209 158 174 180Q144 157 86 166Z','#e7ba7c')+
      path('M86 62Q132 38 172 66Q204 36 260 53V161Q208 151 174 172Q144 151 86 160Z','#fff1c9')+
      path('M92 49Q126 30 172 60L173 165Q134 141 92 152Z',g('pages'))+
      path('M172 60Q209 29 254 44L254 149Q206 136 173 165Z',g('pages'))+
      ink('M171 62L173 163','#e8bf83',4)+ink('M168 62L169 159','#f9d99a',3)+
      ink('M108 121L126 73Q128 67 132 73L151 121M116 104H144','#ff5e40',12)+
      ink('M114 131Q126 129 143 135','#edc783',4)+
      rect(184,61,60,67,9,'#94eafa')+ellipse(224,78,10,10,'#ffcb36')+
      path('M184 99Q199 85 213 99L244 112V124L184 132Z','#26bf7a')+
      path('M184 121Q219 100 244 100V123Q243 129 236 128Q211 126 184 135Z','#96db39')+
      ink('M190 81h17M197 81v-3','#fff',7)+
      path('M212 147L214 181L224 172L234 180L232 146Z','#05b8ce'))+
    ellipse(251,179,27,6,'#205f523d')+apple+sparkle(226,24,.84)+sparkle(68,111,.8);
}

function cube(g, x, y, angle, color, letter) {
  const glyphs = {
    A:'M-12 13L-1-14H1L12 13M-7 4H7',
    B:'M-9 0H2C14 0 14-14 3-14H-9V14H3C16 14 16 0 2 0',
    C:'M9-10C-16-29-18 29 9 10',
  };
  return at(`translate(${x} ${y}) rotate(${angle})`,
    rect(-29,-25,59,58,8,'#bd6c30')+rect(-29,-30,59,58,8,g(color))+
    rect(-24,-25,49,48,5,'#fff8cd')+rect(-21,-22,43,42,4,g(color))+
    ink(glyphs[letter], '#fffdf0',7));
}

function match(g) {
  const flags = [[85,99,-17],[107,94,-6],[130,84,-10],[231,86,8],[255,95,13],[280,98,19]];
  return [
    ink('M61 91Q106 116 162 56M204 58Q266 121 304 91','#a46035',3),
    ink('M61 91L61 148M304 91L304 156','#c78c42',4),
    ...flags.map(([x,y,a],i) => at(`translate(${x} ${y}) rotate(${a})`,
      path('M-10-3L0 16L10-3Z', ['#ff4e69','#ffe33c','#1cdaca'][i%3]))),
    ellipse(178,173,110,24,'#1c694c4d'),
    path('M119 174L149 65H214L239 174Q183 197 119 174',g('gold')),
    path('M139 103Q172 112 221 103L227 128Q176 139 132 128ZM125 153Q183 164 233 153L239 174Q182 197 119 174Z',g('rose')),
    path('M203 77H216L239 174L221 180Z','#c453382e'),
    ink('M153 83L137 152','#fff8c095',6),
    ellipse(178,184,39,5,'#22554140'),
    rect(156,130,44,55,20,'#fff2bb')+rect(162,136,32,49,15,g('deep'))+
    rect(162,164,32,20,0,'#1f4063')+rect(155,183,46,5,2,'#ffe294')+ellipse(184,161,3,3,'#ffcc39'),
    ellipse(180,103,17,17,'#fff4c2')+ellipse(180,103,12,12,g('deep'))+
    ink('M173 103L180 96','#99ffed',3),
    rect(145,32,71,41,4,'#186692')+rect(151,35,59,34,4,'#fff794')+
    rect(161,33,5,39,2,'#1b6799')+rect(194,33,5,39,2,'#1b6799')+
    ellipse(180,52,10,13,'#fff'),
    rect(131,64,99,15,7,'#ad3b38')+rect(130,61,100,13,6,g('rose')),
    path('M134 32Q180-10 227 32V38H134Z',g('rose'))+rect(130,30,101,10,5,'#e5314c')+
    ellipse(180,10,7,7,g('gold'))+ink('M154 25L163 20','#ffdfab',4),
    cube(g,106,158,-12,'aqua','A'), cube(g,237,146,10,'rose','B'), cube(g,277,172,-9,'gold','C'),
    sparkle(234,54,1.3), sparkle(101,58,.92),
  ].join('');
}

function listen(g) {
  const note = (x, y, angle, scale, c) =>
    at(`translate(${x} ${y}) rotate(${angle}) scale(${scale})`,
      ellipse(-5,1,9,7,c)+path('M0 0V-31Q22-27 17-11Q13-18 6-18V1Z',c));
  const pad = rect(-22,-29,24,61,11,'#12638e')+rect(-12,-34,22,70,10,g('deep'))+
    rect(2,-28,24,58,12,g('aqua'))+rect(18,-20,13,39,6,'#1394b2')+
    ink('M12-21V-5','#d7ffff',5);
  return [
    ellipse(182,175,89,20,'#287d594d'),
    ink('M94 133C64-12 294-12 268 133','#0c6599',23),
    ink('M93 125C74-17 288-17 268 125',g('aqua'),18),
    ink('M114 43Q153 2 213 21','#ecffff',5),
    path('M159 187Q145 185 149 170Q181 161 209 170Q215 187 198 187Q180 183 159 187',g('coral')),
    path('M179 179Q136 175 97 120Q79 94 109 83Q104 56 145 63Q166 27 211 59Q246 52 250 83Q283 88 261 123Q220 179 179 179',g('coral')),
    path('M176 170Q119 140 94 108Q84 86 109 82Q107 54 145 62Q168 24 211 57Q248 49 252 81Q280 89 260 111Q220 161 184 173Z',g('shell')),
    path('M111 81Q124 101 144 124Q120 91 127 61Q107 67 111 81M148 58Q148 89 163 106Q149 72 171 43Q155 45 148 58M211 57Q216 77 198 106Q216 99 225 56M251 79Q248 101 217 125Q233 98 239 61Z','#ff836f'),
    path('M108 87Q121 91 135 118Q120 98 108 87M141 66Q137 86 158 111Q143 83 141 66M181 50Q170 65 178 98Q177 68 191 50Z','#fff3c9'),
    ink('M167 53Q178 46 192 53M123 71L131 68M225 64Q234 65 237 71','#fff9de',5),
    ellipse(141,136,12,7,'#ff5770'), ellipse(221,136,12,7,'#ff5770'),
    ellipse(155,121,7,10,'#552245'), ellipse(207,121,7,10,'#552245'),
    ellipse(153,117,2.6,3,'#fff'), ellipse(205,117,2.6,3,'#fff'),
    ink('M170 134Q180 149 192 134','#592143',5),
    at('translate(99 118) rotate(-17) scale(-1 1)',pad),
    at('translate(262 118) rotate(17)',pad),
    note(266,47,19,.93,'#fff7b6'), note(302,84,-10,1.18,'#ff637a'),
    note(92,41,-24,.88,'#ffdf31'),sparkle(123,17,.76),sparkle(235,37,.62),
    flower(134,165,.98,'#fffbdd'),flower(230,166,1,'#ff548e'),
  ].join('');
}

export function island(kind) {
  const g = key => `url(#isle-${kind}-${key})`;
  const gradients = Object.entries(colors).map(([key, palette]) =>
    `<linearGradient id="isle-${kind}-${key}" x1=".2" y1="0" x2=".35" y2="1">`+
    palette.map((color,i) => `<stop offset="${i/(palette.length-1)}" stop-color="${color}"/>`).join('')+
    '</linearGradient>');
  const mirror = kind === 'match';
  const emblem = {book,match,listen}[kind](g);
  return `<svg xmlns="http://www.w3.org/2000/svg" width="100%" viewBox="0 0 360 270" aria-hidden="true" focusable="false">`+
    '<defs>'+gradients.join('')+'</defs>'+
    shore(g)+
    palm(g,mirror ? 269 : 78,154,kind === 'listen' ? .74 : .96,mirror)+
    bush(g,90,158,1.43)+bush(g,266,164,1.46)+
    bush(g,58,166,.84)+bush(g,298,170,.94)+
    (mirror ? fringe(g, true)+emblem : emblem+fringe(g, false))+'</svg>';
}
