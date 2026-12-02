/* ===== EDIT ME ===== */
const WHATSAPP = "918010919073"; // country code + number, no + or spaces

const products = [
  {n:"Grey Oyster", t:"Fresh", d:"Soft, meaty and mild. Great for stir-fries and curries.", img:"grey-oyster.jpg", imgs:["grey-oyster.jpg","grey-oyster-in-bowl.jpg","grey-oyster-big-bowl.jpg"], c:"#6b6f78"},
  {n:"White Oyster", t:"Fresh", d:"Delicate and silky. Cooks fast and absorbs flavour.", img:"white-oyster.jpg", imgs:["white-oyster.jpg","white-oyster-bowl.jpg","packs-trio.jpg"], c:"#b0652e"},
  {n:"Button", t:"Fresh", d:"Classic, firm and versatile for everyday cooking.", img:"button.jpg", imgs:["button.jpg","button-in-bowl.jpg","packs-lineup.jpg"], c:"#d9a400"},
  {n:"Peri Peri Punch", t:"Snacks", d:"Crunchy mushroom snack with a fiery peri peri kick. 150g.", img:"peri-peri-punch.jpg", imgs:["peri-peri-punch.jpg","peri-peri-punch-detail-1.jpg","peri-peri-punch-detail-2.jpg"], c:"#c8281e", stock:false},
  {n:"Garlic Goblin", t:"Snacks", d:"Garlic and herbs on crisp mushroom bites. 150g.", img:"garlic-goblin.jpg", imgs:["garlic-goblin.jpg","garlic-goblin-detail-1.jpg","garlic-goblin-detail-2.jpg"], c:"#4f8a3a", stock:false},
  {n:"Tandoori Twist", t:"Snacks", d:"Smoky tandoori masala crunch. 150g.", img:"tandoori-twist.jpg", imgs:["tandoori-twist.jpg","tandoori-twist-detail-1.jpg","tandoori-twist-detail-2.jpg"], c:"#d2601a", stock:false},
  {n:"Cheesy Shrooms", t:"Snacks", d:"Cheesy, golden and moreish. 150g.", img:"cheesy-shrooms.jpg", imgs:["cheesy-shrooms.jpg","cheesy-shrooms-detail-1.jpg","cheesy-shrooms-detail-2.jpg"], c:"#c98a12", stock:false},
  {n:"Mushroom Powder", t:"Powder", d:"Natural umami that blends into any dish. 150g.", img:"mushroom-powder.jpg", imgs:["mushroom-powder.jpg","powder-button-slice.jpg","mushroom-powder-detail-1.jpg"], c:"#8a6f5e", stock:false}
];
const heroSlides = [
  {img:"peri-peri-punch.jpg", n:"Peri Peri Punch", c:"#2a9142", bg:"#e6f6df"},
  {img:"garlic-goblin.jpg", n:"Garlic Goblin", c:"#3f8f35", bg:"#eef6d9"},
  {img:"tandoori-twist.jpg", n:"Tandoori Twist", c:"#1f8a5b", bg:"#dcf3e6"},
  {img:"cheesy-shrooms.jpg", n:"Cheesy Shrooms", c:"#6aa51f", bg:"#ecf7d2"},
  {img:"mushroom-powder.jpg", n:"Mushroom Powder", c:"#3d7a4a", bg:"#e5f0e7"}
];
// Add your own photos to the gallery folder, then add them here
const gallery = [
  {img:"harvest-bowl.jpg", cap:"Fresh mushroom harvest", cat:"Fresh"},
  {img:"white-oyster-bowl.jpg", cap:"White oyster mushrooms", cat:"Fresh"},
  {img:"button-bowl.jpg", cap:"Fresh button mushrooms", cat:"Fresh"},
  {img:"grey-oyster.jpg", cap:"Grey oyster mushrooms", cat:"Fresh"},
  {img:"fresh-1.jpg", cap:"Fresh button mushrooms, packed", cat:"Fresh"},
  {img:"fresh-2.jpg", cap:"Grey oyster, white oyster and button packs", cat:"Fresh"},
  {img:"fresh-3.jpg", cap:"A bowl of grey oyster mushrooms", cat:"Fresh"},
  {img:"fresh-4.jpg", cap:"Grey oyster mushrooms on straw", cat:"Fresh"},
  {img:"fresh-5.jpg", cap:"Button, grey oyster and white oyster trays", cat:"Fresh"},
  {img:"fresh-6.jpg", cap:"Fresh trays ready for delivery", cat:"Fresh"},
  {img:"fresh-7.jpg", cap:"Button mushroom with mushroom powder", cat:"Fresh"},
  {img:"fresh-8.jpg", cap:"White oyster mushrooms, packed", cat:"Fresh"},
  {img:"snack-tandoori-twist.jpg", cap:"Tandoori Twist mushroom snack", cat:"Snacks"},
  {img:"snack-peri-peri-punch.jpg", cap:"Peri Peri Punch mushroom snack", cat:"Snacks"},
  {img:"snack-garlic-goblin.jpg", cap:"Garlic Goblin mushroom snack", cat:"Snacks"},
  {img:"oyster 2.png", cap:"Freshly grown oyster mushrooms", cat:"Farm"},
  {img:"farm-1.jpg", cap:"Button mushroom trays in our grow room", cat:"Farm"},
  {img:"farm-2.jpg", cap:"Oyster mushrooms growing from the bag", cat:"Farm"}
];
const dishes = [
  {n:"Garlic butter mushrooms", d:"Pan-tossed with garlic and herbs. Ready in 10 minutes.", img:"dish-1.png", e:"🧄",
   vibe:"main character energy in 10 mins ✨",
   ing:["250g fresh Just Mushrooms (button or oyster)","4 garlic cloves, minced (yes, all 4)","2 tbsp butter","Salt, pepper, chilli flakes","Fresh coriander or parsley"],
   steps:["Wipe the shrooms clean. Do NOT drown them in water, they're not into that.","Hot pan, butter in. Throw in the garlic for 20 secs till it smells illegal.","Add mushrooms and leave them alone for 3 mins. No poking. Let them get golden.","Salt, pepper, chilli flakes. Toss for 2 more mins.","Top with herbs, serve with toast. Eat immediately."],
   tip:"Crowded pan = soggy shrooms. Cook in batches, bestie."},
  {n:"Mushroom masala", d:"A rich onion-tomato gravy for roti or rice.", img:"dish-2.png", e:"🍛",
   vibe:"desi comfort, zero cap 🍛",
   ing:["250g mushrooms, halved","2 onions + 2 tomatoes, blended or chopped","1 tbsp ginger-garlic paste","1 tsp each: turmeric, chilli, garam masala","2 tbsp oil, salt, kasuri methi"],
   steps:["Heat oil, fry onions till golden brown. This is the whole personality of the dish.","Add ginger-garlic paste, then tomatoes. Cook till the oil separates.","Dump in the masalas and a splash of water. Mix till it looks like a vibe.","Add mushrooms, cover and simmer 8 mins.","Crush kasuri methi on top. Serve with hot roti or rice."],
   tip:"Mushroom powder in the gravy = instant umami glow-up."},
  {n:"Mushroom biryani", d:"Fragrant layered rice with golden mushrooms.", img:"dish-3.png", e:"🍚",
   vibe:"the group chat will ask for the recipe 🍚",
   ing:["250g mushrooms","1.5 cups basmati rice, 70% cooked","1 cup thick curd + biryani masala","Fried onions, mint, coriander","Saffron milk, ghee, whole spices"],
   steps:["Marinate mushrooms in curd, masala and salt for 20 mins. Go scroll something.","Par-boil rice with whole spices till 70% done. Drain.","Layer: mushrooms first, then rice, fried onions, herbs, saffron milk, ghee.","Seal the pot (dough or foil) and cook on low for 20 mins.","Open the lid. Take the pic. Then eat."],
   tip:"Low flame only. Rushing biryani is a crime."},
  {n:"Chilli mushroom", d:"Indo-Chinese style, crisp and tangy.", img:"dish-4.png", e:"🌶️",
   vibe:"street-style crunch, no cap 🌶️",
   ing:["250g button mushrooms","2 tbsp corn flour + 1 tbsp maida","Capsicum and onion cubes","Soy sauce, chilli sauce, vinegar","Garlic, spring onion, oil"],
   steps:["Coat mushrooms in corn flour, maida, salt and pepper with a tiny splash of water.","Shallow fry till crispy. Set aside on tissue.","Stir-fry garlic, onion and capsicum on high flame for 1 min. Keep the crunch.","Add soy, chilli sauce and vinegar. Toss in the mushrooms.","Garnish with spring onion and serve hot before they lose the crisp."],
   tip:"High flame is the secret. Medium flame is for slow songs."},
  {n:"Creamy mushroom soup", d:"Smooth, warming, with a spoon of mushroom powder.", img:"dish-5.png", e:"🍲",
   vibe:"cozy rainy-day hug in a bowl 🍲",
   ing:["200g mushrooms, chopped","1 onion, 2 garlic cloves","1 tbsp butter + 1 tbsp flour","2 cups milk or veg stock","1 tsp Just Mushrooms powder, pepper"],
   steps:["Saute onion and garlic in butter till soft.","Add mushrooms and cook till they release water and it dries up.","Sprinkle flour, stir for a minute, then pour in the milk slowly.","Simmer 10 mins, add the mushroom powder, salt and pepper.","Blend half for that silky-but-chunky texture. Serve with bread."],
   tip:"Finish with a swirl of cream. Totally optional, totally worth it."},
  {n:"Tandoori mushroom tikka", d:"Smoky skewers straight off the grill.", img:"dish-6.png", e:"🍢",
   vibe:"smoky, saucy, instantly viral 🍢",
   ing:["250g button mushrooms","1/2 cup hung curd","1 tbsp tandoori masala + ginger-garlic paste","1 tsp lemon juice, 1 tsp oil","Onion and capsicum chunks"],
   steps:["Mix curd, masala, paste, lemon, oil and salt. That's your marinade.","Coat the mushrooms and veggies, rest for 30 mins.","Thread onto skewers, alternate like a pro.","Grill or air-fry at 200°C for 12-15 mins, turning once.","Squeeze lemon, add onion rings and green chutney."],
   tip:"A little char is a feature, not a bug."},
  {n:"Mushroom pepper fry", d:"Dry, peppery and ridiculously addictive.", img:"dish-7.png", e:"🫑",
   vibe:"5 ingredients, big flavour 🖤",
   ing:["250g oyster mushrooms, torn by hand","1 tbsp crushed black pepper","1 onion, sliced","Curry leaves, 3 garlic cloves","1 tbsp oil, salt, lemon"],
   steps:["Tear the oysters into strips. Hand-torn = better texture, fight me.","Dry roast them 3 mins till the water disappears.","Oil in, curry leaves and garlic in, then onion till soft.","Add mushrooms, salt and a LOT of pepper. Toss on high for 4 mins.","Lemon squeeze, done. Perfect with dal-rice or as a snack."],
   tip:"Freshly crushed pepper hits different. Use it."},
  {n:"Crispy mushroom 65", d:"Spicy, crunchy, party-starter bites.", img:"dish-8.png", e:"🍤",
   vibe:"crunchy, spicy, gone in 2 minutes 🔥",
   ing:["250g button mushrooms","2 tbsp rice flour + 2 tbsp corn flour","1 tsp chilli powder, 1 tsp ginger-garlic paste","Curry leaves, green chillies","Oil for frying, lemon"],
   steps:["Mix flours, chilli, paste, salt and a tiny bit of water into a thick coating.","Toss mushrooms in it till every single one is covered.","Fry in hot oil till golden and crunchy.","Fry curry leaves and green chillies for 10 secs. Toss everything together.","Squeeze lemon. Share (or don't, we won't judge)."],
   tip:"Pat the mushrooms dry first or the coating won't stick."}
];
// Sample text. Replace with real customer reviews before going live.
const reviews = [
  {t:"The oyster mushrooms were fresh and lasted well in the fridge. Cooked beautifully.", a:"Mayur, Pune", p:"mayur.jpeg"},
  {t:"Peri Peri Punch is now my go-to evening snack. Crunchy and full of flavour.", a:"Sharada,Shirdi", p:"sharada.jpeg"},
  {t:"I add the mushroom powder to dal and soups. It makes everything taste richer.", a:"Shravani, Ahilyanagar", p:"shravani.jpeg"},
  {t:"Neat packing and clean produce. You can tell they care about hygiene.", a:"Pratik, Nashik", p:"pratik.jpeg"},
  {t:"The button mushrooms were so fresh and firm. Made a masala that vanished in minutes.", a:"Sanskruti, Pune", p:"sanskruti.jpeg"},
  {t:"Tandoori Twist and Cheesy Shrooms are dangerously good. My kids keep asking for more.", a:"Atharva, Ahilyanagar", p:"atharva.jpeg"},
  {t:"Finally a protein snack with no MSG and no preservatives. Delivered fresh and on time.", a:"Mosami, Pune", p:"mosami.jpeg"}
];
/* ===================== */

