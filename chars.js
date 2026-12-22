/* The six family members, drawn as SVG. One rig, one mood at a time:
   data-m on the svg = idle | think | write | smug | laugh | shock | scream  (css in index.html moves the parts) */
const INK = '#21142b';
const O = `stroke="${INK}" stroke-width="6" stroke-linejoin="round" stroke-linecap="round"`;

const LONG_BACK = 'M200 42 C104 42 92 130 88 220 C86 290 78 344 96 380 C128 392 152 352 152 300 L248 300 C248 352 272 392 304 380 C322 344 314 290 312 220 C308 130 296 42 200 42Z';

const CH = {
  guy: {
    skin: '#f8cdae', shade: '#e39c7c', lip: '#dc8373', iris: '#7f9cb0', brow: '#3c241b', bw: 8, ear: [20, 27],
    top: '#ffffff', topShade: '#d9dfec', cheek: '#f3a08a',
    head: 'M122 160 C122 98 278 98 278 160 C280 215 262 264 200 268 C138 264 120 215 122 160Z',
    front: `<path d="M110 176 C86 66 146 32 206 36 C274 32 312 82 290 176 C283 164 280 152 277 138 L266 150 L254 131 L242 150 L229 131 L216 151 L202 131 L188 151 L174 131 L160 150 L147 133 L134 151 L123 138 C120 152 117 164 110 176Z" fill="#4d3024" ${O}/>
      <path d="M150 62 C170 48 196 46 214 50 M140 92 C150 74 166 66 180 64 M244 62 C262 72 272 90 274 106" fill="none" stroke="#7a5040" stroke-width="7" stroke-linecap="round"/>`,
    mouth: 'M178 230 Q190 222 200 226 Q210 222 222 230 Q200 238 178 230Z',
    prop: `<g transform="translate(330 398) rotate(-8)"><path d="M8 8 Q36 0 64 8 Q82 14 80 40 Q74 50 62 38 L54 30 L18 30 L10 38 Q-2 50 -8 40 Q-10 14 8 8Z" fill="#fff" ${O}/><path d="M14 18h10M19 13v10" stroke="${INK}" stroke-width="4" stroke-linecap="round"/><circle cx="50" cy="14" r="3.500" fill="#ff4f5e"/><circle cx="58" cy="21" r="3.500" fill="#2f6bff"/></g>`
  },
  inbar: {
    skin: '#f3c3a0', shade: '#d99572', lip: '#c96a63', iris: '#6a4230', brow: '#4a2620', bw: 7, lash: 1,
    top: '#6a2440', topShade: '#4d1730', cheek: '#f0977d',
    head: 'M126 160 C126 100 274 100 274 160 C276 214 256 260 200 264 C144 260 124 214 126 160Z',
    back: `<path d="${LONG_BACK}" fill="#4f2520" ${O}/>`,
    front: `<path d="M206 46 C146 38 104 86 100 172 C98 214 96 254 102 292 C120 268 121 222 126 192 C134 150 186 130 206 70Z" fill="#7d3a2a" ${O}/><path d="M194 46 C254 38 296 86 300 172 C302 214 304 254 298 292 C280 268 279 222 274 192 C266 150 214 130 194 70Z" fill="#7d3a2a" ${O}/>
      <path d="M176 66 C146 78 124 112 116 160 M226 66 C256 78 276 112 284 160" fill="none" stroke="#b0603f" stroke-width="7" stroke-linecap="round"/><circle cx="127" cy="226" r="6" fill="#ffe08a" ${O.replace('6', '4')}/>`,
    mouth: 'M172 222 Q200 248 228 222 Q200 236 172 222Z',
    prop: `<g class="ring" transform="translate(342 372)"><rect x="0" y="0" width="38" height="66" rx="9" fill="#ff4f9a" ${O}/><rect x="6" y="9" width="26" height="42" rx="3" fill="#fff"/><path d="M19 22c-8-9-15 3 0 14c15-11 8-23 0-14Z" fill="#ff4f5e"/></g>`
  },
  dad: {
    skin: '#f6cbb0', shade: '#dc9a80', lip: '#cf7f74', iris: '#4a342a', brow: '#4a352b', bw: 8, ear: [15, 25], es: .82, wide: 1.13,
    top: '#2a3346', topShade: '#1c2331', cheek: '#f08f80',
    head: 'M119 160 C106 48 294 48 281 160 C296 228 276 286 200 287 C124 286 104 228 119 160Z',
    nose: 'M184 202 Q178 214 191 214 Q200 221 209 214 Q222 214 216 202',
    front: `<path d="M113 182 C98 124 102 66 152 46 C172 36 190 40 201 50 C214 36 236 36 252 45 C300 66 302 124 287 182 C282 174 280 164 278 152 C270 148 260 126 242 108 C230 97 214 92 202 95 C190 92 176 100 164 113 C150 128 138 146 122 152 C120 164 118 174 113 182Z" fill="#3b2820" ${O}/>
      <path d="M190 62 C162 66 140 84 128 118 M174 58 C150 64 130 80 121 104 M214 62 C242 66 262 86 272 118 M232 58 C254 66 270 80 279 104" fill="none" stroke="#6b4c3c" stroke-width="6" stroke-linecap="round"/><path d="M176 102 C166 110 160 120 157 132 M232 100 C242 110 247 120 249 132" fill="none" stroke="#3b2820" stroke-width="6" stroke-linecap="round"/>`,
    over: `<g fill="#ffffff1c" stroke="#7f8596" stroke-width="3.500"><rect x="140" y="166" width="50" height="34" rx="11"/><rect x="210" y="166" width="50" height="34" rx="11"/></g><g fill="none" stroke="#767c8c" stroke-width="5" stroke-linecap="round"><path d="M190 178 Q200 171 210 178 M140 176 L117 171 M260 176 L283 171"/></g><path d="M149 174 l9 -3 M219 174 l9 -3" stroke="#fff" stroke-width="4" stroke-linecap="round"/>
      <path d="M158 214 Q150 224 153 236 M242 214 Q250 224 247 236 M172 270 Q200 280 228 270" fill="none" stroke="${'#dc9a80'}" stroke-width="5" stroke-linecap="round"/>`,
    collar: `<path d="M160 297 Q200 352 240 297" fill="none" stroke="${INK}" stroke-width="17" stroke-linecap="round"/><path d="M160 297 Q200 352 240 297" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round"/>`,
    mouth: 'M172 230 Q200 240 230 229 Q204 254 172 230Z',
    prop: `<g transform="translate(338 392) rotate(12)"><ellipse cx="26" cy="22" rx="42" ry="17" fill="#ffd23f" ${O}/><path d="M12 20 Q30 -12 46 18" fill="none" stroke="${INK}" stroke-width="13"/><path d="M12 20 Q30 -12 46 18" fill="none" stroke="#ff4f5e" stroke-width="6"/></g>`
  },
  mom: {
    skin: '#fbd8c4', shade: '#e8a48c', lip: '#b43a3f', iris: '#6f8560', brow: '#b98a3c', bw: 6, lash: 1,
    top: '#fff6e6', topShade: '#e6d3b4', cheek: '#f79a90',
    head: 'M126 160 C126 102 274 102 274 160 C276 216 254 264 200 268 C146 264 124 216 126 160Z',
    back: `<path d="M200 56 C130 56 110 110 112 180 L112 300 L288 300 L288 180 C290 110 270 56 200 56Z" fill="#e9c066"/>`,
    curlsB: [[150, 82, 38], [200, 66, 42], [250, 82, 38], [112, 118, 36], [288, 118, 36], [94, 162, 36], [306, 162, 36], [88, 210, 36], [312, 210, 36], [90, 258, 36], [310, 258, 36], [102, 304, 34], [298, 304, 34], [128, 336, 28], [272, 336, 28]],
    curlsF: [[128, 122, 20], [272, 122, 20], [117, 152, 19], [283, 152, 19], [113, 186, 19], [287, 186, 19], [111, 220, 19], [289, 220, 19]],
    curl: ['#f6d684', '#d9a744'],
    front: `<path d="M202 56 C158 52 126 82 120 136 C142 134 184 118 202 80 C220 118 262 134 280 136 C274 82 246 52 202 56Z" fill="#f6d684" ${O}/><path d="M180 74 C160 82 146 96 140 112 M224 74 C244 82 256 96 262 112" fill="none" stroke="#fff0bd" stroke-width="7" stroke-linecap="round"/>`,
    collar: `<g fill="#fff" stroke="${INK}" stroke-width="3">${[...Array(9)].map((_, i) => `<circle cx="${156 + i * 11}" cy="${302 + Math.sin(i / 8 * Math.PI) * 22}" r="7"/>`).join('')}</g>`,
    mouth: 'M164 214 Q200 226 236 214 Q230 250 200 250 Q170 250 164 214Z', teeth: 'M172 219 Q200 228 228 219 Q226 232 200 233 Q174 232 172 219Z',
    prop: `<g transform="translate(326 388) rotate(-7)"><rect width="76" height="50" rx="5" fill="#fff" ${O}/><path d="M2 4 L38 28 L74 4" fill="none" ${O}/><text x="38" y="45" text-anchor="middle" font-family="Rubik,Arial" font-weight="900" font-size="15" fill="#d9263c">פנימייה</text></g>`
  },
  neta: {
    skin: '#f9d2b8', shade: '#dc9c82', lip: '#c2525f', iris: '#5a3a2c', brow: '#1d1519', bw: 10, lash: 1,
    top: '#16a368', topShade: '#0c7a4c', cheek: '#f29c92',
    head: 'M126 158 C126 100 274 100 274 158 C276 214 254 264 200 268 C146 264 124 214 126 158Z',
    back: `<path d="${LONG_BACK}" fill="#1c151b" ${O}/><path d="M108 230 C106 290 100 330 106 360 M294 230 C296 290 300 330 294 360" fill="none" stroke="#4a3a4c" stroke-width="7" stroke-linecap="round"/>`,
    front: `<path d="M240 48 C146 22 98 88 98 182 C98 224 94 264 100 300 C120 272 121 228 126 190 C136 142 206 132 246 74Z" fill="#241b23" ${O}/><path d="M232 46 C286 52 304 112 301 182 C303 232 306 266 300 300 C281 270 280 222 275 186 C272 150 260 118 236 76Z" fill="#241b23" ${O}/>
      <path d="M206 62 C160 66 128 104 118 158" fill="none" stroke="#5c4a60" stroke-width="8" stroke-linecap="round"/>`,
    mouth: 'M174 224 Q188 216 200 221 Q212 216 226 222 Q202 244 174 224Z',
    prop: `<g transform="translate(340 380) rotate(18)"><rect x="12" y="30" width="14" height="40" rx="7" fill="#ff8a3d" ${O}/><rect x="0" y="-8" width="38" height="44" rx="14" fill="#ff8a3d" ${O}/><path d="M9 4v20M19 2v24M29 4v20" stroke="#fff" stroke-width="4" stroke-linecap="round"/><path d="M4 12c-22 8-14 26-26 34M34 8c22 4 12 24 24 30M20 -4c4-16 18-10 20-22" fill="none" stroke="#1c151b" stroke-width="3" stroke-linecap="round"/></g>`
  },
  alon: {
    skin: '#f7cdb2', shade: '#df9d85', lip: '#d4706c', iris: '#6a5a4c', brow: '#4b3529', bw: 11, ear: [21, 29], earIn: '#ee9f8d', es: .84,
    top: '#2b2935', topShade: '#1b1a23', cheek: '#f29a8a',
    head: 'M124 156 C124 98 276 98 276 156 C280 204 266 240 240 260 C222 275 178 275 160 260 C134 240 120 204 124 156Z',
    nose: 'M196 176 Q194 192 187 204 Q188 212 200 211 Q209 211 212 205',
    brows: ['M143 159 Q162 149 186 157', 'M214 157 Q238 149 257 159'],
    front: `<path d="M118 172 C106 118 126 78 156 72 L244 72 C274 78 294 118 282 172 C280 164 277 156 272 148 L252 130 L148 130 L128 148 C123 156 120 164 118 172Z" fill="#a27f6b" ${O}/>
      <path d="M121 128 C104 92 122 52 158 50 C170 28 202 22 220 36 C250 26 288 54 284 94 C287 110 283 122 276 132 C272 120 264 114 256 116 C254 130 240 140 226 132 C218 128 214 118 206 116 C202 128 188 138 176 130 C168 126 166 118 160 114 C154 126 142 134 134 124 C129 122 124 124 121 128Z" fill="#4e3629" ${O}/>
      <path d="M140 102 C140 80 152 68 168 64 M170 106 C168 84 180 66 198 58 M204 98 C204 78 216 64 232 60 M236 112 C246 98 246 82 240 70 M262 100 C266 88 264 78 258 70" fill="none" stroke="#80604b" stroke-width="7" stroke-linecap="round"/>`,
    collar: `<path d="M160 299 Q200 366 240 299" fill="none" stroke="#4a4858" stroke-width="6" stroke-linecap="round"/>`,
    mouth: 'M164 220 Q200 232 236 220 Q230 252 200 252 Q170 252 164 220Z', teeth: 'M172 225 Q200 234 228 225 Q224 240 200 241 Q176 240 172 225Z',
    prop: `<g transform="translate(336 374)"><path d="M6 14 h34 l14 14 v38 h-48Z" fill="#ff4f5e" ${O}/><path d="M44 20 L62 0" stroke="${INK}" stroke-width="16" stroke-linecap="round"/><path d="M44 20 L62 0" stroke="#ffd23f" stroke-width="7" stroke-linecap="round"/><path d="M10 14 v-10 h20 v10" fill="none" stroke="${INK}" stroke-width="14" stroke-linejoin="round"/><path d="M10 14 v-10 h20 v10" fill="none" stroke="#ff4f5e" stroke-width="6" stroke-linejoin="round"/><path d="M16 26 l28 28 M44 26 l-28 28" stroke="#fff" stroke-width="6" stroke-linecap="round"/></g>`
  }
};

