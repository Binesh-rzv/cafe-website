const $ = id => document.getElementById(id);
const fa = n => n.toLocaleString("fa-IR");
const money = n => fa(n) + " تومان";

// ===== THEME (light / dark) =====
const root = document.documentElement;
function paintThemeIcon() {
    const dark = root.dataset.theme === "dark";
    $("themeToggle").textContent = dark ? "☀" : "☾";
    $("themeToggle").title = dark ? "حالت روشن" : "حالت تاریک";
}
$("themeToggle").addEventListener("click", () => {
    root.dataset.theme = root.dataset.theme === "dark" ? "light" : "dark";
    try { localStorage.setItem("theme", root.dataset.theme); } catch (e) {}
    paintThemeIcon();
});
paintThemeIcon();

// ===== OPENING ANIMATION (no skip) =====
window.addEventListener("load", () => {
    setTimeout(() => {
        $("intro").classList.add("hide");
        document.body.style.overflow = "";
    }, 3300);
});
document.body.style.overflow = "hidden";

// ===== BROKEN IMAGES: keep the gradient placeholder =====
document.querySelectorAll("img").forEach(img => {
    const bad = () => { img.removeAttribute("src"); img.alt = ""; };
    img.addEventListener("error", bad);
    if (img.complete && img.naturalWidth === 0) bad();
});

// ===== HERO POSTCARDS: flip through the pile =====
const HERO_COUNT = 5;   // how many hero-N.jpg files are in images/
const photos = [...document.querySelectorAll(".photo")];
let nextImg = photos.length;

function flipTop() {
    const top = photos.find(p => p.dataset.pos === "0");
    photos.forEach(p => { if (p !== top) p.dataset.pos = Number(p.dataset.pos) - 1; });
    top.classList.add("leaving");                 // top card is swiped away
    setTimeout(() => {                            // then slips under the pile with a new picture
        const img = top.querySelector("img");
        img.alt = "";
        img.src = "images/hero-" + ((nextImg++ % HERO_COUNT) + 1) + ".jpg";
        top.classList.remove("leaving");
        top.dataset.pos = photos.length - 1;
    }, 800);
}
if (photos.length) {
    setInterval(flipTop, 3200);
}

// ===== MENU PRICES + FILTER =====
document.querySelectorAll("[data-price]").forEach(s => { s.textContent = money(Number(s.dataset.price)); });

const categoryButtons = document.querySelectorAll(".category");
const menuCards = document.querySelectorAll(".menu-card");
categoryButtons.forEach(button => {
    button.addEventListener("click", () => {
        categoryButtons.forEach(b => b.classList.remove("active"));
        button.classList.add("active");
        const selected = button.dataset.category;
        menuCards.forEach(card => card.classList.toggle("hidden", selected !== "all" && card.dataset.category !== selected));
    });
});
