/* YOUR TRAVELS: add a country to a list and it gets shaded on the map and listed below it.
   Use the English name, like "Japan" or "South Korea". side is where its name goes on the map: "left" or "right". */
const BEEN = [
  { name: "Vietnam", side: "right" },
  { name: "Thailand", side: "left" },
];
const NEXT = [
  // { name: "Japan", side: "right" },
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
    const b = p.getBBox(), left = side === "left";
    add("text", { x: left ? b.x - 2 : b.x + b.width + 2, y: b.y + b.height / 2 + 1.5, "text-anchor": left ? "end" : "start" }, name);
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

  // phones: the map scrolls sideways, so start with the first country in view
  const box = svg.parentElement, first = svg.querySelector(".been");
  if (first) { const b = first.getBBox(); box.scrollLeft = (b.x + b.width / 2) / 288 * svg.clientWidth - box.clientWidth / 2; }
}