const $ = s => document.querySelector(s);
const wa = t => `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(t)}`;
const img = (f, alt, extra = "") => `<img src="gallery/${f}" alt="${alt}" loading="lazy" ${extra}>`;
const ph = e => `<div class="ph">${e}</div>`;
// if an image file is missing, show a placeholder instead of a broken icon
document.addEventListener("error", e => {
  if (e.target.tagName === "IMG") { const p = e.target.parentElement; e.target.remove(); if (!p.querySelector(".ph")) p.insertAdjacentHTML("beforeend", ph("🍄")); }
}, true);

/* Header, menu, WhatsApp links */
addEventListener("scroll", () => $("#nav").classList.toggle("s", scrollY > 10));
$("#burger").onclick = () => $("#menu").classList.toggle("on");
$("#menu").onclick = () => $("#menu").classList.remove("on");
document.querySelectorAll("[data-wa]").forEach(a => { a.href = wa(a.dataset.wa); a.target = "_blank"; a.rel = "noopener"; });
$("#yr").textContent = new Date().getFullYear();
$("#enq").onsubmit = e => { e.preventDefault(); const f = e.target; open(wa(`Hi Just Mushrooms, I'm ${f.n.value}. ${f.m.value}`), "_blank"); };

/* Hero: pouches rotate and the whole hero changes colour */
let hi = 0, ht;
const hd = $("#heroDots");
heroSlides.forEach((s, i) => { const b = document.createElement("button"); b.setAttribute("aria-label", s.n); b.onclick = () => { show(i); auto(); }; hd.append(b); });
function show(i) {
  hi = i; const s = heroSlides[i], h = $("#home"), im = $("#heroImg");
  im.style.opacity = 0;
  setTimeout(() => { im.src = "gallery/" + s.img; im.alt = s.n; im.style.opacity = 1; }, 250);
  h.style.background = s.bg; h.style.setProperty("--accent", s.c);
  $("#heroTag").textContent = s.n;
  document.documentElement.style.setProperty("--accent", s.c);
  [...hd.children].forEach((d, k) => d.classList.toggle("on", k === i));
}
function auto() { clearInterval(ht); ht = setInterval(() => show((hi + 1) % heroSlides.length), 4500); }
show(0); auto();

