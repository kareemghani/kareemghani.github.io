{
  const meme = (m, caption) => {
    const f = document.createElement("figure");
    f.className = "meme";
    f.style.rotate = (Math.random() * 8 - 4).toFixed(1) + "deg";
    const i = new Image(); i.src = m.img; i.alt = m.alt || "Meme"; f.append(i);
    if (caption) { const c = document.createElement("figcaption"); c.textContent = caption; f.append(c); }
    return f;
  };
  const random = () => MEMES[Math.random() * MEMES.length | 0];
  const find = (img, alt) => MEMES.find(m => m.img === img) || { img, alt };

  document.querySelectorAll("[data-meme]").forEach(e => {
    const d = e.dataset;
    e.append(meme(d.meme ? find(d.meme, d.alt || d.caption) : random(), d.caption));
  });

  // home: a puff of mist out of the nozzle
  const spray = b => {
    if (matchMedia("(prefers-reduced-motion:reduce)").matches) return;
    const n = b.querySelector(".noz").getBoundingClientRect(), box = b.getBoundingClientRect();
    const x = n.x + n.width / 2, y = n.y + n.height / 2, way = x > box.x + box.width / 2 ? 1 : -1;
    for (let i = 0; i < 26; i++) {
      const p = document.createElement("i"), far = 30 + Math.random() * 100, size = 4 + Math.random() * 10;
      p.className = "mist";
      p.style.cssText = `left:${x}px;top:${y}px;width:${size}px;height:${size}px;background:${i % 3 ? b.dataset.mist : "#fff"};--x:${way * far}px;--y:${(Math.random() - 0.6) * far * 0.8}px;animation-delay:${Math.random() * 0.25}s`;
      document.body.append(p);
      setTimeout(() => p.remove(), 1400);
    }
  };

  // home: spray a perfume, get its picture
  document.querySelectorAll(".shelf button").forEach(b => b.onclick = () => {
    document.querySelector(".pop")?.remove();
    spray(b);
    const f = meme(find(b.dataset.pic, b.dataset.says), b.dataset.says), x = document.createElement("button");
    f.classList.add("pop"); f.setAttribute("role", "status");
    x.textContent = "×"; x.setAttribute("aria-label", "Close picture");
    x.onclick = () => { f.remove(); b.focus(); };
    f.append(x); document.body.append(f);
  });
}
