/* Archive — entry pages
   Across the top of each entry sits the row of the rug that was pulled to open it:
   the same knots, colours and shading, arriving from the left as if just drawn out. */

const PALETTE = ["#358db1", "#9f3e2b", "#df5b3d", "#5f221e", "#fffffe", "#f18360"];

// The pull-rows of the rug (row number → its 40 knots, as palette indexes)
const ROWS = {
  8: "3333311111333111113333111113331111133333",
  17: "3323311144411113324004233111144411133233",
  26: "3333311132401143430000343411042311133333",
  35: "3414311133240013334334333100423311134143",
  44: "3323311111111113133223313111111111133233",
  52: "3333333333333333333333333333333333333333"
};

const strand = document.querySelector(".entry-string");
const row = +strand.dataset.row;
ROWS[row].split("").forEach((v, c) => {
  const k = document.createElement("div");
  k.className = "knot" + ((row + c) % 2 === 1 ? " shade" : "");
  k.style.setProperty("--c", PALETTE[+v]);
  strand.appendChild(k);
});
/* Author key: click a square to show or hide that author's name */
document.querySelectorAll(".author-key__swatch").forEach((btn) => {
  const name = document.getElementById(btn.getAttribute("aria-controls"));
  btn.addEventListener("click", () => {
    const open = name.hidden;
    name.hidden = !open;
    btn.setAttribute("aria-expanded", open);
  });
});