/* Tabs helper */
function tabs(box, list, fn) {
  box.innerHTML = ["All", ...list].map((t, i) => `<button class="${i ? "" : "on"}">${t}</button>`).join("");
  box.onclick = e => { if (e.target.tagName !== "BUTTON") return; [...box.children].forEach(b => b.classList.toggle("on", b === e.target)); fn(e.target.textContent); };
}

/* Products */
function drawProducts(f = "All") {
  const L = products.filter(p => f === "All" || p.t === f);
  $("#productGrid").innerHTML = L.map(p => {
    const oos = p.stock === false;
    return `
    <article class="card ${p.t === "Fresh" ? "fresh" : ""} ${oos ? "oos" : ""}" style="--c:${p.c}">
      <div class="im" data-p="${products.indexOf(p)}">
        ${p.t === "Fresh" ? `<span class="badge">Farm fresh</span>` : ""}
        ${oos ? `<span class="badge oos-badge">Out of stock</span>` : ""}
        <div class="cz">${p.imgs.map((s, k) => k ? `<img data-src="gallery/${s}" alt="${p.n} ${k + 1}" decoding="async">` : img(s, p.n)).join("")}</div>
        <button class="cz-a p" aria-label="Previous image">&#8249;</button><button class="cz-a n" aria-label="Next image">&#8250;</button>
        <span class="cz-hint">Click to view all</span>
        <div class="cz-d">${p.imgs.map((s, k) => `<i class="${k ? "" : "on"}"></i>`).join("")}</div>
      </div>
      <div class="bd"><small>${p.t}</small><h3>${p.n}</h3><p>${p.d}</p>
      ${oos
        ? `<span class="btn oos-btn" aria-disabled="true">Out of stock</span>`
        : `<a class="btn" target="_blank" rel="noopener" href="${wa("Hi, I'd like to order " + p.n)}">Order on WhatsApp</a>`}
      </div>
    </article>`;
  }).join("");
  document.querySelectorAll("#productGrid .im").forEach(initCarousel);
}
/* Hover carousel: slides on hover like a shopping site, click opens the full viewer */
function initCarousel(box) {
  const p = products[+box.dataset.p], tr = box.querySelector(".cz"), dots = [...box.querySelectorAll(".cz-d i")];
  let k = 0, t, loaded = false;
  const load = () => { if (loaded) return; loaded = true; box.querySelectorAll("img[data-src]").forEach(i => { i.src = i.dataset.src; i.removeAttribute("data-src"); }); };
  const go = n => { k = (n + p.imgs.length) % p.imgs.length; tr.style.transform = `translateX(-${k * 100}%)`; dots.forEach((d, i) => d.classList.toggle("on", i === k)); };
  const stop = () => { clearInterval(t); go(0); };
  box.onmouseenter = () => { load(); setTimeout(() => { if (box.matches(":hover")) go(1); }, 450); clearInterval(t); t = setInterval(() => go(k + 1), 1400); };
  box.onmouseleave = stop;
  box.ontouchstart = e => { load(); box._x = e.touches[0].clientX; };
  box.ontouchend = e => { const d = e.changedTouches[0].clientX - box._x; if (Math.abs(d) > 40) { go(k + (d < 0 ? 1 : -1)); box._sw = 1; } };
  box.querySelector(".p").onclick = e => { e.stopPropagation(); load(); clearInterval(t); go(k - 1); };
  box.querySelector(".n").onclick = e => { e.stopPropagation(); load(); clearInterval(t); go(k + 1); };
  box.onclick = () => { if (box._sw) { box._sw = 0; return; } openViewer(+box.dataset.p, k); };
}
/* Amazon-style product viewer: thumbnails, big image, hover zoom */
let pvP = 0, pvK = 0;
function openViewer(pi, k = 0) {
  pvP = pi; const p = products[pi];
  $("#pvTh").innerHTML = p.imgs.map((s, i) => `<button data-k="${i}" aria-label="Image ${i + 1}"><img src="gallery/${s}" alt=""></button>`).join("");
  $("#pvT").textContent = p.t; $("#pvN").textContent = p.n; $("#pvD").textContent = p.d;
  const oos = p.stock === false;
$("#pvO").href = oos ? "#" : wa("Hi, I'd like to order " + p.n);
$("#pvO").textContent = oos ? "Out of stock" : "Order on WhatsApp";
$("#pvO").classList.toggle("oos-btn", oos);
$("#pvO").style.pointerEvents = oos ? "none" : "";
$("#pvO").onclick = oos ? e => e.preventDefault() : null;
  pvShow(k); $("#pv").classList.add("on");
}
function pvShow(k) { const p = products[pvP]; pvK = (k + p.imgs.length) % p.imgs.length; $("#pvImg").src = "gallery/" + p.imgs[pvK]; $("#pvC").textContent = `${pvK + 1} / ${p.imgs.length}`; [...$("#pvTh").children].forEach((b, i) => b.classList.toggle("on", i === pvK)); }
$("#pvTh").onmouseover = e => { const b = e.target.closest("button"); if (b) pvShow(+b.dataset.k); };
$("#pvTh").onclick = e => { const b = e.target.closest("button"); if (b) pvShow(+b.dataset.k); };
$("#pvP").onclick = () => pvShow(pvK - 1); $("#pvNx").onclick = () => pvShow(pvK + 1);
$("#pvX").onclick = () => $("#pv").classList.remove("on");
$("#pv").onclick = e => { if (e.target.id === "pv") $("#pv").classList.remove("on"); };
const pm = $("#pvMain");
pm.onmouseenter = () => pm.classList.add("z");
pm.onmouseleave = () => { pm.classList.remove("z"); $("#pvImg").style.transformOrigin = "center"; };
pm.onmousemove = e => { const r = pm.getBoundingClientRect(); $("#pvImg").style.transformOrigin = `${(e.clientX - r.left) / r.width * 100}% ${(e.clientY - r.top) / r.height * 100}%`; };
tabs($("#tabs"), ["Fresh", "Snacks", "Powder"], drawProducts); drawProducts();

/* Gallery and lightbox */
let list = [], li = 0;
function drawGallery(f = "All") {
  list = gallery.filter(g => f === "All" || g.cat === f);
  $("#galleryGrid").innerHTML = list.map((g, i) => `<figure data-i="${i}">${img(g.img, g.cap)}</figure>`).join("");
}
tabs($("#galTabs"), ["Fresh", "Snacks", "Farm"], drawGallery); drawGallery();
function lb(i) { li = (i + list.length) % list.length; $("#lbImg").src = "gallery/" + list[li].img; $("#lbCap").textContent = list[li].cap; $("#lb").classList.add("on"); }
$("#galleryGrid").onclick = e => { const f = e.target.closest("figure"); if (f) lb(+f.dataset.i); };
document.addEventListener("click", e => {
  const g = e.target.closest("[data-g]"); if (!g) return;
  if (g.querySelector(".ph")) return;
  const k = gallery.findIndex(x => x.img === g.dataset.g);
  list = k < 0 ? [{img: g.dataset.g, cap: ""}] : gallery; lb(Math.max(0, k));
});
$("#lbP").onclick = () => lb(li - 1); $("#lbN").onclick = () => lb(li + 1);
$("#lbX").onclick = () => $("#lb").classList.remove("on");
$("#lb").onclick = e => { if (e.target.id === "lb") $("#lb").classList.remove("on"); };
addEventListener("keydown", e => { if (!$("#lb").classList.contains("on")) return; if (e.key === "Escape") $("#lbX").click(); if (e.key === "ArrowLeft") lb(li - 1); if (e.key === "ArrowRight") lb(li + 1); });

/* Dishes (click a card for the recipe) */
$("#dishGrid").innerHTML = dishes.map((d, i) => `
  <article class="card d" data-r="${i}"><div class="im">${img(d.img, d.n)}</div>
  <div class="bd"><h3>${d.n}</h3><p>${d.d}</p></div></article>`).join("");
$("#dishGrid").onclick = e => { const c = e.target.closest("[data-r]"); if (!c) return; const d = dishes[+c.dataset.r];
  $("#rcBody").innerHTML = `<img src="gallery/${d.img}" alt="${d.n}"><div class="rc-in"><h3>${d.e} ${d.n}</h3><p class="vibe">${d.vibe}</p>
  <h4>The cast 🛒</h4><ul>${d.ing.map(x => `<li>${x}</li>`).join("")}</ul>
  <h4>The plan 👩‍🍳</h4><ol>${d.steps.map(x => `<li>${x}</li>`).join("")}</ol>
  <p class="tip">💡 <b>Pro tip:</b> ${d.tip}</p></div>`;
  $("#rc").classList.add("on"); };
$("#rcX").onclick = () => $("#rc").classList.remove("on");
$("#rc").onclick = e => { if (e.target.id === "rc") $("#rc").classList.remove("on"); };
addEventListener("keydown", e => { if (e.key === "Escape") { $("#rc").classList.remove("on"); $("#pv").classList.remove("on"); }
  if ($("#pv").classList.contains("on")) { if (e.key === "ArrowLeft") pvShow(pvK - 1); if (e.key === "ArrowRight") pvShow(pvK + 1); } });

/* Reviews */
let ri = 0, rt;
const rd = $("#revDots");
reviews.forEach((r, i) => { const b = document.createElement("button"); b.setAttribute("aria-label", "Review " + (i + 1)); b.onclick = () => { rev(i); rauto(); }; rd.append(b); });
function rev(i) {
  ri = i; const r = reviews[i];
  $("#revBox").innerHTML = `<div class="rv"><img class="av" src="reviews/${r.p}" alt="${r.a}"><div><div class="stars">★★★★★</div><blockquote>“${r.t}”</blockquote><cite>${r.a}</cite></div></div>`;
  [...$("#revFaces").children].forEach((f, k) => f.classList.toggle("on", k === i));
  [...rd.children].forEach((d, k) => d.classList.toggle("on", k === i));
}
function rauto() { clearInterval(rt); rt = setInterval(() => rev((ri + 1) % reviews.length), 6000); }
$("#revFaces").innerHTML = reviews.map((r, i) => `<img src="reviews/${r.p}" alt="${r.a}" title="${r.a}">`).join("");
$("#revFaces").onclick = e => { const k = [...$("#revFaces").children].indexOf(e.target); if (k > -1) { rev(k); rauto(); } };
rev(0); rauto();
