const concepts = [
  [
    "Фисташковый премиум",
    "Фисташковый",
    "#a4b482",
    "Новая коллекция",
    "Искусство",
    "ходить легко",
    "Смотреть коллекцию",
    "Категории",
    "Выбор сезона",
    [
      "Лоферы Como|Шоколадная замша|1",
      "Слингбэки Vera|Вишнёвая лаковая кожа|0",
      "Кеды Linea|Молочная кожа|2",
      "Дерби Bruno|Чёрная кожа|1",
    ],
  ],
  [
    "Скандинавский минимализм",
    "Скандинавский",
    "#b6c1ca",
    "Коллекция № 02",
    "Чистые",
    "линии",
    "К моделям",
    "По категориям",
    "На каждый день",
    [
      "Кроссовки Nord|Замша и текстиль|2",
      "Балетки Liv|Бежевая кожа|0",
      "Челси Oslo|Чёрная кожа|1",
      "Кеды Bo|Белая кожа|2",
    ],
  ],
  [
    "Итальянский бутик",
    "Итальянский",
    "#812539",
    "Коллекция Milano",
    "Вечер",
    "в Милане",
    "Открыть коллекцию",
    "Коллекции",
    "Избранные модели",
    [
      "Слингбэки Alba|Бордовый лак|0",
      "Оксфорды Enzo|Кожа цвета эспрессо|1",
      "Кеды Luca|Кремовая кожа|2",
      "Лодочки Rosa|Чёрная кожа|0",
    ],
  ],
  [
    "Современный городской магазин",
    "Городской",
    "#2149ee",
    "Серия 04 / Движение",
    "Ритм",
    "города",
    "Смотреть дроп",
    "Категории",
    "Новый дроп",
    [
      "Кроссовки Aero|Сетка и металлик|2",
      "Ботинки Block|Чёрная кожа|0",
      "Кеды Court|Белая кожа|1",
      "Кеды Grid|Графитовая замша|2",
    ],
  ],
  [
    "Мягкий природный стиль",
    "Природный",
    "#b97d51",
    "Натуральные материалы",
    "В своём",
    "темпе",
    "Выбрать пару",
    "Найти своё",
    "Мягкие фактуры",
    [
      "Сабо Moss|Замша и пробка|2",
      "Балетки Flora|Оливковая замша|0",
      "Ботинки Grove|Коричневая замша|1",
      "Кеды Oat|Пшеничная замша|2",
    ],
  ],
  [
    "Авторская концепция «Баухаус»",
    "Баухаус",
    "#f44a25",
    "Выпуск 06 / Баухаус",
    "Форма",
    "и цвет",
    "Смотреть серию",
    "Разделы",
    "Серия № 06",
    [
      "Слингбэки Ruby|Вишнёвый лак|0",
      "Дерби Otto|Чёрная кожа|1",
      "Кроссовки Axis|Замша и текстиль|2",
      "Балетки Ada|Бежевая кожа|0",
    ],
  ],
];
const $ = (s) => document.querySelector(s),
  bar = $("#bar"),
  store = $("#store"),
  modal = $("dialog");
const icon = (name = "arrow") =>
  `<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="${{ arrow: "M2 12H22M15 5L22 12L15 19", diag: "M5 19L19 5M5 5H19V19", close: "M5 5L19 19M5 19L19 5", plus: "M4 12H20M12 4V20", menu: "M1 8H23M1 16H23", down: "M5 9L12 16L19 9", up: "M12 22V2M5 9L12 2L19 9" }[name]}"/></svg>`;
const cats = ["Женская обувь", "Мужская обувь", "Унисекс", "Уход за обувью"];
const nav = cats
  .map(
    (c, i) =>
      `<button data-cat="${i}">${["Женщинам", "Мужчинам", "Унисекс", "Уход"][i]}</button>`,
  )
  .join("");
