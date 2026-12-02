const WHATSAPP = "918010919073"; // country code + number, no + or spaces
const cultivation = ["hygiene.png","fruiting.png","oyster 2.png","packed.png"];
const cultiCaps = [["Seeded & sealed","Clean substrate, tied up and ready"],["Fruiting room","Oysters pinning and growing"],["Mycelium at work","White threads taking over the bag"],["Packed same day","Trayed, wrapped, labelled"]];
const cleanliness = ["harvest-bowl.jpg","hygiene.png"];

const $ = s => document.querySelector(s);
const wa = t => `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(t)}`;
const img = (f, alt) => `<img src="gallery/${f}" alt="${alt}" loading="lazy">`;
document.addEventListener("error", e => {
  if (e.target.tagName === "IMG") { const p = e.target.parentElement; e.target.remove(); if (!p.querySelector(".ph")) p.insertAdjacentHTML("beforeend", '<div class="ph">🍄</div>'); }
}, true);

/* Header, menu, WhatsApp links */
addEventListener("scroll", () => $("#nav").classList.toggle("s", scrollY > 10));
$("#burger").onclick = () => $("#menu").classList.toggle("on");
$("#menu").onclick = () => $("#menu").classList.remove("on");
document.querySelectorAll("[data-wa]").forEach(a => { a.href = wa(a.dataset.wa); a.target = "_blank"; a.rel = "noopener"; });
$("#yr").textContent = new Date().getFullYear();

/* Photos */
$("#cultivationPhotos").innerHTML = cultivation.map((f, i) => `<figure data-g="${f}">${img(f, cultiCaps[i][0])}<figcaption>${cultiCaps[i][0]}<span>${cultiCaps[i][1]}</span></figcaption></figure>`).join("");
$("#cleanPhotos").innerHTML = cleanliness.map(f => `<figure data-g="${f}">${img(f, "Just Mushrooms")}</figure>`).join("");

/* Lightbox */
let list = [...new Set([...cultivation, ...cleanliness])], li = 0;
function lb(i) { li = (i + list.length) % list.length; $("#lbImg").src = "gallery/" + list[li]; $("#lbCap").textContent = ""; $("#lb").classList.add("on"); }
document.addEventListener("click", e => {
  const g = e.target.closest("[data-g]"); if (!g || g.querySelector(".ph")) return;
  lb(Math.max(0, list.indexOf(g.dataset.g)));
});
$("#lbP").onclick = () => lb(li - 1); $("#lbN").onclick = () => lb(li + 1);
$("#lbX").onclick = () => $("#lb").classList.remove("on");
$("#lb").onclick = e => { if (e.target.id === "lb") $("#lb").classList.remove("on"); };
addEventListener("keydown", e => { if (!$("#lb").classList.contains("on")) return; if (e.key === "Escape") $("#lbX").click(); if (e.key === "ArrowLeft") lb(li - 1); if (e.key === "ArrowRight") lb(li + 1); });
