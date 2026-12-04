const menuData = [
  {
    id: "sandwiches", icon: "🥪", ar: "الساندوتشات", en: "Sandwiches",
    items: [
      ["تركي","Turkey",15],["حلوم","Halloumi",15],["بريتزل فيتا مع سبانخ","Pretzel feta with spinach",12],
      ["تونا","Tuna",14],["تونا بالشطة","Spicy tuna",16],["كراسون شيدر","Cheddar croissant",9],
      ["فاهيتا","Fajita",16],["تندوري","Tandoori",16],["أربعة أجبان","Four cheese",14],["شيبسات متنوعة","Assorted chips",4]
    ]
  },
  {
    id: "hot", icon: "☕", ar: "مشروبات حارة", en: "Hot Drinks",
    items: [
      ["شاي أحمر/أخضر","Red / Green Tea",3],["شاي بالحليب","Milk Tea",5],["نسكافيه","Nescafe",5],
      ["قهوة سوداء","Black Coffee",8],["قهوة تركية","Turkish Coffee",7],["قهوة عربي","Arabic Coffee",7]
    ]
  },
  {
    id: "cold", icon: "🥤", ar: "مشروبات باردة", en: "Cold Drinks",
    items: [
      ["عصائر متنوعة","Assorted Juices",3],["آيس تي","Iced Tea",5],["سنتوب","Sun Top",3],
      ["باربيكان","Barbican",4],["حليب شوكولاتة","Chocolate Milk",3],["مشروبات غازية","Soft Drinks",4],["ماء","Water",1]
    ]
  },
  {
    id: "sweets", icon: "🍪", ar: "حلويات", en: "Sweets",
    items: [
      ["كوكيز فانيلا","Vanilla Cookies",9],["كوكيز شوكولاتة","Chocolate Cookies",9],
      ["تشيز كيك","Cheesecake",13],["مافن","Muffin",12]
    ]
  },
  {
    id: "extras", icon: "＋", ar: "إضافات", en: "Extras",
    items: [
      ["تسخين","Heating",2],["أدوات طعام","Cutlery",1],["تعبئة مق","Cup refill",2],["مناديل","Napkins",3]
    ]
  }
];

let currentLanguage = "ar";
let currentCategory = "all";

function renderMenu() {
  const container = document.getElementById("menuSections");
  container.innerHTML = "";
  menuData.forEach(section => {
    const card = document.createElement("section");
    card.className = "menu-section";
    card.dataset.section = section.id;
    const title = currentLanguage === "ar" ? section.ar : section.en;
    card.innerHTML = `
      <div class="section-heading">
        <span class="section-icon" aria-hidden="true">${section.icon}</span>
        <div><h3>${title}</h3><p>DLAH TERIA MENU</p></div>
      </div>
      <div class="items-list"></div>`;
    const list = card.querySelector(".items-list");
    section.items.forEach(([arName, enName, price]) => {
      const row = document.createElement("div");
      row.className = "menu-item";
      const name = currentLanguage === "ar" ? arName : enName;
      const priceText = price === null ? "" : `<span class="item-price">${price} <span class="currency">${currentLanguage === "ar" ? "ر.س" : "SAR"}</span></span>`;
      row.innerHTML = `<span class="item-name"></span>${priceText}`;
      row.querySelector(".item-name").textContent = name;
      list.appendChild(row);
    });
    if (currentCategory !== "all" && currentCategory !== section.id) card.hidden = true;
    container.appendChild(card);
  });
}

function setLanguage(language) {
  currentLanguage = language;
  document.documentElement.lang = language;
  document.documentElement.dir = language === "ar" ? "rtl" : "ltr";
  document.getElementById("languageSwitch").textContent = language === "ar" ? "EN" : "عربي";
  document.querySelectorAll("[data-ar][data-en]").forEach(el => {
    el.textContent = language === "ar" ? el.dataset.ar : el.dataset.en;
  });
  renderMenu();
}

document.getElementById("languageSwitch").addEventListener("click", () => {
  setLanguage(currentLanguage === "ar" ? "en" : "ar");
});

document.getElementById("categoryNav").addEventListener("click", event => {
  const button = event.target.closest(".category-btn");
  if (!button) return;
  currentCategory = button.dataset.category;
  document.querySelectorAll(".category-btn").forEach(btn => btn.classList.toggle("active", btn === button));
  document.querySelectorAll(".menu-section").forEach(section => {
    section.hidden = currentCategory !== "all" && section.dataset.section !== currentCategory;
  });
});

renderMenu();