function curls(list, [a, b]) {
  return list.map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${a}" ${O}/>`).join('') +
    list.map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r - 2.5}" fill="${a}"/><path d="M${x - r * .5} ${y + r * .1} a${r * .5} ${r * .5} 0 1 1 ${r * .75} ${r * .42}" fill="none" stroke="${b}" stroke-width="5" stroke-linecap="round"/>`).join('');
}

function eye(x, c, side) {
  const lx = side < 0 ? x - 17 : x + 17;
  return `<g transform="translate(${x} 182) scale(${c.es || 1}) translate(${-x} -182)"><g class="ey"><ellipse cx="${x}" cy="182" rx="18" ry="20" fill="#fff" stroke="${INK}" stroke-width="5"/>
    <g class="pu"><circle cx="${x}" cy="184" r="11" fill="${c.iris}"/><circle cx="${x}" cy="184" r="6.500" fill="${INK}"/><circle cx="${x + 4}" cy="179" r="3.500" fill="#fff"/></g>
    ${c.lash ? `<path d="M${lx} 172 l${side * 11} -7 M${lx} 180 l${side * 12} -1" stroke="${INK}" stroke-width="5" stroke-linecap="round"/>` : ''}</g>
    <path class="ec" d="M${x - 17} 188 Q${x} 164 ${x + 17} 188" fill="none" stroke="${INK}" stroke-width="7" stroke-linecap="round"/></g>`;
}

