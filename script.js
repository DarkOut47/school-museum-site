const exhibits = [
  {
    id: "chugunok",
    category: "Предметы быта",
    image: "photo/DSC02360.JPG",
    alt: "Чугунки в музейной витрине; рядом видна подпись",
    title: "Чугунок",
    description: "Тяжёлую посуду ставили в русскую печь: в чугунке варили и тушили еду.",
    label: "«Чугунок. Предназначается для тушения и варки в русской печи».",
    en: {
      category: "Everyday life",
      title: "Cast-iron pot",
      description: "This heavy pot was placed in a Russian stove to cook or stew food.",
      label: "“Cast-iron pot. Intended for stewing and cooking in a Russian stove.”",
      alt: "Cast-iron pots in a museum display case, with a label visible",
    },
  },
  {
    id: "scoop",
    category: "Предметы быта",
    image: "photo/DSC02520.JPG",
    alt: "Деревянный совок и подпись к нему на музейном снимке",
    title: "Деревянный совок",
    description: "На музейной фотографии сохранилась подпись, которая объясняет форму и назначение предмета.",
    label: "«Деревянный совок. Инструмент в виде деревянной лопатки с загнутыми бортами и ручкой».",
    en: {
      category: "Everyday life",
      title: "Wooden scoop",
      description: "The museum photograph preserves the original label describing the object's shape and purpose.",
      label: "“Wooden scoop. A wooden shovel-shaped tool with raised sides and a handle.”",
      alt: "Wooden scoop with its museum label in the photograph",
    },
  },
  {
    id: "bucket",
    category: "Предметы быта",
    image: "photo/DSC02589.JPG",
    alt: "Старое деревянное ведро с музейной подписью",
    title: "Деревянное ведро",
    description: "Простой предмет из дерева, который каждый день помогал по хозяйству.",
    label: "«Деревянное ведро. Использовали для переноски воды».",
    en: {
      category: "Everyday life",
      title: "Wooden bucket",
      description: "A practical wooden household object used in everyday life.",
      label: "“Wooden bucket. Used for carrying water.”",
      alt: "Old wooden bucket with its museum label",
    },
  },
  {
    id: "woodenware",
    category: "Дом и ремёсла",
    image: "photo/DSC02400.JPG",
    alt: "Деревянная кухонная утварь и музейные подписи",
    title: "Деревянная утварь",
    description: "На снимке — несколько деревянных предметов и их подписи. Среди них — сеяльница и лопатки.",
    label: "На музейном снимке различимы подписи «Деревянная сеяльница» и «Деревянные лопатки».",
    en: {
      category: "Home and crafts",
      title: "Wooden utensils",
      description: "The photograph shows several wooden household objects with their labels, including a wooden sieve and spatulas.",
      label: "Labels visible in the museum photograph include “wooden sieve” and “wooden spatulas.”",
      alt: "Wooden household utensils with museum labels",
    },
  },
  {
    id: "box",
    category: "Традиции Коми",
    image: "photo/DSC02370.JPG",
    alt: "Деревянный коробок с изделиями из теста и музейной подписью",
    title: "Деревянный коробок",
    description: "На музейном снимке виден деревянный коробок с изделиями из теста; подпись к нему дана на коми и русском языках.",
    label: "На табличке — коми название предмета и пояснение по-русски: «деревянный коробок».",
    en: {
      category: "Komi traditions",
      title: "Small wooden box",
      description: "The museum photograph shows a wooden box with baked goods; its label is written in Komi and Russian.",
      label: "The label gives the object's Komi name and the Russian explanation “wooden box.”",
      alt: "A wooden box with baked goods and its museum label",
    },
  },
  {
    id: "loom",
    category: "Дом и ремёсла",
    image: "photo/DSC02540.JPG",
    alt: "Деталь старинного деревянного ткацкого станка",
    title: "Ткацкий станок",
    description: "Деревянная конструкция, нити и детали механизма показывают устройство ручного ткачества.",
    label: "Фрагмент экспозиции о традиционных ремёслах.",
    en: {
      category: "Home and crafts",
      title: "Hand loom",
      description: "The wooden frame, threads and moving parts show how hand weaving works.",
      label: "From the museum's traditional crafts display.",
      alt: "Detail of an old wooden hand loom",
    },
  },
  {
    id: "razmanov",
    category: "История школы",
    image: "photo/DSC02333.JPG",
    alt: "Музейный стенд с биографией первого директора Ивана Петровича Разманова",
    title: "Иван Петрович Разманов",
    description: "На стенде музея рассказывается о первом директоре школы № 5 в Ухте, его педагогической работе и военной службе.",
    label: "Стенд «Слово о первом школьном директоре». В тексте указано: И. П. Разманов стал директором школы № 5 в 1952 году.",
    en: {
      category: "School history",
      title: "Ivan Petrovich Razmanov",
      description: "The museum display tells the story of School No. 5's first headteacher in Ukhta, his teaching career and wartime service.",
      label: "Display: “A word about the first school headteacher.” It notes that I. P. Razmanov became head of School No. 5 in 1952.",
      alt: "Museum display about the school's first headteacher, Ivan Petrovich Razmanov",
    },
  },
];

