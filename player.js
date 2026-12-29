/* Music player. To add a song, put the file in music/ and add a line here. They play in this order, then start again. */
const SONGS = [
  { file: "music/RESCENE(리센느) - LOVE ATTACK 8Bit Mix.mp3", title: "RESCENE - LOVE ATTACK" },
  { file: "music/RESCENE (리센느) ‘Deja Vu’ 8-Bit Style 🎮.mp3", title: "RESCENE - Deja Vu" },
];
const START_VOLUME = 10; // out of 100
{
  const store = { get: k => { try { return sessionStorage.getItem(k); } catch { return null; } }, set: (k, v) => { try { sessionStorage.setItem(k, v); } catch {} } };
  const box = document.createElement("section");
  box.className = "player"; box.setAttribute("aria-label", "Music player");
  // the wing, one letter per pixel: o outline, # feather, + shadow
  const WING = ["..........ooo.", "........oo##o.", "......oo####o.", "....oo#####o..", "..oo######+oo.", "oo#######+##o.", "o#####+++###o.", "o####+#####o..", "o###+####oo...", ".o#+####o.....", "..o##ooo......", "...oo........."];
  const INK = { o: "#8fa0d8", "#": "#fff", "+": "#c9d2ee" };
  const wing = side => `<svg class="wing ${side}" viewBox="0 0 14 12" aria-hidden="true">${WING.map((row, y) => [...row].map((k, x) => INK[k] ? `<path fill="${INK[k]}" d="M${x} ${y}h1v1h-1z"/>` : "").join("")).join("")}</svg>`;
  box.innerHTML = wing("l") + wing("r") + `<div class="top"><svg viewBox="0 0 48 48" aria-hidden="true"><path fill="#a3182c" d="M0 0h48v48H0z"/><path fill="#5d6b9e" d="M19 6h10v7H19z"/><path fill="#ffd84d" d="M16 13h16v4H16z"/><path fill="#fff0a3" d="M11 17h26v25H11z"/><path fill="#12172e" d="M17 26h4v4h-4zM27 26h4v4h-4zM20 34h8v3h-8z"/></svg>
      <div class="name"><b></b><span role="status"></span></div><button type="button" class="skip prev" aria-label="Previous song"><svg viewBox="0 0 8 8" aria-hidden="true"><path fill="currentColor" d="M0 1h2v6H0zM7 1h1v6H7V6H5V5H3V3h2V2h2z"/></svg></button><button type="button" class="main"></button><button type="button" class="skip next" aria-label="Next song"><svg viewBox="0 0 8 8" aria-hidden="true"><path fill="currentColor" d="M6 1h2v6H6zM0 1h1v1h2v1h2v2H3v1H1v1H0z"/></svg></button></div>
    <div class="bars"><div class="seek"><time>0:00</time><input type="range" min="0" max="1" step="1" value="0" aria-label="Position in the song"><time>0:00</time></div>
    <label class="vol"><i>Volume</i><svg viewBox="0 0 8 8" aria-hidden="true"><path fill="#e6eaf7" d="M0 3h2V2h1V1h1v6H3V6H2V5H0zM5 3h1v2H5zM7 1h1v6H7z"/></svg><input type="range" min="0" max="100" aria-label="Music and click volume"><output></output></label></div>`;
  document.body.append(box);
  const $ = s => box.querySelector(s), btn = $(".main"), vol = $(".vol input"), seek = $(".seek input");

  const audio = new Audio();
  audio.preload = "metadata"; 
  let song = (+store.get("song") || 0) % SONGS.length, at = +store.get("time");
  const load = () => { $("b").textContent = SONGS[song].title; audio.src = encodeURI(SONGS[song].file); store.set("song", song); };
  load();
  audio.volume = START_VOLUME / 100;
  let ctx, gain, state; // state: "on", "off", or "waiting" for the visitor's first click

  const LOCAL = location.protocol === "file:";
  // iPhones ignore audio.volume, so loudness goes through a gain node (the song can't when opened as a local file)
  const setVolume = () => {
    const v = vol.value / 100;
    $("output").textContent = vol.value + "/100";
    if (gain) gain.gain.value = v;
    if (!gain || LOCAL) audio.volume = v;
  };
  const wake = () => {
    if (!ctx) {
      ctx = new AudioContext(); gain = ctx.createGain(); gain.connect(ctx.destination);
      setVolume();
      if (!LOCAL) { audio.volume = 1; ctx.createMediaElementSource(audio).connect(gain); }
    }
    ctx.resume().catch(() => {});
  };
  const show = s => {
    state = s;
    box.classList.toggle("playing", s === "on");
    $("[role=status]").textContent = { on: "Music's on. Want to pause it?", off: "Music's off. Want to play it?", waiting: "Music starts on your first click. Rather not?" }[s];
    btn.textContent = { on: "❚❚ Pause", off: "► Play", waiting: "Keep it off" }[s];
  };
  const start = async () => {
    wake();
    await audio.play();
  };
  const play = () => { show("on"); store.set("music", "on"); start().catch(() => show("off")); };
  const stop = () => { audio.pause(); show("off"); store.set("music", "off"); };

  vol.value = store.get("volume") ?? START_VOLUME;
  setVolume();
  vol.oninput = () => { setVolume(); store.set("volume", vol.value); };
  const skip = step => { song = (song + step + SONGS.length) % SONGS.length; at = 0; load(); play(); };
  $(".prev").onclick = () => skip(-1);
  $(".next").onclick = () => skip(1);
  audio.addEventListener("ended", () => skip(1));
  btn.onclick = () => state === "off" ? play() : stop();
  document.addEventListener("click", e => { if (state === "waiting" && !box.contains(e.target)) play(); });

  // CLICK SOUNDS: notes in Hz, played one after another. The volume slider controls these too.
  const SOUNDS = {
    nav:   [440, 660],
    link:  [660, 880, 1100],
    play:  [523, 659, 784],
    pause: [784, 659, 523],
    close: [500, 250],
    meme:  [300, 450, 300, 600],
    tick:  [1300],
  };
  const beep = name => {
    wake();
    const t = ctx.currentTime + 0.01, out = ctx.createGain();
    out.connect(gain);
    if (name === "spritz") { // a short hiss
      const buf = ctx.createBuffer(1, ctx.sampleRate * 0.2, ctx.sampleRate), d = buf.getChannelData(0);
      for (let i = 0; i < d.length; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / d.length);
      const n = ctx.createBufferSource(); n.buffer = buf; out.gain.value = 0.5;
      n.connect(out); n.start(t);
      return;
    }
    const notes = SOUNDS[name], len = notes.length > 1 ? 0.055 : 0.018;
    const o = ctx.createOscillator(); o.type = "square"; o.connect(out);
    notes.forEach((f, i) => o.frequency.setValueAtTime(f, t + i * len));
    out.gain.setValueAtTime(0.35, t); out.gain.linearRampToValueAtTime(0, t + notes.length * len);
    o.start(t); o.stop(t + notes.length * len);
  };
  document.addEventListener("click", e => {
    const hit = s => e.target.closest(s), a = hit("a");
    beep(hit(".pop button") ? "close" : hit(".skip") ? "nav" : hit(".player button") ? (state === "on" ? "play" : "pause") : hit(".shelf button") ? "spritz"
      : hit("nav a") ? "nav" : a ? "link" : hit(".meme") ? "meme" : "tick");
    // let the sound finish before moving to another page of this site
    if (a && a.origin === location.origin && !a.target && !e.defaultPrevented && !(e.ctrlKey || e.metaKey || e.shiftKey || e.altKey)) {
      e.preventDefault();
      setTimeout(() => { location.href = a.href; }, 170);
    }
  });

  // progress bar
  const clock = s => Math.floor(s / 60) + ":" + String(Math.floor(s % 60)).padStart(2, "0");
  const [now, end] = box.querySelectorAll("time");
  let dragging = false;
  const showTime = s => { now.textContent = clock(s); seek.setAttribute("aria-valuetext", clock(s)); };
  audio.addEventListener("durationchange", () => { if (isFinite(audio.duration)) { seek.max = Math.floor(audio.duration); end.textContent = clock(audio.duration); } });
  audio.addEventListener("timeupdate", () => { if (!dragging) { seek.value = audio.currentTime; showTime(audio.currentTime); } });
  seek.oninput = () => { dragging = true; showTime(+seek.value); };
  seek.onchange = () => { audio.currentTime = +seek.value; dragging = false; };

  // carry on from the same spot when moving between pages
  audio.addEventListener("loadedmetadata", () => { if (at) audio.currentTime = at; at = 0; });
  addEventListener("pagehide", () => store.set("time", at || audio.currentTime));

  if (store.get("music") === "off") show("off");
  else {
    show("waiting"); // browsers block sound until a click, unless the visitor already clicked on this site
    if (navigator.userActivation?.hasBeenActive || store.get("music") === "on") {
      start().catch(() => {});
      setTimeout(() => {
        if (state !== "waiting") return;
        if (!audio.paused && (!ctx || ctx.state === "running")) show("on"); else audio.pause();
      }, 600);
    }
  }
}
