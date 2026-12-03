/* ---------- Cat v Meg pets: hand-built SVG, no images ---------- */
// Cat's badger outside its sett and Meg's red squirrel on a tree stump, out in the Welsh hills.
// Like the other Habitat sites, each pet starts as an egg, grows through four stages and has five moods.
const Pets = (() => {
  const INK = "#1E1712", PINK = "#EE7A8B", BLUSH = "#F29C9C", TEAR = "#7FC1EE";
  const BDG = { fur: "#A4A8AA", back: "#8F9497", tick: "#80868A", dark: "#27292C", far: "#1B1D1F", white: "#F7F5F0", tail: "#CDD0D0", claw: "#EEE7D8" };
  const SQ = { fur: "#C65A2B", dark: "#933D1B", tuft: "#7A3115", tail: "#B4491F", tailHi: "#E08348", cream: "#F7E8D0", ring: "#F5DFC4", nose: "#4E2A1E", inner: "#E9A27C", egg: "#F4E6CF", speck: "#C65A2B" };
  // Overall size and head-to-body ratio for each stage (0 = egg)
  const STAGE = [null, { s: 0.6, h: 1.3 }, { s: 0.8, h: 1.12 }, { s: 1, h: 1 }, { s: 1.05, h: 1 }];
  const HALF = 240; // each pet gets half of the 480-wide scene
  const still = () => typeof matchMedia === "function" && matchMedia("(prefers-reduced-motion: reduce)").matches;
  const ease = n => Array(n).fill(".45 0 .55 1").join(";");

  function spin(a, b, dur, cx, cy, begin = 0) {
    if (still()) return "";
    return `<animateTransform attributeName="transform" type="rotate" values="${a} ${cx} ${cy};${b} ${cx} ${cy};${a} ${cx} ${cy}" keyTimes="0;.5;1" dur="${dur}s" begin="${begin}s" repeatCount="indefinite" calcMode="spline" keySplines="${ease(2)}"/>`;
  }
  function bob(dy, dur, begin = 0) {
    if (still() || !dy) return "";
    return `<animateTransform attributeName="transform" type="translate" values="0 0;0 ${-dy};0 0" keyTimes="0;.5;1" dur="${dur}s" begin="${begin}s" repeatCount="indefinite" calcMode="spline" keySplines="${ease(2)}"/>`;
  }
  function rise(dur, begin, dist) {
    return `<animateTransform attributeName="transform" type="translate" values="0 0;0 ${-dist}" dur="${dur}s" begin="${begin}s" repeatCount="indefinite"/>` +
      `<animate attributeName="opacity" values="0;1;0" dur="${dur}s" begin="${begin}s" repeatCount="indefinite"/>`;
  }

  /* ---- shared face parts ---- */
  function eyes(mood, pts, r, lid = INK) {
    if (mood === "thriving") return pts.map(([x, y]) => `<path d="M${x - 5} ${y + 1.5}Q${x} ${y - 5} ${x + 5} ${y + 1.5}" fill="none" stroke="${lid}" stroke-width="2.6" stroke-linecap="round"/>`).join("");
    if (mood === "droopy") return pts.map(([x, y]) => `<path d="M${x - 5} ${y}Q${x} ${y + 3.5} ${x + 5} ${y}" fill="none" stroke="${lid}" stroke-width="2.4" stroke-linecap="round"/>`).join("");
    const up = mood === "hungry" ? -1.2 : 0;
    return pts.map(([x, y]) => `<circle cx="${x}" cy="${y + up}" r="${r}" fill="${INK}"/><circle cx="${x + 1.3}" cy="${y + up - 1.4}" r="1.35" fill="#fff"/>`).join("");
  }
  // A badger's eyes sit inside its black stripes, so they get white rims to show up.
  function badgerEyes(mood, pts) {
    if (mood === "thriving" || mood === "droopy") return eyes(mood, pts, 0, "#F4F1EA");
    const up = mood === "hungry" ? -1.1 : mood === "sad" ? 0.7 : 0;
    return pts.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="4.7" fill="#F4F1EA"/><circle cx="${x}" cy="${y + up}" r="2.9" fill="${INK}"/><circle cx="${x + 1}" cy="${y + up - 1.1}" r="1" fill="#fff"/>`).join("");
  }
  const brows = ([l, r], c = INK) => `<path d="M${l[0] - 6} ${l[1] - 6}L${l[0] + 4} ${l[1] - 10}M${r[0] - 4} ${r[1] - 10}L${r[0] + 6} ${r[1] - 6}" stroke="${c}" stroke-width="2" stroke-linecap="round"/>`;
  const blush = ([l, r]) => `<ellipse cx="${l[0]}" cy="${l[1]}" rx="5.5" ry="3.2" fill="${BLUSH}" opacity=".6"/><ellipse cx="${r[0]}" cy="${r[1]}" rx="5.5" ry="3.2" fill="${BLUSH}" opacity=".6"/>`;
  function tear(x, y) {
    const a = still() ? "" : `<animateTransform attributeName="transform" type="translate" values="0 0;0 10" dur="2.2s" repeatCount="indefinite"/><animate attributeName="opacity" values="1;1;0" keyTimes="0;.6;1" dur="2.2s" repeatCount="indefinite"/>`;
    return `<path d="M${x} ${y}c-3 4.5-3.6 7.5 0 7.5c3.6 0 3-3 0-7.5z" fill="${TEAR}">${a}</path>`;
  }
  function mouth(mood, x, y) { // x,y = centre of the mouth line
    switch (mood) {
      case "thriving": return `<path d="M${x - 9.5} ${y - 1}Q${x - 4.75} ${y + 4} ${x} ${y}Q${x + 4.75} ${y + 4} ${x + 9.5} ${y - 1}" fill="none" stroke="${INK}" stroke-width="2" stroke-linecap="round"/><path d="M${x - 3.5} ${y + 1.6}Q${x} ${y + 10} ${x + 3.5} ${y + 1.6}Z" fill="${PINK}"/>`;
      case "happy": return `<path d="M${x - 8.5} ${y - .5}Q${x - 4.25} ${y + 3.5} ${x} ${y + .5}Q${x + 4.25} ${y + 3.5} ${x + 8.5} ${y - .5}" fill="none" stroke="${INK}" stroke-width="2" stroke-linecap="round"/>`;
      case "hungry": return `<ellipse cx="${x}" cy="${y + 3}" rx="2.4" ry="3" fill="${INK}"/>`;
      case "sad": return `<path d="M${x - 6.5} ${y + 5}Q${x} ${y - .5} ${x + 6.5} ${y + 5}" fill="none" stroke="${INK}" stroke-width="2" stroke-linecap="round"/>`;
      default: return `<path d="M${x - 6} ${y + 3.5}Q${x} ${y + 1.5} ${x + 6} ${y + 3.5}" fill="none" stroke="${INK}" stroke-width="2" stroke-linecap="round"/>`;
    }
  }

  /* ---- props ---- */
  const HEART = "M0 4C-7-1-5-8 0-4C5-8 7-1 0 4Z";
  const hazelnut = (x, y, k = 1) => `<g transform="translate(${x} ${y}) scale(${k})"><ellipse cy="1" rx="6.2" ry="6.6" fill="#9B5F2D"/><ellipse cy="-3.8" rx="4.2" ry="1.9" fill="#D9B680"/>` +
    `<path d="M-6.4-3.2L-4.6-8.6-2.2-4.6 0-9.6 2.2-4.6 4.6-8.6 6.4-3.2Z" fill="#83A644"/><ellipse cx="-2.4" cy="1" rx="1.5" ry="2.6" fill="#fff" opacity=".28"/></g>`;
  const worm = (x, y) => `<path d="M${x - 14} ${y + 2}q4.5-8 9 0t9 0t9 0" fill="none" stroke="#E2849A" stroke-width="5" stroke-linecap="round"/><circle cx="${x + 12}" cy="${y + .6}" r="1.1" fill="${INK}"/>`;
  // The Sett boss's miner's helmet, lamp lit
  function helmet() {
    const glow = still() ? "" : `<animate attributeName="opacity" values=".2;.5;.2" dur="2.4s" repeatCount="indefinite"/>`;
    return `<path d="M-25-23C-25-50 25-50 25-23Z" fill="#F2C230"/><path d="M-17-30C-16-37-11-41-5-42.5" stroke="#FFE27A" stroke-width="2.4" fill="none" stroke-linecap="round"/>
      <rect x="-30" y="-26.5" width="60" height="6.5" rx="3.2" fill="#D9A520"/>
      <circle cy="-39" r="10" fill="#FFF3A0" opacity=".35">${glow}</circle>
      <rect x="-6.5" y="-44.5" width="13" height="11" rx="2.6" fill="#55595C"/><circle cy="-39" r="3.8" fill="#FFF7C8"/>`;
  }

  /* ---- where the head ends up, so hearts, z's and thought bubbles follow it ---- */
  function headAt(species, stage, mood) {
    const { s, h } = STAGE[stage];
    const [ax, ay, nx, ny, hx, hy] = species === "badger" ? [122, 180, 160, 140, 170, 126] : [120, 159, 120, 116, 120, 95];
    const dy = (species === "badger" ? { sad: 5, droopy: 14 } : { sad: 2, droopy: 6 })[mood] || 0;
    const x = nx + (hx - nx) * h, y = ny + (hy - ny) * h + dy;
    return [ax + (x - ax) * s, ay + (y - ay) * s, s * h];
  }

  function overlays(species, stage, mood) {
    const [x, y, k] = headAt(species, stage, mood), bdg = species === "badger";
    const at = (dx, dy) => [x + dx * k, y + dy * k];
    if (mood === "thriving") {
      const spots = bdg ? [[-24, -40, 0], [30, -44, .8], [4, -60, 1.6]] : [[-32, -30, 0], [32, -46, .8], [-6, -70, 1.6]];
      return spots.map(([dx, dy, d]) => { const [hx, hy] = at(dx, dy);
        return `<g transform="translate(${hx.toFixed(1)} ${hy.toFixed(1)}) scale(1.2)"><path d="${HEART}" fill="${PINK}" opacity="${still() ? .9 : 0}">${still() ? "" : rise(2.4, d, 16)}</path></g>`; }).join("");
    }
    if (mood === "droopy") {
      const [zx, zy] = at(bdg ? 28 : 24, -34);
      return [[0, 0, 10, 0], [7, -9, 13, 1], [15, -20, 16, 2]].map(([dx, dy, size, d]) =>
        `<text x="${(zx + dx).toFixed(1)}" y="${(zy + dy).toFixed(1)}" font-size="${size}" font-weight="700" fill="#8EA1B0" opacity="${still() ? .9 : 0}" style="font-family:inherit">z${still() ? "" : rise(3, d, 10)}</text>`).join("");
    }
    if (mood === "hungry") {
      // A thought bubble: the badger dreams of worms, the squirrel of hazelnuts.
      const side = bdg ? 1 : -1;
      const [c1x, c1y] = at(30 * side, -30), [c2x, c2y] = at(42 * side, -42);
      const bx = bdg ? Math.min(c2x + 32, 208) : Math.max(c2x - 32, 34), by = Math.max(c2y - 24, 34);
      const icon = bdg ? worm(bx, by) : hazelnut(bx, by, 1.25);
      return `<g><g>${bob(2, 2.6)}<circle cx="${c1x.toFixed(1)}" cy="${c1y.toFixed(1)}" r="3" fill="#fff" stroke="#C9D2D6" stroke-width="1.5"/><circle cx="${c2x.toFixed(1)}" cy="${c2y.toFixed(1)}" r="4.6" fill="#fff" stroke="#C9D2D6" stroke-width="1.5"/>` +
        `<ellipse cx="${bx.toFixed(1)}" cy="${by.toFixed(1)}" rx="28" ry="19" fill="#fff" stroke="#C9D2D6" stroke-width="1.5"/>${icon}</g></g>`;
    }
    return "";
  }

  /* ---- scenery ---- */
  function sheep(x, y, s) {
    return `<g transform="translate(${x} ${y}) scale(${s})"><g fill="#2A2A2A"><rect x="-6" y="2" width="2.2" height="7" rx="1"/><rect x="3" y="2" width="2.2" height="7" rx="1"/></g>
      <g fill="#FAFAF5"><circle cx="-5" cy="0" r="5"/><circle cx="0" cy="-2" r="5.5"/><circle cx="5" cy="0" r="5"/><circle cx="0" cy="2" r="5"/></g>
      <ellipse cx="9.5" cy="-1" rx="3.2" ry="4" fill="#2A2A2A"/></g>`;
  }
  // Y Ddraig Goch, flying past every so often
  function dragon() {
    const R = "#C8102E";
    const flap = still() ? "" : `<animateTransform attributeName="transform" type="rotate" values="0 -2 -3;48 -2 -3;0 -2 -3" dur=".7s" repeatCount="indefinite"/>`;
    return `<path d="M-12 1C-20 2-25 8-33 6C-37 5-39 2-41 3" fill="none" stroke="${R}" stroke-width="3.2" stroke-linecap="round"/><path d="M-40 3L-47-1L-45 6Z" fill="${R}"/>
      <ellipse cx="0" cy="0" rx="13" ry="5.6" fill="${R}"/>
      <path d="M8-3C12-7 14-11 18.5-11.5C22.5-12 26-9.5 27.5-7L22.5-5.6C20-4.6 17-2 13.5 2.5Z" fill="${R}"/>
      <path d="M17.5-11L14-16L19.5-12.5Z" fill="${R}"/><circle cx="21.2" cy="-9" r="1.1" fill="#FFE7A3"/>
      <path d="M-6 4.5L-8.5 10M4 4.5L6.5 10" stroke="${R}" stroke-width="2.6" stroke-linecap="round"/>
      <path d="M-9-4.5L-7-8.5L-5-5ZM-3-5.4L-1-9.2L1-5.6Z" fill="${R}"/>
      <path d="M-7-2C-9-13-3-22 6-25C4-19 8-16.5 10.5-19.5C9.5-13.5 12.5-11.5 15-13.5C12-7.5 6-3.5 1-1.5Z" fill="#A50D26">${flap}</path>`;
  }
  function flight() {
    if (still()) return `<g transform="translate(232 30) scale(.8)">${dragon()}</g>`;
    return `<g><animateTransform attributeName="transform" type="translate" values="-70 52;560 30;560 30" keyTimes="0;.62;1" dur="21s" repeatCount="indefinite"/>
      <g>${bob(4, 1.4)}<g transform="scale(.8)">${dragon()}</g></g></g>`;
  }
  function daffodil(x, h, k, base = 184) {
    const top = base - h;
    const petals = [0, 60, 120, 180, 240, 300].map(a => `<ellipse cx="${x}" cy="${top - 4.2}" rx="2.4" ry="4.4" fill="#F7D23E" transform="rotate(${a} ${x} ${top})"/>`).join("");
    return `<g>${spin(-4, 4, 3 + k * .4, x, base, -k * .7)}<path d="M${x} ${base}Q${x - 2} ${base - h / 2} ${x} ${top}" fill="none" stroke="#4E8A3A" stroke-width="2"/>
      <path d="M${x} ${base}Q${x + 7} ${base - h * .45} ${x + 4} ${base - h * .75}" fill="none" stroke="#5E9A45" stroke-width="2.2"/>${petals}<circle cx="${x}" cy="${top}" r="3" fill="#F29A1F"/></g>`;
  }
  const backdrop = () => `<path class="hill-far" d="M-4 124C40 102 110 100 170 114C226 127 272 98 340 100C398 102 440 120 484 110V204H-4Z"/>${sheep(66, 103, .7)}${sheep(292, 99, .62)}`;
  const ground = () => `<path class="hill" d="M-4 176C80 170 170 174 250 172C330 170 410 168 484 174V204H-4Z"/>`;
  // The badger's side: an earth bank with the way into the sett
  function sett() {
    const tuft = (x, y) => `<path d="M${x} ${y}l-3-7M${x} ${y}l.5-9M${x} ${y}l4-6.5"/>`;
    return `<path class="earth" d="M-4 176C-6 146 12 124 42 121C70 118 90 138 97 176Z"/>
      <path class="hole" d="M20 176C20 154 30 143 43 143C56 143 66 154 66 176Z"/>
      <g class="tuft" stroke-width="2" stroke-linecap="round" fill="none">${tuft(8, 139)}${tuft(42, 122)}${tuft(77, 134)}</g>`;
  }
  // The squirrel's side: a Scots pine, orange-barked, with a branch reaching in
  function woods() {
    return `<path class="bark" d="M199 186C204 140 206 90 205 0H224C223 90 225 140 231 186Z"/>
      <path d="M211 176C213 140 214 100 213 30" stroke="#000" stroke-opacity=".12" stroke-width="3" fill="none"/>
      <path class="bark" d="M206 71C192 65 178 62 160 55L162 51C180 57 194 59 207 64Z"/>
      <g class="pine"><ellipse cx="216" cy="20" rx="36" ry="14"/><ellipse cx="240" cy="40" rx="18" ry="9"/><ellipse cx="163" cy="50" rx="20" ry="8.5"/><ellipse cx="190" cy="31" rx="22" ry="9"/></g>`;
  }
  const stump = () => `<path d="M90 186C95 179 96 170 97 160H143C144 170 145 179 150 186Z" fill="#8A5A34"/>
    <ellipse cx="120" cy="160" rx="23" ry="5.5" fill="#D8B27C"/>
    <g fill="none" stroke="#B48852" stroke-width="1.1"><ellipse cx="120" cy="160" rx="15" ry="3.4"/><ellipse cx="120" cy="160" rx="7" ry="1.5"/></g>
    <path d="M104 168v11M114 167v13M127 167v13M137 168v11" stroke="#5E3B20" stroke-opacity=".5" stroke-width="1.6" stroke-linecap="round"/>`;

  /* ---- the egg: badger-striped by the sett, russet and speckled on the stump ---- */
  const EGG = "M0-76C23-76 32-40 30-26C28-10 15 0 0 0C-15 0-28-10-30-26C-32-40-23-76 0-76Z";
  function egg(species, p) {
    const bdg = species === "badger", k = bdg ? .9 : .74;
    const marks = bdg
      ? `<path d="M-15-80C-11-56-10-30-13 4H-5C-3-30-4-56-8-80Z" fill="${BDG.dark}"/><path d="M15-80C11-56 10-30 13 4H5C3-30 4-56 8-80Z" fill="${BDG.dark}"/><g fill="#B9BCBE"><circle cx="-23" cy="-30" r="2.2"/><circle cx="22" cy="-46" r="1.8"/><circle cx="0" cy="-16" r="1.6"/></g>`
      : `<g fill="${SQ.speck}"><circle cx="-12" cy="-52" r="3"/><circle cx="8" cy="-60" r="2.4"/><circle cx="16" cy="-36" r="3.2"/><circle cx="-8" cy="-22" r="2.6"/><circle cx="7" cy="-12" r="3"/><circle cx="-20" cy="-34" r="2"/><circle cx="1" cy="-37" r="2"/><circle cx="-2" cy="-66" r="1.6"/><circle cx="20" cy="-18" r="1.8"/></g>`;
    const crack1 = p > 0.3 ? `<path d="M-17-58l7 6-4 6 8 5" fill="none" stroke="${INK}" stroke-width="1.8" stroke-linejoin="round"/>` : "";
    const crack2 = p > 0.65 ? `<path d="M20-44l-7 5 6 5-7 7" fill="none" stroke="${INK}" stroke-width="1.8" stroke-linejoin="round"/>` : "";
    // Badgers drag bedding into the sett; squirrels build a drey of twigs.
    const bed = bdg
      ? `<ellipse cy="1" rx="40" ry="8" fill="#B89A4E"/><path d="M-36-1q18 8 36 2t36-2M-30 4q15-6 30 0t30 0" fill="none" stroke="#8C7330" stroke-width="1.6"/>`
      : `<ellipse rx="31" ry="8" fill="#7A5230"/><path d="M-29-2l18 5M-18-6l22 8M2-6l25 7M-25 4l21-6M8 5l21-8" stroke="#5A3A1E" stroke-width="2.2" stroke-linecap="round"/>`;
    return `<g transform="translate(120 ${bdg ? 180 : 159}) scale(${k})"><ellipse cy="5" rx="46" ry="5" fill="#000" opacity=".12"/>${bed}
      <g>${spin(-4, 4, p > 0.65 ? .9 : 1.8, 0, 0)}<clipPath id="egg-${species}"><path d="${EGG}"/></clipPath><path d="${EGG}" fill="${bdg ? "#F2EFE8" : SQ.egg}"/>
      <g clip-path="url(#egg-${species})">${marks}<ellipse cx="-12" cy="-54" rx="6" ry="10" fill="#fff" opacity=".3" transform="rotate(20 -12 -54)"/></g>${crack1}${crack2}</g></g>`;
  }

  /* ---- European badger, side on, face turned to say hello ---- */
  const BODY = "M158 134C146 120 112 112 86 117C62 122 50 140 54 156C57 168 70 172 88 172L140 172C156 172 166 164 166 150C166 143 163 138 158 134Z";
  const HEAD = "M0-30C19-30 30-21 29-6C28 8 17 22 9 29C4 32.5-4 32.5-9 29C-17 22-28 8-29-6C-30-21-19-30 0-30Z";
  function badger(stage, mood) {
    const { s, h } = STAGE[stage];
    const sink = { sad: 2, droopy: 8 }[mood] || 0; // droopy: lying down
    const drop = { sad: 3, droopy: 6 }[mood] || 0, tilt = { hungry: 6, droopy: 10 }[mood] || 0;
    const hop = { thriving: [7, .7], happy: [2.5, 1.6] }[mood] || [0, 1];
    const wag = { thriving: [-18, 18, .35], happy: [-10, 10, .9] }[mood];
    // Legs go shorter as the body sinks, so the feet stay on the ground.
    const leg = (x, w, c) => `<rect x="${x}" y="${156 + sink}" width="${w}" height="${24 - sink}" rx="${w / 2}" fill="${c}"/>`;
    const legs = leg(87, 13, BDG.far) + leg(127, 13, BDG.far) + leg(70, 15, BDG.dark) + leg(145, 15, BDG.dark) +
      `<g fill="${BDG.dark}"><ellipse cx="77.5" cy="179" rx="9.5" ry="3.6"/><ellipse cx="153.5" cy="179" rx="9.5" ry="3.6"/></g>` +
      `<path d="M159 177.4l5 .4M159.6 179.4l5 .9M159 181.3l4.6 1.4" stroke="${BDG.claw}" stroke-width="1.3" stroke-linecap="round"/>`;
    const tail = `<g>${wag ? spin(wag[0], wag[1], wag[2], 58, 146) : ""}<ellipse cx="50" cy="141" rx="11" ry="6.5" transform="rotate(-28 50 141)" fill="${BDG.tail}"/></g>`;
    const body = `<path d="${BODY}" fill="${BDG.fur}"/><clipPath id="bdg-body"><path d="${BODY}"/></clipPath>
      <g clip-path="url(#bdg-body)"><ellipse cx="104" cy="116" rx="62" ry="13" fill="${BDG.back}"/><ellipse cx="112" cy="177" rx="66" ry="13" fill="${BDG.dark}"/></g>
      <path d="M78 130l4-5M93 125l4-5M109 123l4-5M125 125l4-5M140 130l4-5M84 143l4-5M100 139l4-5M116 140l4-5M132 144l4-5M70 141l4-5" fill="none" stroke="${BDG.tick}" stroke-width="1.6" stroke-linecap="round"/>`;
    // The stripes run from the nose, over each eye and back over the ears.
    const stripe = k => `<path d="M${-4.5 * k} 12C${-6.5 * k} 4 ${-7.5 * k}-4 ${-7.8 * k}-12C${-8 * k}-22 ${-8.5 * k}-30 ${-9 * k}-40L${-34 * k}-40C${-30 * k}-22 ${-24 * k}-6 ${-14 * k} 6C${-11 * k} 10 ${-8 * k} 13 ${-4.5 * k} 12Z" fill="${BDG.dark}"/>`;
    const ear = k => `<g transform="translate(${24 * k} -21)"><ellipse rx="8.2" ry="7.6" fill="${BDG.white}"/><ellipse cx="${-.9 * k}" cy="1.4" rx="5.6" ry="5.2" fill="${BDG.dark}"/></g>`;
    const E = [[-14, -5], [14, -5]];
    const face = badgerEyes(mood, E) + (mood === "sad" ? brows(E, "#D3D6D8") + tear(-15, 1) : "") +
      (mood === "thriving" || mood === "happy" ? blush([[-19, 12], [19, 12]]) : "") +
      `<ellipse cy="15" rx="6.4" ry="4.4" fill="#151617"/><ellipse cx="-1.8" cy="13.8" rx="1.8" ry="1" fill="#fff" opacity=".6"/>` + mouth(mood, 0, 22);
    const hat = stage === 1
      ? `<path d="M-15-25C-15-46 15-46 15-25L10-29.5 5-24.5 0-29.5-5-24.5-10-29.5Z" fill="#F2EFE8" stroke="#CFCBC2" stroke-width="1"/><path d="M-6-41C-6.6-36-6.8-31-6.4-28M6-41C6.6-36 6.8-31 6.4-28" stroke="${BDG.dark}" stroke-width="3" stroke-linecap="round" fill="none"/>`
      : stage === 4 ? helmet() : "";
    const head = `<g transform="translate(0 ${sink + drop}) rotate(${tilt} 160 140)"><g transform="translate(160 140) scale(${h}) translate(-160 -140)"><g transform="translate(170 126)">
      ${ear(-1)}${ear(1)}<path d="${HEAD}" fill="${BDG.white}"/><clipPath id="bdg-head"><path d="${HEAD}"/></clipPath>
      <g clip-path="url(#bdg-head)">${stripe(1)}${stripe(-1)}</g>${face}${hat}</g></g></g>`;
    const dance = mood === "thriving" ? spin(-3, 3, 1.4, 122, 180) : ""; // the badger war dance
    return `<g transform="translate(122 180) scale(${s}) translate(-122 -180)">
      <ellipse cx="114" cy="180" rx="64" ry="6" fill="#000" opacity=".14"/>
      <g>${dance}<g>${bob(hop[0], hop[1])}${legs}<g transform="translate(0 ${sink})">${tail}${body}</g>${head}</g></g></g>`;
  }

  /* ---- Red squirrel, sitting up on the stump ---- */
  // The tail is a run of overlapping puffs along a curve: thin at the base, fullest near the end,
  // which gives it a fluffy edge. Usually it curls up behind; when droopy it flops off the stump.
  function spine(segs) {
    const at = ([a, b, c, d], t) => [0, 1].map(i => (1 - t) ** 3 * a[i] + 3 * (1 - t) ** 2 * t * b[i] + 3 * (1 - t) * t * t * c[i] + t ** 3 * d[i]);
    const pts = [];
    segs.forEach((seg, n) => { for (let j = n ? 1 : 0; j <= 9; j++) pts.push(at(seg, j / 9)); });
    const r = u => u < .35 ? 6 + u / .35 * 7.5 : u < .8 ? 13.5 + (u - .35) / .45 * 3 : 16.5 - (u - .8) / .2 * 4;
    return pts.map(([x, y], i) => [x, y, r(i / (pts.length - 1))]);
  }
  const TAIL = spine([[[128, 155], [158, 158], [171, 132], [161, 108]], [[161, 108], [153, 88], [157, 66], [177, 61]]]);
  const LIMP = spine([[[128, 155], [146, 151], [160, 154], [166, 166]], [[166, 166], [170, 177], [182, 183], [198, 181]]]);
  const puffs = (pts, k, dx = 0) => pts.map(([x, y, r]) => `<circle cx="${(x + dx).toFixed(1)}" cy="${y.toFixed(1)}" r="${(r * k).toFixed(1)}"/>`).join("");
  function squirrel(stage, mood) {
    const { s, h } = STAGE[stage];
    const holding = mood === "thriving" || mood === "happy";
    const drop = { sad: 2, droopy: 6 }[mood] || 0, tilt = { hungry: -7, droopy: 12 }[mood] || 0;
    const hop = { thriving: [6, .6], happy: [2, 1.8] }[mood] || [0, 1];
    const rest = { hungry: 6, sad: 22 }[mood] || 0;
    const swish = { thriving: [-9, 7, .9], happy: [-4, 4, 2.2] }[mood];
    const flop = { sad: 10, droopy: 16 }[mood] || 0;
    const curve = mood === "droopy" ? LIMP : TAIL;
    const tail = `<g transform="rotate(${rest} 130 156)"><g>${swish ? spin(swish[0], swish[1], swish[2], 130, 156) : ""}
      <g fill="${SQ.tail}">${puffs(curve, 1)}</g><g fill="${SQ.tailHi}" opacity=".45">${puffs(curve, .48, -2.5)}</g></g></g>`;
    const body = `<ellipse cx="120" cy="134" rx="20" ry="25" fill="${SQ.fur}"/><ellipse cx="120" cy="139" rx="12.5" ry="18" fill="${SQ.cream}"/>
      <g fill="${SQ.fur}"><ellipse cx="104" cy="149" rx="12.5" ry="10.5"/><ellipse cx="136" cy="149" rx="12.5" ry="10.5"/></g>
      <g fill="${SQ.dark}"><ellipse cx="102" cy="157.5" rx="10.5" ry="3.8"/><ellipse cx="138" cy="157.5" rx="10.5" ry="3.8"/></g>`;
    // The Branch manager wears a tie.
    const tie = stage === 4 ? `<path d="M116.4 115.5H123.6L122.3 120.5H117.7Z" fill="#26406E"/><path d="M117.7 120.5L115.6 131.5L120 136L124.4 131.5L122.3 120.5Z" fill="#33558F"/>` +
      `<path d="M116.9 125.5L123.4 123.2M116.2 130.2L124 127.6" stroke="#A9C0E6" stroke-width="1.1"/>` : "";
    const arms = holding
      ? `<path d="M105.5 121Q105 131 113.5 134M134.5 121Q135 131 126.5 134" fill="none" stroke="${SQ.fur}" stroke-width="6.5" stroke-linecap="round"/>${hazelnut(120, 134)}` +
        `<g fill="${SQ.dark}"><ellipse cx="113.6" cy="134.4" rx="3.6" ry="3.1"/><ellipse cx="126.4" cy="134.4" rx="3.6" ry="3.1"/></g>`
      : `<path d="M105.5 121Q106 131 116.5 132M134.5 121Q134 131 123.5 132" fill="none" stroke="${SQ.fur}" stroke-width="6.5" stroke-linecap="round"/>` +
        `<g fill="${SQ.dark}"><ellipse cx="117.3" cy="132" rx="3.6" ry="3.1"/><ellipse cx="122.7" cy="132" rx="3.6" ry="3.1"/></g>`;
    // Pointed ears topped with the red squirrel's tassel tufts. k = 1 for the left ear, -1 mirrors it.
    const ear = k => { const x = v => 120 + (v - 120) * k;
      return `<g transform="rotate(${-flop * k} ${x(107)} 80)"><path d="M${x(103)} 84C${x(99)} 73 ${x(98.5)} 63 ${x(101)} 55C${x(107.5)} 61 ${x(113)} 70 ${x(114.5)} 79Z" fill="${SQ.fur}"/>
        <path d="M${x(105)} 80C${x(102.6)} 72 ${x(102.4)} 66 ${x(103.6)} 61C${x(107)} 66 ${x(110)} 71 ${x(111)} 77Z" fill="${SQ.inner}"/>
        <path d="M${x(98.2)} 65C${x(96.2)} 56 ${x(95.6)} 47 ${x(98.4)} 36C${x(102.6)} 44 ${x(107)} 52 ${x(106.6)} 62C${x(104)} 59 ${x(100.8)} 60 ${x(98.2)} 65Z" fill="${SQ.tuft}"/></g>`; };
    const E = [[111, 92], [129, 92]];
    const face = `<g fill="${SQ.ring}"><ellipse cx="111" cy="92" rx="5.8" ry="5.6"/><ellipse cx="129" cy="92" rx="5.8" ry="5.6"/></g>` +
      eyes(mood, E, 3.5) + (mood === "sad" ? brows(E) + tear(109, 98) : "") +
      (mood === "thriving" || mood === "happy" ? blush([[103.5, 103], [136.5, 103]]) : "") +
      `<path d="M116.6 99.4Q120 97.6 123.4 99.4Q121.5 102.8 120 102.8Q118.5 102.8 116.6 99.4Z" fill="${SQ.nose}"/>` + mouth(mood, 120, 106) +
      `<path d="M109.5 103.5L97.5 101M109.5 106.5L97.5 108M130.5 103.5L142.5 101M130.5 106.5L142.5 108" stroke="#7A3A1E" stroke-width="1" stroke-linecap="round" opacity=".5"/>`;
    const hat = stage === 1 ? `<path d="M105 79C105 61 135 61 135 79L130 74.5 125 79.5 120 74.5 115 79.5 110 74.5Z" fill="${SQ.egg}" stroke="#C9AE88" stroke-width="1"/>` +
      `<g fill="${SQ.speck}"><circle cx="113" cy="69" r="1.8"/><circle cx="124" cy="66" r="1.5"/><circle cx="129" cy="72" r="1.3"/><circle cx="118" cy="74" r="1.1"/></g>` : "";
    const head = `<g transform="translate(0 ${drop}) rotate(${tilt} 120 116)"><g transform="translate(120 116) scale(${h}) translate(-120 -116)">
      ${ear(1)}${ear(-1)}<circle cx="120" cy="95" r="21" fill="${SQ.fur}"/><ellipse cx="120" cy="106" rx="10.5" ry="7.2" fill="${SQ.cream}"/>${face}${hat}</g></g>`;
    return `<g transform="translate(120 159) scale(${s}) translate(-120 -159)"><ellipse cx="120" cy="159.5" rx="24" ry="3.5" fill="#000" opacity=".14"/>
      <g>${bob(hop[0], hop[1])}${tail}${body}${tie}${arms}${head}</g></g>`;
  }

  /* ---- the whole scene. pets = [{ species, stage, mood, progress }], left half then right ---- */
  function scene(pets, label) {
    const half = (i, inner) => `<g${i ? ` transform="translate(${HALF} 0)"` : ""}>${inner}</g>`;
    const behind = pets.map((p, i) => half(i, p.species === "badger" ? sett() : woods())).join("");
    const props = pets.map((p, i) => p.species === "squirrel" ? half(i, stump()) : "").join("");
    const animals = pets.map((p, i) => {
      const art = p.stage === 0 ? egg(p.species, p.progress || 0) : p.species === "badger" ? badger(p.stage, p.mood) : squirrel(p.stage, p.mood);
      const fade = p.stage && (p.mood === "sad" || p.mood === "droopy") ? ` filter="url(#fx-${p.mood})"` : "";
      return half(i, `<g${fade}>${art}</g>${p.stage ? overlays(p.species, p.stage, p.mood) : ""}`);
    }).join("");
    const flowers = [[214, 22, 0], [226, 17, 1], [256, 20, 2]].map(([x, h, k]) => daffodil(x, h, k)).join("");
    const fx = `<filter id="fx-sad"><feColorMatrix type="saturate" values=".75"/></filter><filter id="fx-droopy"><feColorMatrix type="saturate" values=".4"/></filter>`;
    return `<svg viewBox="0 10 480 190" role="img" aria-label="${label}"><defs>${fx}</defs>${backdrop()}${flight()}${behind}${ground()}${props}${flowers}${animals}</svg>`;
  }
  return { scene };
})();