const scenes = [
  {
    image: "photo/DSC02400.JPG",
    alt: "Деревянная кухонная утварь и музейные подписи",
    title: "Деревянная утварь",
    description: "Ложки, лопатки и посуда — вещи, которые рассказывают о повседневной жизни.",
    kicker: "РАЗДЕЛ 01 · ПРЕДМЕТЫ БЫТА",
    en: {
      title: "Wooden utensils",
      description: "Spoons, spatulas and kitchenware tell the story of everyday life.",
      kicker: "SECTION 01 · EVERYDAY LIFE",
    },
    hotspots: [
      { exhibit: "scoop", text: "Деревянный совок", left: "24%", top: "38%" },
      { exhibit: "woodenware", text: "Кухонная утварь", left: "67%", top: "53%" },
    ],
  },
  {
    image: "photo/DSC02540.JPG",
    alt: "Деталь старинного деревянного ткацкого станка",
    title: "Нити и дерево",
    description: "Загляните в раздел, посвящённый традиционному ручному ткачеству.",
    kicker: "РАЗДЕЛ 02 · РЕМЁСЛА",
    en: {
      title: "Thread and wood",
      description: "Take a closer look at the display devoted to traditional hand weaving.",
      kicker: "SECTION 02 · CRAFTS",
    },
    hotspots: [
      { exhibit: "loom", text: "Ткацкий станок", left: "55%", top: "40%" },
    ],
  },
  {
    image: "photo/DSC02333.JPG",
    alt: "Музейный стенд с биографией первого директора Ивана Петровича Разманова",
    title: "Первый директор",
    description: "История Ивана Петровича Разманова — на музейном стенде о первом директоре.",
    kicker: "РАЗДЕЛ 03 · ЛЕТОПИСЬ ШКОЛЫ",
    en: {
      title: "The first headteacher",
      description: "The museum display shares the story of Ivan Petrovich Razmanov, the school's first headteacher.",
      kicker: "SECTION 03 · SCHOOL CHRONICLE",
    },
    hotspots: [
      { exhibit: "razmanov", text: "История Разманова", left: "44%", top: "36%" },
    ],
  },
  {
    image: "photo/DSC02370.JPG",
    alt: "Деревянный коробок с изделиями из теста и музейной подписью",
    title: "Память родного края",
    description: "Предметы быта и подписи на коми и русском языках сохраняют местные названия.",
    kicker: "РАЗДЕЛ 04 · ТРАДИЦИИ КОМИ",
    en: {
      title: "Stories of the Komi region",
      description: "Household objects and labels in Komi and Russian preserve local names.",
      kicker: "SECTION 04 · KOMI TRADITIONS",
    },
    hotspots: [
      { exhibit: "box", text: "Деревянный коробок", left: "48%", top: "35%" },
      { exhibit: "bucket", text: "Деревянное ведро", left: "66%", top: "59%" },
    ],
  },
];

