let kittenCount = 0;

// The map and a lesson can overlap during navigation. Keep their paint servers local.
export function kitten() {
  const id = 'orbitCat' + (++kittenCount);
  const paint = name => 'url(#' + id + name + ')';
  const gradients = [
    ['coat', '#fffef3', '#ffedca', '#ecaa79'],
    ['paw', '#ffef83', '#ffac22', '#ee5c27'],
    ['hood', '#e3bfff', '#a97afa', '#6441b3'],
    ['rose', '#ffb9b8', '#ff807e', '#e8586e'],
    ['boat', '#ff9571', '#ff594d', '#ad284f'],
    ['wood', '#ffe8a5', '#ffb55e', '#c85738'],
  ].map(([name, light, mid, dark]) => `
    <linearGradient id="${id}${name}" x2=".18" y2="1">
      <stop stop-color="${light}"/><stop offset=".59" stop-color="${mid}"/>
      <stop offset="1" stop-color="${dark}"/>
    </linearGradient>`).join('');
  const eye = x => `
    <g transform="translate(${x} 87)">
      <g class="orbit-eye">
        <ellipse rx="13" ry="15" fill="#362037"/>
        <ellipse cy="3" rx="10" ry="10" fill="#a55340"/>
        <ellipse cy="-2" rx="11" ry="11" fill="#291b37"/>
        <circle cx="-4" cy="-6" r="4.3" fill="white"/>
        <circle cx="6" cy="3" r="2" fill="#fff3ef"/>
      </g>
    </g>`;
  return `<svg xmlns="http://www.w3.org/2000/svg" aria-hidden="true" focusable="false" viewBox="0 0 320 280" width="100%" fill="none" stroke-linejoin="round" stroke-linecap="round">
    <defs>
      ${gradients}
      <radialGradient id="${id}blush">
        <stop stop-color="#ff7475"/>
        <stop offset="1" stop-color="#ff8687" stop-opacity="0"/>
      </radialGradient>
      <style>
        @media (prefers-reduced-motion:no-preference) {
          .orbit-eye {animation:orbit-blink 5s infinite}
          .orbit-wave {transform-origin:206px 157px;animation:orbit-wave 3.8s ease-in-out infinite}
        }
        @keyframes orbit-blink {0%,42%,47%,100%{transform:scaleY(1)}45%{transform:scaleY(.08)}}
        @keyframes orbit-wave {
          0%,35%,100%{transform:rotate(0)}
          8%,24%{transform:rotate(-11deg)}
          16%,32%{transform:rotate(9deg)}
        }
      </style>
    </defs>

    <!-- Wake and the inside rim of the dinghy -->
    <ellipse cx="153" cy="249" rx="145" ry="22" fill="#1076a1" opacity=".34"/>
    <path d="M7 242q22-14 80-13l137 5q69-11 88 8t-44 15l-119 4-94-5Q-4 257 7 242" fill="#95f8fb"/>
    <path d="M28 178Q83 157 290 166L258 208H52Z" fill="#993351" stroke="#573053" stroke-width="5"/>

    <!-- Hoodie and waving paw -->
    <g stroke="#452661" stroke-width="5">
      <path d="M57 190Q50 141 104 123L171 119Q226 130 225 193L117 212Z" fill="${paint('hood')}"/>
      <g class="orbit-wave">
        <path d="M196 150q33 0 40-28l38 17q-7 52-67 52" fill="${paint('hood')}"/>
        <path d="M236 129Q228 111 244 92Q259 71 277 87Q296 101 274 137Z" fill="${paint('paw')}" stroke="#8c3f40" stroke-width="4"/>
        <path d="M248 100q6-10 14-9" stroke="#ffffc3" stroke-width="5"/>
        <path d="M226 130l7-9q4-6 15-2l27 13q7 3 3 12l-4 6q-3 6-12 2l-32-14q-7-3-4-8Z" fill="${paint('hood')}" stroke-width="4"/>
        <path d="M242 125l-5 9m15-5-5 9m15-4-5 9m14-5-5 9" stroke="#784bb8" stroke-width="3"/>
      </g>
      <path d="M78 132q-8 21 55 38 74-11 67-48l-4-9-112 6Z" fill="${paint('hood')}" stroke-width="4"/>
    </g>
    <path d="M115 166l-3 14m39-14 3 14" stroke="#fff1ff" stroke-width="5"/>
    <path d="M247 66l-3-15m26 17 10-19m7 33 16-7" stroke="#fffdd5" stroke-width="6"/>

    <!-- Kitten -->
    <g transform="rotate(-6 135 88)">
      <path d="M53 68Q46 42 57 16Q62 5 74 9Q93 14 107 34Q140 22 166 32Q191 9 205 11Q214 11 217 23Q225 52 216 72C247 144 178 156 134 156C68 156 26 132 53 68Z" fill="${paint('coat')}" stroke="#553252" stroke-width="5"/>
      <path d="M64 57Q59 40 66 22Q77 24 93 39Q79 43 64 57M178 37Q195 21 204 22Q211 36 207 56Q197 44 178 37" fill="${paint('rose')}"/>
      <path d="M74 61Q101 33 148 37" stroke="#fff" stroke-width="6"/>
      <path d="M184 65q-5-4-12-4M91 65q5-4 12-4" stroke="#b86956" stroke-width="3.3"/>
      <ellipse cx="79" cy="108" rx="26" ry="20" fill="${paint('blush')}"/>
      <ellipse cx="194" cy="108" rx="26" ry="20" fill="${paint('blush')}"/>
      ${eye(97)}${eye(175)}
      <g stroke="#67334b" stroke-width="3">
        <path d="M116 106Q119 125 136 126Q152 126 156 106L135 96Z" fill="#572136"/>
        <path d="M128 113Q126 134 140 134Q154 134 149 111Z" fill="${paint('rose')}"/>
        <path d="M113 105Q121 118 136 104Q151 118 159 105" fill="#fff4dd"/>
      </g>
      <path d="M135 105q-11 10-21 0q1-12 20-10q23-1 24 9q-8 11-23 1" fill="#fff4dd"/>
      <path d="M126 94Q136 89 146 94Q145 100 136 104Q127 101 126 94" fill="${paint('rose')}" stroke="#a64250" stroke-width="2.5"/>
      <path d="M131 95l4-1" stroke="#fff3ee" stroke-width="2.4"/>
      <path d="M68 104l-32-5m33 15-26 5m162-15 30-7m-31 16 24 4" stroke="#6b3652" stroke-width="3.4"/>
    </g>

    <!-- Painted hull, gunwale and life ring -->
    <path d="M25 181Q136 206 289 167Q272 233 215 251Q145 261 75 250Q38 232 25 181" fill="${paint('boat')}" stroke="#502f54" stroke-width="5"/>
    <path d="M37 208Q142 226 274 197L265 211Q145 239 48 222Z" fill="#fff4d9"/>
    <path d="M49 222Q134 243 247 218L228 234Q129 250 62 234Z" fill="#ffb479" opacity=".29"/>
    <path d="M25 174Q150 199 287 158Q300 155 297 166Q296 171 286 174Q167 214 27 190Q5 186 14 175Q17 172 25 174" fill="${paint('wood')}" stroke="#653454" stroke-width="4"/>
    <path d="M30 179Q161 201 285 164" stroke="#fff1ae" stroke-width="3"/>
    <g transform="translate(207 211) rotate(-17)">
      <circle r="19" fill="#792d52" stroke="#71334e" stroke-width="19"/>
      <circle r="19" stroke="#fffcdd" stroke-width="13"/>
      <circle r="19" stroke="#ff513a" stroke-dasharray="14.92 14.92" stroke-linecap="butt" stroke-width="13"/>
      <circle r="9" fill="#e25137"/>
    </g>
    <path d="M64 174Q81 154 100 174Q110 187 101 196Q96 201 80 198Q52 197 64 174Z" stroke="#74354d" stroke-width="4" fill="${paint('paw')}"/>
    <path d="M74 176q5-5 12-4" stroke="#ffef93" stroke-width="5"/>

    <!-- Splash -->
    <path d="M14 249q14-5 29-3Q21 238 31 230Q41 224 66 243Q76 233 88 245Q109 240 120 254Q138 257 181 253Q206 244 222 248Q232 235 244 243Q266 217 277 225Q283 232 266 243Q286 234 297 243Q274 257 235 256L179 261L90 260Q28 260 14 249" fill="#eaffff"/>
    <path d="M66 261q53 9 108 2m25 1 43-2M276 253l24-2m-261 8-11-3" stroke="#fff" stroke-width="4"/>
    <path d="M284 228q3-17 13-16 13 5-13 16M24 227q-16-2-15-9 4-10 15 9" fill="#fff"/>
    <circle cx="308" cy="201" r="4" fill="#fff"/>
  </svg>`;
}
