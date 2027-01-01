export function icon(name, size = 25) {
  const shape = {
    star: '<path fill="#ffc827" stroke="#f59425" d="M11 2.8Q12 .6 13 2.8L15.6 8 21.3 8.8Q23.8 9 22 11L17.6 15.1 18.6 21Q19 23.2 17 22L12 19.2 7 22Q5 23 5.4 21L6.4 15 2 11Q.3 9 2.6 8.8L8.4 8Z"/><path stroke="#fff4b8" d="M5 11 9 10.4 11 7"/>',
    next: '<path d="M9 5l7 7-7 7"/>',
    back: '<path d="M20 12H4m7-7-7 7 7 7"/>',
    volume: '<path d="M3 9h4l6-5v16l-6-5H3z" fill="currentColor"/><path d="M16 9q3 3 0 6M19 6q6 6 0 12"/>',
    muted: '<path d="M3 9h4l6-5v16l-6-5H3z" fill="currentColor"/><path d="m17 10 5 5m0-5-5 5"/>',
    hint: '<path d="M9 17c0-3-4-4-4-9a7 7 0 0 1 14 0c0 5-4 6-4 9ZM10 21h4"/>',
    check: '<path d="m4 12 5 5L20 6"/>',
    retry: '<path d="M4 10a8 8 0 1 1 1 7M4 4v6h6"/>',
  }[name];
  return `<svg aria-hidden="true" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${name === 'star' ? 1.4 : 2.75}" stroke-linecap="round" stroke-linejoin="round">${shape}</svg>`;
}

function leaves(side) {
  return `<svg class="leaves ${side}" viewBox="0 0 350 260" aria-hidden="true">
    <g stroke="#106971" stroke-width="2">
    <path d="M0 255 Q72 108 34 8Q-12 44 0 255" fill="#148886"/>
    <path d="M0 246Q19 60 167 26L134 76 121 76 125 86Q81 163 0 246" fill="#12998a"/>
    <path d="M-5 252Q31 114 195 97Q148 172 95 179L106 163 81 184 10 250" fill="#75c544"/>
    <path d="M6 240Q165 73 274 169Q265 175 194 180L176 166 178 180Q82 183 6 240" fill="#1eab85"/>
    <path d="M3 262Q130 158 345 239Q226 288 3 262" fill="#078285"/>
    <path d="M-4 267Q59 151 211 220L158 234 138 224 145 242 46 264" fill="#57bf62"/></g>
    <path fill="none" stroke="#106971" stroke-opacity=".48" stroke-width="4" d="M9 221Q64 102 129 61M11 226Q57 139 157 111M14 234 Q125 132 238 160M56 238 Q92 209 165 219"/>
    <g transform="translate(43 201)">${[0,72,144,216,288].map(a=>`<path transform="rotate(${a})" d="M0 0C-50-45-21-66 1-53C35-65 41-29 0 0" fill="#ff6a62" stroke="#de485f" stroke-width="3"/>`).join('')}<circle r="16" fill="#ffc743"/><circle cx="-4" cy="-4" r="8" fill="#fff3a7"/></g>
  </svg>`;
}

export function sea() {
  const ripple = Array.from({length: 72}, (_, i) => {
    const x = (i * 371 + 33) % 1200, y = (i * 119 + i * i * 7) % 540;
    return `<path transform="translate(${x} ${y}) scale(${.4 + (i % 6) * .17})" d="M-12 0Q0 5 14 0m8 0h8"/>`;
  }).join('');
  return `<div class="seascape" aria-hidden="true">
    <svg class="sky" viewBox="0 0 1300 300" preserveAspectRatio="none">
      <defs>
      <g id="cloud"><path fill="#fffdf3" d="M0 84Q6 48 51 54C50 7 117-6 145 35Q199 7 221 66Q268 53 280 84Q171 92 0 84"/><path fill="#fffeff" d="M55 49Q77-9 135 33Q80 13 55 49"/></g>
      <g id="coast"><path fill="#6ec8bc" d="M-5 302V148Q67 157 90 227Q153 165 200 262Q261 239 294 302Z"/><path fill="#43b5a8" d="M-4 188Q53 194 93 258L134 225 113 294H0"/><path fill="#288f93" d="M0 264Q38 226 70 274Q101 242 140 280Q160 259 197 285Q250 267 270 301H0Z"/><path d="M-8 302Q80 288 277 300" stroke="#ffdc8c" stroke-width="8"/></g>
      </defs>
      <use href="#cloud" x="-80" y="46"/><use href="#cloud" transform="translate(225 151) scale(.62)"/>
      <use href="#cloud" x="1088" y="74"/><use href="#cloud" transform="translate(850 123) scale(.73)"/>
      <use href="#coast"/><use href="#coast" transform="translate(1300 42) scale(-.84 .86)"/>
      <path d="M180 169q12-6 18 5 6-16 20-13M225 153q8-3 13 3 4-9 12-10M1019 145q13-8 22 6 6-14 21-12" fill="none" stroke="#378aa5" stroke-width="4" stroke-linecap="round"/>
    </svg>
    <div class="ocean"><svg viewBox="0 0 1200 570" preserveAspectRatio="none"><g fill="none" stroke="#c9fffb" stroke-width="3" stroke-linecap="round" opacity=".58">${ripple}</g>
    <g fill="#e1fff7" opacity=".88">${Array.from({length:15},(_,i)=>`<path transform="translate(${(i*647+28)%1200} ${(i*179+49)%550})" d="M0-12Q1 0 10 0Q0 1 0 12Q-1 0-10 0Q-1 0 0-12"/>`).join('')}</g></svg></div>
    ${leaves('left')}${leaves('right')}</div>`;
}