const translations = {
  en: {
    topline: "Ukhta · Komi Republic · school museum",
    topContact: "Headteacher's phone: to be confirmed ↗",
    navMuseum: "About",
    navTour: "Virtual visit",
    navCollection: "Collection",
    navHistory: "History",
    navContacts: "Contacts",
    languageLabel: "Site language",
    theme: "Theme",
    heroEyebrow: "A place remembered · Ukhta",
    heroTitle: "Stories<br>that <em>stay with us.</em>",
    heroIntro: "The museum of School No. 5, named after Ivan Petrovich Razmanov, brings local history to life through objects and memories shared across generations of pupils.",
    heroButton: "Enter the museum",
    learnMore: "About the museum",
    schoolName: "Municipal School No. 5 named after I. P. Razmanov · Ukhta",
    heroCaption: "Everyday objects · museum collection",
    scrollHint: "Scroll to explore",
    sectionMuseum: "Museum",
    introEyebrow: "More than objects — they are witnesses",
    introTitle: "Every object<br>has <em>a voice.</em>",
    introText: "The collection preserves the school's stories, the memory of its first headteacher, and objects from everyday life and traditional crafts. The museum photographs let you look closely at the exhibits and their original labels.",
    browseCollection: "Explore the collection",
    sectionTour: "Virtual visit",
    tourEyebrow: "Take a closer look",
    tourTitle: "The museum in motion",
    tourNote: "Drag the photograph or choose a section to explore the stories behind the exhibits.",
    viewerLabel: "VIRTUAL GALLERY",
    hotspotScoop: "Wooden scoop",
    hotspotUtensils: "Household utensils",
    viewerInstruction: "Drag the photo to change the view",
    tourChoose: "ROOMS & STORIES",
    scene1Title: "Everyday objects",
    scene1Sub: "Wooden utensils and old cookware",
    scene2Title: "Traditional crafts",
    scene2Sub: "An old hand loom",
    scene3Title: "School chronicle",
    scene3Sub: "The story of Ivan Petrovich Razmanov",
    scene4Title: "Komi traditions",
    scene4Sub: "Objects and memories of the region",
    tourDisclaimer: "An interactive photo visit: browse museum photographs and open the marked exhibits.",
    sectionCollection: "Collection",
    collectionEyebrow: "Look closely and read",
    collectionTitle: "Small witnesses<br>to a larger story",
    collectionNote: "Open a card to see a museum photograph and read the exhibit label.",
    sectionHistory: "Chronicle",
    historyEyebrow: "A name the school remembers",
    historyTitle: "Ivan Petrovich<br><em>Razmanov.</em>",
    historyLead: "The first headteacher of School No. 5 in Ukhta, an educator and a veteran of the Second World War.",
    historyPhotoCaption: "From the museum collection · biographical display",
    historyText: "The museum display says that in 1952 Ivan Petrovich Razmanov became head of the newly opened School No. 5 in Ukhta. It also recounts his wartime service and his work as an educator.",
    readMuseumStory: "Read the museum display",
    schoolEyebrow: "A school with a name and a story",
    schoolTitle: "Municipal School No. 5 named after I. P. Razmanov",
    schoolText: "The school museum preserves memories of the people, everyday life and traditions of Ukhta and the Komi Republic — and invites pupils to discover this history for themselves.",
    sectionContacts: "Get in touch",
    contactsEyebrow: "Come and visit",
    contactsTitle: "History is closer<br><em>than you think.</em>",
    contactsText: "Please ask the school about visiting hours. Contact details and links will be added after they have been confirmed.",
    directorPhone: "Headteacher's phone",
    schoolWebsite: "School website",
    classmates: "Odnoklassniki",
    toBeAdded: "To be confirmed",
    contactNote: "Unverified phone numbers and links are not published. Send the official contacts and they can be added here.",
    footerLine: "Ukhta, Komi Republic · The story continues",
    backToTop: "Back to top ↑",
    museumLabel: "LABEL FROM THE EXHIBITION",
    openPhoto: "Open full photograph",
  },
};

const html = document.documentElement;
const languageSelect = document.querySelector("#language");
const themeToggle = document.querySelector("#theme-toggle");
const collectionGrid = document.querySelector("#collection-grid");
const modal = document.querySelector("#exhibit-modal");
const modalImage = document.querySelector("#modal-image");
const modalKicker = document.querySelector("#modal-kicker");
const modalTitle = document.querySelector("#modal-title");
const modalDescription = document.querySelector("#modal-description");
const modalLabel = document.querySelector("#modal-label");
const modalFullImage = document.querySelector("#modal-full-image");
const languageNote = document.querySelector("#language-note");
const tourImage = document.querySelector("#tour-image");
const tourStage = document.querySelector("#viewer-stage");
const tourDots = document.querySelector("#viewer-dots");
const tourCounter = document.querySelector("#viewer-counter");
const sceneTitle = document.querySelector("#scene-title");
const sceneDescription = document.querySelector("#scene-description");
const sceneKicker = document.querySelector("#scene-kicker");
let currentLanguage = "ru";
let currentScene = 0;
let activeExhibit = exhibits[0];
let lastFocusedElement = null;
let toastTimeout;
let sceneRenderTimeout;