/* bust = only head and shoulders (menu); otherwise the full scene with desk and board */
function drawChar(id, bust) {
  const c = CH[id], hand = (x, y) => `<ellipse cx="${x}" cy="${y}" rx="19" ry="17" fill="${c.skin}" ${O}/><path d="M${x - 6} ${y - 8}v12M${x + 4} ${y - 8}v12" stroke="${c.shade}" stroke-width="4" stroke-linecap="round"/>`;
  const sleeve = d => `<path d="${d}" fill="none" stroke="${INK}" stroke-width="50" stroke-linecap="round"/><path d="${d}" fill="none" stroke="${c.top}" stroke-width="38" stroke-linecap="round"/>`;
  const bare = id === 'mom' || id === 'neta';
  const arm = d => bare ? `<path d="${d}" fill="none" stroke="${INK}" stroke-width="40" stroke-linecap="round"/><path d="${d}" fill="none" stroke="${c.skin}" stroke-width="28" stroke-linecap="round"/>` : sleeve(d);
  return `<svg class="ch" data-c="${id}" data-m="idle" viewBox="${bust ? '60 8 280 312' : '0 0 400 470'}" aria-hidden="true">
  <g class="bob"><g class="hd hb">${c.curlsB ? curls(c.curlsB, c.curl) : ''}${c.back || ''}</g>
    <g${c.wide ? ` transform="translate(200 0) scale(${c.wide} 1) translate(-200 0)"` : ''}><path d="M92 480 C90 352 112 312 166 298 L234 298 C288 312 310 352 308 480Z" fill="${c.top}" ${O}/>
    <path d="M274 330 C288 350 292 400 292 470" fill="none" stroke="${c.topShade}" stroke-width="12" stroke-linecap="round"/></g>
    <g${c.wide ? ` transform="translate(200 0) scale(${c.wide} 1) translate(-200 0)"` : ''}><path d="M172 246 V296 Q200 ${bare ? 344 : 322} 228 296 V246Z" fill="${c.skin}" ${O}/><path d="M174 262 Q200 290 226 262 V274 Q200 300 174 276Z" fill="${c.shade}"/>
    ${c.collar || ''}</g>
    <g class="hd">
      ${c.ear ? [[118, -1], [282, 1]].map(([x, s]) => `<ellipse cx="${x}" cy="190" rx="${c.ear[0]}" ry="${c.ear[1]}" fill="${c.skin}" ${O}/><path d="M${x + s * 5} 180 q${s * 8} 10 0 20" fill="none" stroke="${c.earIn || c.shade}" stroke-width="${c.earIn ? 8 : 5}" stroke-linecap="round"/>`).join('') : ''}
      <path d="${c.head}" fill="${c.skin}" ${O}/>
      <ellipse class="ck" cx="146" cy="216" rx="16" ry="10" fill="${c.cheek}" opacity=".6"/><ellipse class="ck" cx="254" cy="216" rx="16" ry="10" fill="${c.cheek}" opacity=".6"/>
      ${eye(166, c, -1)}${eye(234, c, 1)}
      ${c.over || ''}
      <path d="${c.nose || 'M198 186 Q188 206 203 208'}" fill="none" stroke="${c.shade}" stroke-width="6" stroke-linecap="round"/>
      <g class="mo m-idle"><path d="${c.mouth}" fill="${c.lip}" stroke="${INK}" stroke-width="4.500" stroke-linejoin="round"/>${c.teeth ? `<path d="${c.teeth}" fill="#fff"/>` : ''}</g>
      <path class="mo m-think" d="M184 236 Q198 224 214 230" fill="none" stroke="${INK}" stroke-width="7" stroke-linecap="round"/>
      <g class="mo m-smug"><path d="M170 226 Q206 252 236 216 Q222 254 194 250 Q176 246 170 226Z" fill="#fff" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/><path d="M234 208 q8 4 8 12" fill="none" stroke="${INK}" stroke-width="5" stroke-linecap="round"/></g>
      <g class="mo m-laugh"><path d="M156 212 Q200 222 244 212 Q242 262 200 262 Q158 262 156 212Z" fill="#6b1626" ${O}/><path d="M163 217 Q200 225 237 217 Q236 230 200 231 Q164 230 163 217Z" fill="#fff"/><path d="M174 248 Q200 232 226 248 Q214 259 200 259 Q186 259 174 248Z" fill="#ff6f7d"/></g>
      <ellipse class="mo m-shock" cx="200" cy="236" rx="13" ry="18" fill="#6b1626" ${O}/>
      <g class="mo m-scream"><path d="M152 212 Q200 192 248 212 Q258 284 200 288 Q142 284 152 212Z" fill="#6b1626" ${O}/><path d="M160 213 Q200 198 240 213 L238 224 Q200 214 162 224Z" fill="#fff"/><path d="M168 268 Q200 240 232 268 Q218 283 200 283 Q182 283 168 268Z" fill="#ff6f7d"/></g>
      <path class="br bl" d="${(c.brows || ['M146 156 Q164 146 184 154'])[0]}" fill="none" stroke="${c.brow}" stroke-width="${c.bw}" stroke-linecap="round"/><path class="br bR" d="${(c.brows || [0, 'M216 154 Q236 146 254 156'])[1]}" fill="none" stroke="${c.brow}" stroke-width="${c.bw}" stroke-linecap="round"/>
      ${c.curlsF ? curls(c.curlsF, c.curl) : ''}${c.front}
      <g class="sw"><path d="M284 96 q14 22 0 30 q-14 -8 0 -30Z" fill="#8fdcff" ${O.replace('6', '4')}/><path d="M112 82 q12 18 0 26 q-12 -8 0 -26Z" fill="#8fdcff" ${O.replace('6', '4')}/></g>
    </g></g>
  ${bust ? '' : `<rect x="-1900" y="440" width="4200" height="400" fill="var(--desk)"/><rect x="-1900" y="437" width="4200" height="7" fill="${INK}"/>
  <g class="arms">${arm('M110 346 Q74 372 78 398')}<g class="gR">${arm('M290 346 Q326 372 322 398')}</g><g class="wR">${arm('M292 344 Q312 330 282 316')}</g></g>
  <g class="bd"><rect x="82" y="330" width="236" height="118" rx="12" fill="#fff" ${O}/><rect x="93" y="341" width="214" height="96" rx="6" fill="none" stroke="var(--c)" stroke-width="5"/><text class="bt" x="200" y="391" text-anchor="middle" dominant-baseline="central" font-family="Rubik,Arial" font-weight="900" font-size="70" fill="${INK}"></text>
    <g class="bk"><rect x="82" y="330" width="236" height="118" rx="12" fill="#e2b27a" ${O}/><path d="M96 344 L304 434 M304 344 L96 434" stroke="#c08d52" stroke-width="10" stroke-linecap="round"/><circle cx="200" cy="389" r="30" fill="var(--c)" ${O}/><path d="M192 402 v-24 l18 -5 v22" fill="none" stroke="#fff" stroke-width="6" stroke-linejoin="round"/><circle cx="187" cy="402" r="6" fill="#fff"/><circle cx="205" cy="396" r="6" fill="#fff"/></g></g>
  ${hand(80, 392)}<g class="gR">${hand(320, 392)}</g>
  <g class="wR"><g class="pen"><path d="M262 330 L296 268 L308 275 L274 336 L260 342Z" fill="#ffd23f" ${O}/><path d="M296 268 l5 -10 12 7 -5 10Z" fill="#ff7d93" ${O}/>${hand(280, 312)}</g></g>
  ${c.prop}`}
  </svg>`;
}