const models = `<a href="#models">Все модели ${icon("diag")}</a>`;
let v, items, slide;
const src = (k) => "img/" + v + "-" + k + ".webp";
const img = (k, title) => `<img src="${src(k)}" alt="${title}">`;
const card = (
  i,
) => `<button class="product" aria-pressed="false" aria-label="${items[i][0]}, показать пару">
<span class="photos">${img("s" + i, items[i][0])}${img("p" + i, "Пара")}</span>
<strong>${items[i][0]}</strong><small>${items[i][1]}</small></button>`;
const dot = (i) => `<i style="background:${concepts[i][2]}"></i>`;
function render(n) {
  v = n;
  slide = 0;
  const [name, , color, tag, t1, t2, cta, heading, picks, products] =
    concepts[v - 1];
  items = products.map((x) => x.split("|"));
  document.body.className = "v" + v;
  document.title = "Обувной — " + name;
  bar.innerHTML = `<span>Дизайн</span><button id="switch" aria-expanded="false">${dot(v - 1)}${name}${icon("down")}</button><div>${concepts.map(([title, label], i) => `<button data-v="${i + 1}" aria-pressed="${v === i + 1}" title="${title}">${dot(i)}${label}</button>`).join("")}</div>`;
  const logo = '<a class="logo" href="#top">Обувной</a>';
  store.innerHTML = `<header id="top">${logo}<nav>${nav}</nav>${models}<button id="menu" aria-label="Меню">${icon("menu")}</button></header>
 <main>
 <section class="hero">
 <div class="visual">${img("hero", items[0][0])}</div>
 <div class="intro"><small>${tag}</small><h1>${t1}<br><em>${t2}</em></h1>
 <a class="cta" href="#models">${cta}${icon()}</a></div>
 <div class="pager"><button data-step="-1" aria-label="Назад">${icon()}</button><span>01</span><b></b>03<button data-step="1" aria-label="Вперёд">${icon()}</button></div>
 <button class="tag" data-item="0">${items[0][0]}${icon("plus")}</button>
 </section>
 <section class="group"><div class="heading"><h2>${heading}</h2>${models}</div>
 <div class="grid cats">${cats.map((c, i) => `<button data-cat="${i}">${img("c" + i, c)}<span>${c}${icon("diag")}</span></button>`).join("")}</div></section>
 <section id="models" class="group"><div class="heading"><h2>${picks}</h2><span class="hint">Нажмите на модель, чтобы увидеть пару</span></div>
 <div class="grid">${items.map((_, i) => card(i)).join("")}</div></section>
 </main>
 <footer>${logo}<nav>${nav}</nav><a href="#top">Наверх ${icon("up")}</a></footer>`;
}
function openModal(title, body) {
  modal.innerHTML = `<div class="heading"><h2 id="modalName">${title}</h2><button aria-label="Закрыть" data-close>${icon("close")}</button></div>${body}`;
  if (!modal.open) modal.showModal();
}
function rotate(delta) {
  slide = (slide + delta + 3) % 3;
  const i = slide,
    picture = $(".visual img"),
    tag = $(".tag");
  picture.src = src(i ? "p" + i : "hero");
  picture.alt = items[i][0];
  $(".visual").classList.toggle("detail", i !== 0);
  tag.dataset.item = i;
  tag.innerHTML = items[i][0] + icon("plus");
  $(".pager span").textContent = "0" + (slide + 1);
  if (!matchMedia("(prefers-reduced-motion: reduce)").matches)
    picture.animate([{ opacity: 0.4 }, { opacity: 1 }], { duration: 420 });
}
function toggleMenu(show) {
  bar.classList.toggle("open", show);
  $("#switch").setAttribute("aria-expanded", show);
}
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") toggleMenu(false);
});
document.addEventListener("click", (e) => {
  const el = e.target.closest("button,a");
  if (el?.id === "switch") return toggleMenu(!bar.classList.contains("open"));
  toggleMenu(false);
  if (e.target === modal) modal.close();
  if (!el) return;
  const d = el.dataset;
  if (d.v) {
    history.replaceState(null, "", "?v=" + d.v);
    render(+d.v);
    window.scrollTo({ top: 0, behavior: "instant" });
  } else if (d.step) rotate(+d.step);
  else if (el.id === "menu")
    openModal("Меню", "<nav>" + nav + models + "</nav>");
  else if (d.cat) {
    let i = +d.cat;
    openModal(
      cats[i],
      i === 3
        ? img("c3", cats[i]) +
            "<p>Щётка, крем и защитное средство для обуви</p>"
        : '<div class="options">' +
            items.map((x, k) => (+x[2] === i ? card(k) : "")).join("") +
            "</div>",
    );
  } else if (d.item) openModal(items[d.item][0], card(+d.item));
  else if (
    el.matches(".product") &&
    (e.detail === 0 || matchMedia("(hover:none)").matches)
  )
    el.setAttribute("aria-pressed", el.getAttribute("aria-pressed") !== "true");
  else if (modal.open) modal.close();
});
const initial = Number(new URLSearchParams(location.search).get("v"));
render(Number.isInteger(initial) && initial >= 1 && initial <= 6 ? initial : 1);