function localized(entry, property) {
  if (currentLanguage === "en" && entry.en?.[property]) return entry.en[property];
  return entry[property];
}

function applyLanguage(language) {
  currentLanguage = language;
  html.lang = language === "en" ? "en" : language === "kv" ? "kv" : "ru";
  const dictionary = translations[language];
  document.querySelectorAll("[data-i18n]").forEach((element) => {
    const key = element.dataset.i18n;
    if (dictionary?.[key]) {
      element.innerHTML = dictionary[key];
    }
  });
  renderCollection();
  renderScene(currentScene);
  if (modal.classList.contains("is-open")) showExhibit(activeExhibit.id, false);
  const isDark = html.dataset.theme === "dark";
  themeToggle.setAttribute(
    "aria-label",
    language === "en"
      ? isDark
        ? "Switch to light theme"
        : "Switch to dark theme"
      : isDark
        ? "Включить светлую тему"
        : "Включить тёмную тему",
  );

  if (language === "kv") {
    showLanguageNote("Перевод на коми язык можно добавить после сверки с носителем языка.");
  }
}

function showLanguageNote(message) {
  window.clearTimeout(toastTimeout);
  languageNote.textContent = message;
  languageNote.classList.add("is-visible");
  toastTimeout = window.setTimeout(() => languageNote.classList.remove("is-visible"), 4400);
}

function renderCollection() {
  collectionGrid.innerHTML = exhibits
    .map((exhibit, index) => `
      <button class="exhibit-card" type="button" data-exhibit="${exhibit.id}" aria-label="${localized(exhibit, "title")}">
        <span class="exhibit-photo">
          <img src="${exhibit.image}" alt="${localized(exhibit, "alt")}" loading="lazy" />
          <span class="exhibit-number">${String(index + 1).padStart(2, "0")}</span>
        </span>
        <span class="exhibit-info">
          <small>${localized(exhibit, "category")}</small>
          <strong>${localized(exhibit, "title")} <span aria-hidden="true">↗</span></strong>
        </span>
      </button>
    `)
    .join("");
}

function renderScene(index, animate = true) {
  currentScene = (index + scenes.length) % scenes.length;
  const scene = scenes[currentScene];
  window.clearTimeout(sceneRenderTimeout);
  if (animate) tourStage.classList.add("is-changing");
  sceneRenderTimeout = window.setTimeout(() => {
    tourImage.src = scene.image;
    tourImage.alt = currentLanguage === "en" ? scene.en?.alt || scene.alt : scene.alt;
    sceneTitle.textContent = localized(scene, "title");
    sceneDescription.textContent = localized(scene, "description");
    sceneKicker.textContent = localized(scene, "kicker");
    tourCounter.textContent = `${String(currentScene + 1).padStart(2, "0")} / ${String(scenes.length).padStart(2, "0")}`;
    document.querySelectorAll(".scene-choice").forEach((button) => {
      const active = Number(button.dataset.scene) === currentScene;
      button.classList.toggle("is-active", active);
      if (active) button.setAttribute("aria-current", "true");
      else button.removeAttribute("aria-current");
    });
    tourDots.querySelectorAll("button").forEach((button, dotIndex) => {
      button.classList.toggle("is-active", dotIndex === currentScene);
      button.setAttribute("aria-label", `Раздел ${dotIndex + 1}`);
      button.setAttribute("aria-pressed", String(dotIndex === currentScene));
    });
    tourStage.querySelectorAll(".hotspot").forEach((button) => button.remove());
    scene.hotspots.forEach((hotspot) => {
      const exhibit = exhibits.find((item) => item.id === hotspot.exhibit);
      if (!exhibit) return;
      const button = document.createElement("button");
      button.className = "hotspot";
      button.type = "button";
      button.dataset.exhibit = exhibit.id;
      button.style.left = hotspot.left;
      button.style.top = hotspot.top;
      button.setAttribute("aria-label", `${currentLanguage === "en" ? "Open exhibit" : "Открыть экспонат"}: ${localized(exhibit, "title")}`);
      const marker = document.createElement("span");
      marker.textContent = "+";
      const label = document.createElement("span");
      label.textContent = currentLanguage === "en" ? exhibit.en.title : hotspot.text;
      button.append(marker, label);
      tourStage.append(button);
    });
    tourStage.classList.remove("is-changing");
  }, animate ? 120 : 0);
}

