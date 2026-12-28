{
  const esc = s => s.replace(/[&<>"]/g, c => `&#${c.charCodeAt(0)};`);
  const I = "#3d0a24", eye = (x, d) => `<path d="${d}" transform="translate(${x} 178)" fill="none" stroke="${I}" stroke-width="6" stroke-linecap="round"/>`;
  const both = d => eye(125, d) + eye(175, d);
  const dots = r => `<circle cx="125" cy="178" r="${r}" fill="${I}"/><circle cx="175" cy="178" r="${r}" fill="${I}"/>`;
  const line = d => `<path d="${d}" fill="none" stroke="${I}" stroke-width="6" stroke-linecap="round"/>`;
  const FACES = {
    happy: both("M-9 4Q0-10 9 4") + `<path d="M134 194h32q-2 24-16 24t-16-24z" fill="${I}"/>`,
    cry: both("M-9-3Q0 9 9-3") + line("M136 212q14-16 28 0") + `<path d="M116 190h16v44q-8 10-16 0zM168 190h16v44q-8 10-16 0z" fill="#8fdcff"/>`,
    shock: dots(9) + `<circle cx="128" cy="175" r="3" fill="#fff"/><circle cx="178" cy="175" r="3" fill="#fff"/><ellipse cx="150" cy="212" rx="10" ry="14" fill="${I}"/>`,
    smug: both("M-11 0H11") + `<circle cx="129" cy="183" r="5" fill="${I}"/><circle cx="179" cy="183" r="5" fill="${I}"/>` + line("M136 208q18 8 28-8"),
    dead: both("M-8-8L8 8M8-8L-8 8") + line("M134 210h32"),
  };
  const draw = m => {
    // long captions get squeezed to fit the picture
    const t = (s, y) => `<text x="150" y="${y}" text-anchor="middle" font-family="'Dela Gothic One',Impact,sans-serif" font-size="${Math.min(30, 400 / s.length)}" fill="#fff" stroke="${I}" stroke-width="7" paint-order="stroke" stroke-linejoin="round">${esc(s)}</text>`;
    const rays = [...Array(12)].map((_, i) => `<path d="M150 170L110-140h80z" fill="#ff7ba1" transform="rotate(${i * 30} 150 170)"/>`).join("");
    return `<svg viewBox="0 0 300 300" role="img" aria-label="${esc(`Meme of a perfume bottle: ${m.top} ${m.bottom}`)}">${rays}
      <rect x="128" y="66" width="44" height="34" rx="6" fill="${I}"/><rect x="118" y="98" width="64" height="16" rx="5" fill="#ffd84d"/>
      <rect x="82" y="112" width="136" height="138" rx="34" fill="#fff0a3"/><path d="M190 112q28 4 28 34v70q0 34-34 34h-18q34-10 34-50z" fill="#ffd84d"/>
      <circle cx="104" cy="200" r="10" fill="#ff9dbb"/><circle cx="196" cy="200" r="10" fill="#ff9dbb"/>${FACES[m.face]}${t(m.top, 46)}${t(m.bottom, 284)}</svg>`;
  };
  const meme = m => {
    const f = document.createElement("figure");
    f.className = "meme";
    f.style.rotate = (Math.random() * 8 - 4).toFixed(1) + "deg";
    if (m.img) { const i = new Image(); i.src = m.img; i.alt = m.alt || "Meme"; f.append(i); }
    else f.innerHTML = draw(m);
    return f;
  };
  const shuffle = a => { a = [...a]; for (let i = a.length; i > 1;) { const j = Math.random() * i-- | 0; [a[i], a[j]] = [a[j], a[i]]; } return a; };
  let deck = [];
  const next = () => (deck.length || (deck = shuffle(MEMES)), deck.pop());

  document.querySelectorAll("[data-meme]").forEach(e => e.append(meme(next())));
  const cards = [...document.querySelectorAll(".grid .card")];           // projects: 3 random gaps
  shuffle(cards).slice(0, 3).forEach(c => c.after(meme(next())));
  const entries = [...document.querySelectorAll(".entry")];              // journal: about half the entries
  shuffle(entries).slice(0, Math.ceil(entries.length / 2)).forEach(e => e.append(meme(next())));

  // home: spritz a bottle, get a meme
  document.querySelectorAll(".shelf button").forEach(b => b.onclick = () => {
    document.querySelector(".pop")?.remove();
    const f = meme(next()), x = document.createElement("button");
    f.classList.add("pop"); f.setAttribute("role", "status");
    x.textContent = "×"; x.setAttribute("aria-label", "Close meme");
    x.onclick = () => { f.remove(); b.focus(); };
    f.append(x); document.body.append(f);
  });
}
