/* YOUR TRAVELS: add a country to a list and it gets shaded on the map and listed below it.
   Use the English name, like "Japan" or "South Korea". side is where its name goes on the map: "left", "right", or "middle" for big countries. */
const BEEN = [
  { name: "Vietnam", side: "right" },
  { name: "Thailand", side: "left" },
];
const NEXT = [
  { name: "Armenia", side: "right" },
  { name: "China", side: "middle" },
  { name: "Kazakhstan", side: "middle" },
];
{
  const svg = document.querySelector(".world");
  const add = (tag, attrs, text) => {
    const e = document.createElementNS("http://www.w3.org/2000/svg", tag);
    for (const k in attrs) e.setAttribute(k, attrs[k]);
    if (text) e.textContent = text;
    svg.append(e);
    return e;
  };
  const kind = {};
  NEXT.forEach(c => kind[c.name] = "next");
  BEEN.forEach(c => kind[c.name] = "been");
  for (const name in WORLD) add("path", { d: WORLD[name], class: kind[name] || "land", "data-country": name });
  [...BEEN, ...NEXT].forEach(({ name, side }) => {
    const p = svg.querySelector(`[data-country="${name}"]`);
    if (!p) return console.warn(`"${name}" isn't on the map. Check the spelling in map.js; very small countries are missing.`);
    let b = p.getBBox();
    if (b.width * b.height < 6) b = add("rect", { x: b.x + b.width / 2 - 1.5, y: b.y + b.height / 2 - 1.5, width: 3, height: 3, class: kind[name] }).getBBox(); // tiny country: a marker you can see
    const [x, anchor] = side === "left" ? [b.x - 2, "end"] : side === "middle" ? [b.x + b.width / 2, "middle"] : [b.x + b.width + 2, "start"];
    add("text", { x, y: b.y + b.height / 2 + 1.5, "text-anchor": anchor }, name);
  });
  svg.setAttribute("aria-label", `World map. Been to: ${BEEN.map(c => c.name).join(", ")}.` + (NEXT.length ? ` Planning next: ${NEXT.map(c => c.name).join(", ")}.` : ""));

  const list = (id, items) => {
    const ol = document.getElementById(id);
    (items.length ? items : [{ name: "still deciding", empty: true }]).forEach(c => {
      const li = document.createElement("li");
      li.textContent = c.name;
      if (c.empty) li.className = "empty";
      ol.append(li);
    });
  };
  list("been", BEEN);
  list("next", NEXT);

  // phones: the map scrolls sideways, so start with these countries in the middle
  const box = svg.parentElement, spans = [...svg.querySelectorAll(".been, .next, text")].map(e => e.getBBox());
  if (spans.length) {
    const mid = (Math.min(...spans.map(b => b.x)) + Math.max(...spans.map(b => b.x + b.width))) / 2;
    box.scrollLeft = mid / 288 * svg.clientWidth - box.clientWidth / 2;
  }
}