function showExhibit(id, focus = true) {
  const exhibit = exhibits.find((item) => item.id === id);
  if (!exhibit) return;
  activeExhibit = exhibit;
  if (focus) lastFocusedElement = document.activeElement;
  modalImage.src = exhibit.image;
  modalImage.alt = localized(exhibit, "alt");
  modalKicker.textContent = localized(exhibit, "category");
  modalTitle.textContent = localized(exhibit, "title");
  modalDescription.textContent = localized(exhibit, "description");
  modalLabel.textContent = localized(exhibit, "label");
  modal.setAttribute("aria-hidden", "false");
  modal.classList.add("is-open");
  document.body.style.overflow = "hidden";
  if (focus) modal.querySelector(".modal-close").focus();
}

function closeModal() {
  if (!modal.classList.contains("is-open")) return;
  modal.classList.remove("is-open");
  modal.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
  if (lastFocusedElement instanceof HTMLElement) lastFocusedElement.focus();
}

function createSceneDots() {
  tourDots.innerHTML = scenes
    .map((scene, index) => `<button class="viewer-dot${index === currentScene ? " is-active" : ""}" type="button" data-scene="${index}" aria-label="Раздел ${index + 1}" aria-pressed="${index === currentScene}"></button>`)
    .join("");
}

document.addEventListener("click", (event) => {
  const exhibitButton = event.target.closest("[data-exhibit]");
  if (exhibitButton) {
    showExhibit(exhibitButton.dataset.exhibit);
    return;
  }
  if (event.target.closest("[data-close-modal]")) closeModal();
  const sceneButton = event.target.closest("[data-scene]");
  if (sceneButton) renderScene(Number(sceneButton.dataset.scene));
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") closeModal();
  if (event.target === tourStage && event.key === "ArrowRight") renderScene(currentScene + 1);
  if (event.target === tourStage && event.key === "ArrowLeft") renderScene(currentScene - 1);
});

document.querySelector("#tour-prev").addEventListener("click", () => renderScene(currentScene - 1));
document.querySelector("#tour-next").addEventListener("click", () => renderScene(currentScene + 1));

let pointerStart = null;
tourStage.addEventListener("pointerdown", (event) => {
  if (event.target.closest("button")) return;
  pointerStart = event.clientX;
  tourStage.classList.add("is-dragging");
});
tourStage.addEventListener("pointerup", (event) => {
  if (pointerStart === null) return;
  const distance = event.clientX - pointerStart;
  pointerStart = null;
  tourStage.classList.remove("is-dragging");
  if (Math.abs(distance) > 50) renderScene(currentScene + (distance < 0 ? 1 : -1));
});
tourStage.addEventListener("pointercancel", () => {
  pointerStart = null;
  tourStage.classList.remove("is-dragging");
});

languageSelect.addEventListener("change", (event) => applyLanguage(event.target.value));
themeToggle.addEventListener("click", () => {
  const dark = html.dataset.theme !== "dark";
  html.dataset.theme = dark ? "dark" : "light";
  themeToggle.setAttribute(
    "aria-label",
    currentLanguage === "en"
      ? dark
        ? "Switch to light theme"
        : "Switch to dark theme"
      : dark
        ? "Включить светлую тему"
        : "Включить тёмную тему",
  );
  document.querySelector(".theme-icon").textContent = dark ? "☼" : "◐";
});
modalFullImage.addEventListener("click", () => {
  window.open(activeExhibit.image, "_blank", "noopener");
});

createSceneDots();
renderCollection();
renderScene(0, false);
