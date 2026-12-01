"use strict";

const SITE = {
  name: "RL Barbershop",
  phone: {
    display: "+995 593 31-95-17",
    href: "tel:+995593319517"
  },
  whatsappBase: "https://wa.me/995593319517",
  instagram: {
    handle: "@rlbarbershoptbilisi",
    url: "https://www.instagram.com/rlbarbershoptbilisi/"
  },
  coords: {
    lat: "41.697659",
    lng: "44.801947"
  },
  address: {
    ru: "Тбилиси, ул. Реваза Табукашвили, 1",
    en: "1 Revaz Tabukashvili St, Tbilisi",
    street: "Revaz Tabukashvili St, 1",
    city: "Tbilisi",
    country: "GE"
  },
  district: {
    ru: "Мтацминда, 4 минуты от м. Площадь Свободы",
    en: "Mtatsminda, 4 min from Liberty Square metro"
  },
  hours: [
    {
      days: { ru: "Пн-Сб", en: "Mon-Sat" },
      time: "08:00-20:00"
    },
    {
      days: { ru: "Вс", en: "Sun" },
      time: "08:30-20:00"
    }
  ],
  maps: {
    googleCard: "https://www.google.com/maps/search/RL+Barbershop+Revaz+Tabukashvili+Tbilisi/",
    yandexCard: "https://yandex.com/maps/org/rl/111970640804/",
    route: "https://www.google.com/maps/dir/?api=1&destination=41.697659,44.801947",
    osm: "https://www.openstreetmap.org/?mlat=41.697659&mlon=44.801947#map=18/41.697659/44.801947"
  },
  services: [
    {
      id: "haircut",
      name: { ru: "Мужская стрижка", en: "Men's haircut" },
      wa: { ru: "мужскую стрижку", en: "a men's haircut" },
      price: "15-25 ₾"
    },
    {
      id: "beard",
      name: { ru: "Поправка бороды", en: "Beard trim" },
      wa: { ru: "поправку бороды", en: "a beard trim" },
      price: "15-20 ₾"
    },
    {
      id: "shave",
      name: { ru: "Бритьё с лезвием", en: "Razor shave" },
      wa: { ru: "бритьё с лезвием", en: "a razor shave" },
      price: "15 ₾"
    },
    {
      id: "wax",
      name: { ru: "Удаление воском", en: "Wax removal" },
      wa: { ru: "удаление воском", en: "wax removal" },
      price: "10 ₾"
    },
    {
      id: "wash",
      name: { ru: "Помывка головы", en: "Hair wash" },
      wa: { ru: "помывку головы", en: "a hair wash" },
      price: "5 ₾"
    }
  ],
  ratings: [
    {
      source: { ru: "Google Maps", en: "Google Maps" },
      score: "4.5",
      count: 307,
      url: "https://www.google.com/maps/search/RL+Barbershop+Revaz+Tabukashvili+Tbilisi/"
    },
    {
      source: { ru: "Яндекс Карты", en: "Yandex Maps" },
      score: "5.0",
      count: 40,
      url: "https://yandex.com/maps/org/rl/111970640804/"
    },
    {
      source: { ru: "Madloba", en: "Madloba" },
      score: "4.8",
      count: 38,
      url: null
    }
  ],
  reviews: [
    {
      source: "Google Maps",
      url: "https://www.google.com/maps/search/RL+Barbershop+Revaz+Tabukashvili+Tbilisi/",
      text: {
        ru: "Мастер понял, какую стрижку я хочу буквально с пары слов, и делает быстро и очень хорошо. Ухожу каждый раз с отличным настроением",
        en: "The barber understood the haircut I wanted from just a couple of words, and he works quickly and very well. I leave in a great mood every time."
      }
    },
    {
      source: "Google Maps",
      url: "https://www.google.com/maps/search/RL+Barbershop+Revaz+Tabukashvili+Tbilisi/",
      text: {
        ru: "Отличный барбершоп! Прекрасная стрижка и профессиональный сервис по хорошим ценам.",
        en: "Great barbershop! Excellent haircut and professional service at good prices."
      }
    },
    {
      source: "Madloba",
      url: null,
      text: {
        ru: "Отличный сервис, и Ролланд был очень любезен. Я получил фантастическую стрижку.",
        en: "Great service, and Rolland was really nice. I got a fantastic haircut."
      }
    }
  ],
  faq: [
    {
      q: { ru: "Как записаться?", en: "How do I book?" },
      a: {
        ru: "Напишите в WhatsApp или позвоните по номеру {phone}. В прайсе можно нажать на услугу, чтобы открыть чат с готовым сообщением.",
        en: "Message us on WhatsApp or call {phone}. In the price list, tap a service to open a chat with a ready message."
      }
    },
    {
      q: { ru: "Где вы находитесь?", en: "Where are you located?" },
      a: {
        ru: "{address}. Это Мтацминда, четыре минуты пешком от м. Площадь Свободы.",
        en: "{address}. This is Mtatsminda, a four-minute walk from Liberty Square metro station."
      }
    },
    {
      q: { ru: "Когда вы работаете?", en: "What are your hours?" },
      a: {
        ru: "Мы работаем {hours}.",
        en: "We are open {hours}."
      }
    },
    {
      q: { ru: "Сколько стоит стрижка?", en: "How much is a haircut?" },
      a: {
        ru: "Мужская стрижка - {haircutPrice}. Все цены на услуги есть в прайсе выше, стоимость указана в лари.",
        en: "A men's haircut is {haircutPrice}. All service prices are in the list above, in lari."
      }
    },
    {
      q: { ru: "Какие ещё услуги есть?", en: "What other services are available?" },
      a: {
        ru: "Поправка бороды, бритьё с лезвием, удаление воском и помывка головы. Выберите услугу в прайсе и напишите в WhatsApp.",
        en: "Beard trim, razor shave, wax removal and hair wash. Choose a service in the price list and message us on WhatsApp."
      }
    }
  ]
};

const COPY = {
  ru: {
    metaTitle: "RL Barbershop - мужской барбершоп в Тбилиси, Мтацминда",
    metaDescription: "Мужские стрижки, борода и бритьё в RL Barbershop. {address}. 4 минуты от Площади Свободы. Запись в WhatsApp.",
    ogTitle: "RL Barbershop - мужской барбершоп в Тбилиси",
    ogDescription: "Стрижка, борода и бритьё на Мтацминде. 4 минуты от Площади Свободы. Запись в WhatsApp.",
    skip: "Перейти к содержанию",
    brandAria: "RL Barbershop, на главную",
    brandCity: "Тбилиси",
    navAria: "Основная навигация",
    navServices: "Прайс",
    navAbout: "О барбершопе",
    navReviews: "Отзывы",
    navVisit: "Контакты",
    langLabel: "Язык сайта",
    langRu: "Русский",
    langEn: "Английский",
    headerBook: "Записаться",
    heroEyebrow: "Барбершоп · Тбилиси · Мтацминда",
    heroTitleOne: "Стрижка,",
    heroTitleTwo: "борода, бритьё.",
    heroLead: "Мужской барбершоп в четырёх минутах от Площади Свободы. {address}.",
    heroPriceLabel: "Мужская стрижка",
    heroPriceFrom: "от",
    heroCta: "Записаться в WhatsApp",
    heroSecondary: "Смотреть прайс",
    heroWalk: "4 минуты от м. Площадь Свободы",
    plateTop: "RL / БАРБЕРШОП",
    plateSide: "ТБИЛИСИ",
    plateSideShort: "ТБИЛИСИ",
    plateTopShort: "БАРБЕРШОП",
    plateCity: "МТАЦМИНДА",
    plateWalk: "4 МИН ОТ СВОБОДЫ",
    trustTitle: "Оценки гостей",
    reviewWord: "отзывов",
    ratingAria: "{source}: {score} из 5, {count} {reviewWord}. Открыть карточку.",
    servicesEyebrow: "Прайс-лист",
    servicesTitle: "Услуги и цены",
    servicesLead: "Пять услуг, цены в лари. Нажмите на строку, чтобы написать в WhatsApp и выбрать время.",
    servicesNote: "Цены указаны в лари. Нажмите на услугу, чтобы открыть чат с готовым сообщением.",
    serviceLinkAria: "WhatsApp: {service}",
    serviceMessage: "Здравствуйте! Хочу записаться в RL Barbershop на {service}.",
    generalMessage: "Здравствуйте! Хочу записаться в RL Barbershop.",
    aboutEyebrow: "О барбершопе",
    aboutTitle: "Барбершоп на Мтацминде",
    aboutTextOne: "RL Barbershop работает по адресу {address}. Это Мтацминда: четыре минуты пешком от станции метро Площадь Свободы.",
    aboutTextTwo: "Стрижка, борода, бритьё, воск и помывка головы. Всё для точной формы, без лишних процедур.",
    minutesShort: "минуты",
    aboutPlateCaption: "от м. Площадь Свободы",
    hoursTitle: "График работы",
    hoursEveryday: "Каждый день",
    aboutRoute: "Адрес и маршрут",
    reviewsEyebrow: "Отзывы",
    reviewsTitle: "Гости уже сказали",
    reviewsLead: "Реальные отзывы гостей. Источник указан на каждой карточке.",
    reviewSourceAria: "Открыть источник: {source}",
    visitEyebrow: "Как нас найти",
    visitTitle: "Тбилиси, Реваза Табукашвили, 1",
    visitLead: "Мтацминда, четыре минуты пешком от м. Площадь Свободы. Рядом центр города.",
    addressLabel: "Адрес",
    hoursLabel: "Часы работы",
    contactsLabel: "Контакты",
    routeCta: "Построить маршрут",
    visitWa: "Написать в WhatsApp",
    mapTitle: "Карта: RL Barbershop, Тбилиси",
    mapOpenAria: "Открыть карту в OpenStreetMap",
    faqEyebrow: "Вопросы",
    faqTitle: "Коротко о главном",
    faqLead: "Если нужного ответа нет, напишите в WhatsApp. Там же можно выбрать время.",
    footerTagline: "Мужской барбершоп · Тбилиси",
    footerNote: "Тбилиси, Мтацминда",
    dockAria: "Быстрая связь",
    callAria: "Позвонить в RL Barbershop",
    dockBook: "Записаться в WhatsApp",
    langStatus: "Язык страницы: русский"
  },
  en: {
    metaTitle: "RL Barbershop - men's barbershop in Tbilisi, Mtatsminda",
    metaDescription: "Men's haircuts, beard trims and razor shaves at RL Barbershop. {address}. 4 minutes from Liberty Square. Book on WhatsApp.",
    ogTitle: "RL Barbershop - men's barbershop in Tbilisi",
    ogDescription: "Haircuts, beard trims and shaves in Mtatsminda. 4 minutes from Liberty Square. Book on WhatsApp.",
    skip: "Skip to content",
    brandAria: "RL Barbershop, back to top",
    brandCity: "Tbilisi",
    navAria: "Main navigation",
    navServices: "Prices",
    navAbout: "About",
    navReviews: "Reviews",
    navVisit: "Contact",
    langLabel: "Site language",
    langRu: "Russian",
    langEn: "English",
    headerBook: "Book now",
    heroEyebrow: "Barbershop · Tbilisi · Mtatsminda",
    heroTitleOne: "Haircut,",
    heroTitleTwo: "beard, shave.",
    heroLead: "A men's barbershop four minutes from Liberty Square. {address}.",
    heroPriceLabel: "Men's haircut",
    heroPriceFrom: "from",
    heroCta: "Book on WhatsApp",
    heroSecondary: "View prices",
    heroWalk: "4 min from Liberty Square metro",
    plateTop: "RL / BARBERSHOP",
    plateSide: "TBILISI",
    plateSideShort: "TBILISI",
    plateTopShort: "BARBERSHOP",
    plateCity: "MTATSMINDA",
    plateWalk: "4 MIN FROM LIBERTY",
    trustTitle: "Guest ratings",
    reviewWord: "reviews",
    ratingAria: "{source}: {score} out of 5, {count} {reviewWord}. Open listing.",
    servicesEyebrow: "Price list",
    servicesTitle: "Services and prices",
    servicesLead: "Five services, prices in lari. Tap a row to message us on WhatsApp and choose a time.",
    servicesNote: "Prices are in lari. Tap a service to open a chat with a ready message.",
    serviceLinkAria: "WhatsApp: {service}",
    serviceMessage: "Hello! I'd like to book at RL Barbershop for {service}.",
    generalMessage: "Hello! I'd like to book at RL Barbershop.",
    aboutEyebrow: "About",
    aboutTitle: "A barbershop in Mtatsminda",
    aboutTextOne: "RL Barbershop is at {address}. This is Mtatsminda: a four-minute walk from Liberty Square metro station.",
    aboutTextTwo: "Haircut, beard, shave, wax and hair wash. Everything needed for a precise shape, without extras.",
    minutesShort: "min",
    aboutPlateCaption: "from Liberty Square",
    hoursTitle: "Opening hours",
    hoursEveryday: "Every day",
    aboutRoute: "Address and directions",
    reviewsEyebrow: "Reviews",
    reviewsTitle: "What guests say",
    reviewsLead: "Real guest reviews. The source is shown on every card.",
    reviewSourceAria: "Open source: {source}",
    visitEyebrow: "Find us",
    visitTitle: "1 Revaz Tabukashvili St, Tbilisi",
    visitLead: "Mtatsminda, a four-minute walk from Liberty Square metro. Close to the city centre.",
    addressLabel: "Address",
    hoursLabel: "Opening hours",
    contactsLabel: "Contact",
    routeCta: "Get directions",
    visitWa: "Message on WhatsApp",
    mapTitle: "Map: RL Barbershop, Tbilisi",
    mapOpenAria: "Open map in OpenStreetMap",
    faqEyebrow: "Questions",
    faqTitle: "Quick answers",
    faqLead: "If your question is not here, message us on WhatsApp. You can choose a time there too.",
    footerTagline: "Men's barbershop · Tbilisi",
    footerNote: "Tbilisi, Mtatsminda",
    dockAria: "Quick contact",
    callAria: "Call RL Barbershop",
    dockBook: "Book on WhatsApp",
    langStatus: "Page language: English"
  }
};

const ARROW_ICON = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 17 17 7M8 7h9v9"/></svg>';
const LANG_KEY = "rl-barbershop-lang";

const state = {
  lang: getStoredLanguage(),
  openFaq: new Set([0])
};

function getStoredLanguage() {
  try {
    const value = window.localStorage.getItem(LANG_KEY);
    return value === "en" ? "en" : "ru";
  } catch (error) {
    return "ru";
  }
}

function storeLanguage(lang) {
  try {
    window.localStorage.setItem(LANG_KEY, lang);
  } catch (error) {
    // Storage can be unavailable in private mode. The page still works for the session.
  }
}

function currentLang() {
  return state.lang;
}

function localText(value) {
  if (typeof value === "string") return value;
  return value[currentLang()];
}

function format(template, values) {
  return template.replace(/\{(\w+)\}/g, (match, key) => {
    return values[key] === undefined ? match : String(values[key]);
  });
}

function hoursSummary() {
  return SITE.hours
    .map((item) => `${localText(item.days)} ${item.time}`)
    .join(" · ");
}

function hoursSentence() {
  return SITE.hours
    .map((item) => `${localText(item.days)} ${item.time}`)
    .join(", ");
}

function tokens(extra) {
  return Object.assign(
    {
      address: SITE.address[currentLang()],
      phone: SITE.phone.display,
      hours: hoursSentence(),
      hoursShort: hoursSummary(),
      haircutPrice: SITE.services[0].price,
      reviewWord: COPY[currentLang()].reviewWord
    },
    extra || {}
  );
}

function t(key, extra) {
  const dictionary = COPY[currentLang()];
  const template = dictionary[key] || key;
  return format(template, tokens(extra));
}

function whatsappLink(message) {
  return `${SITE.whatsappBase}?text=${encodeURIComponent(message)}`;
}

function setMeta(attribute, value, content) {
  const node = document.querySelector(`meta[${attribute}="${value}"]`);
  if (node) node.setAttribute("content", content);
}

function renderStatic() {
  const lang = currentLang();
  document.documentElement.lang = lang;

  document.title = t("metaTitle");
  setMeta("name", "description", t("metaDescription"));
  setMeta("property", "og:title", t("ogTitle"));
  setMeta("property", "og:description", t("ogDescription"));
  setMeta("property", "og:locale", lang === "ru" ? "ru_RU" : "en_US");

  document.querySelectorAll("[data-i18n]").forEach((node) => {
    node.textContent = t(node.dataset.i18n);
  });

  document.querySelectorAll("[data-i18n-aria]").forEach((node) => {
    node.setAttribute("aria-label", t(node.dataset.i18nAria));
  });

  document.querySelectorAll("[data-lang]").forEach((button) => {
    const active = button.dataset.lang === lang;
    button.classList.toggle("is-active", active);
    button.setAttribute("aria-pressed", String(active));
    button.setAttribute("aria-label", button.dataset.lang === "ru" ? t("langRu") : t("langEn"));
  });

  document.querySelectorAll("[data-wa-general]").forEach((link) => {
    link.href = whatsappLink(t("generalMessage"));
  });

  const heroPrice = document.getElementById("hero-price");
  const heroHours = document.getElementById("hero-hours");
  if (heroPrice) heroPrice.textContent = SITE.services[0].price;
  if (heroHours) heroHours.textContent = hoursSummary();

  const visitAddress = document.getElementById("visit-address");
  if (visitAddress) {
    visitAddress.textContent = SITE.address[lang];
    visitAddress.href = SITE.maps.googleCard;
  }

  const visitDistrict = document.getElementById("visit-district");
  if (visitDistrict) visitDistrict.textContent = SITE.district[lang];

  const phoneNodes = [
    document.getElementById("visit-phone"),
    document.getElementById("footer-phone"),
    document.getElementById("dock-phone")
  ].filter(Boolean);

  phoneNodes.forEach((node) => {
    if (node.id === "visit-phone") node.textContent = SITE.phone.display;
    node.href = SITE.phone.href;
  });

  const instagram = document.getElementById("visit-instagram");
  if (instagram) {
    instagram.href = SITE.instagram.url;
    instagram.querySelector("span").textContent = SITE.instagram.handle;
  }

  const routeLink = document.getElementById("route-link");
  if (routeLink) routeLink.href = SITE.maps.route;

  const mapFrame = document.getElementById("map-iframe");
  if (mapFrame) mapFrame.title = t("mapTitle");

  const mapOpen = document.getElementById("map-open");
  if (mapOpen) {
    mapOpen.href = SITE.maps.osm;
    mapOpen.setAttribute("aria-label", t("mapOpenAria"));
  }

  const footerYear = document.getElementById("footer-year");
  if (footerYear) footerYear.textContent = String(new Date().getFullYear());
}

function renderRatings() {
  const grid = document.getElementById("ratings-grid");
  if (!grid) return;

  const fragment = document.createDocumentFragment();

  SITE.ratings.forEach((rating) => {
    const source = localText(rating.source);
    const node = document.createElement(rating.url ? "a" : "div");
    node.className = "rating";

    if (rating.url) {
      node.href = rating.url;
      node.target = "_blank";
      node.rel = "noopener";
      node.setAttribute(
        "aria-label",
        t("ratingAria", {
          source,
          score: rating.score,
          count: rating.count
        })
      );
    }

    const score = document.createElement("span");
    score.className = "rating__score";
    score.append(document.createTextNode(rating.score));
    const suffix = document.createElement("small");
    suffix.textContent = " / 5";
    score.append(suffix);

    const label = document.createElement("span");
    label.className = "rating__source";
    label.textContent = source;

    const count = document.createElement("span");
    count.className = "rating__count";
    count.textContent = `${rating.count} ${t("reviewWord")}`;

    node.append(score, label, count);
    fragment.append(node);
  });

  grid.replaceChildren(fragment);
}

function renderServices() {
  const list = document.getElementById("services-list");
  if (!list) return;

  const fragment = document.createDocumentFragment();

  SITE.services.forEach((service) => {
    const serviceName = localText(service.name);
    const link = document.createElement("a");
    link.className = "price-row";
    link.href = whatsappLink(t("serviceMessage", { service: localText(service.wa) }));
    link.target = "_blank";
    link.rel = "noopener";
    link.setAttribute("aria-label", t("serviceLinkAria", { service: serviceName }));

    const name = document.createElement("span");
    name.className = "price-row__name";
    name.textContent = serviceName;

    const price = document.createElement("span");
    price.className = "price-row__price";
    price.textContent = service.price;

    const action = document.createElement("span");
    action.className = "price-row__go";
    action.setAttribute("aria-hidden", "true");
    action.innerHTML = ARROW_ICON;

    link.append(name, price, action);
    fragment.append(link);
  });

  list.replaceChildren(fragment);
}

function createHoursRow(item, className) {
  const row = document.createElement("div");
  row.className = className;

  const days = document.createElement("span");
  days.className = "hours__days";
  days.textContent = localText(item.days);

  const time = document.createElement("span");
  time.className = "hours__time";
  time.textContent = item.time;

  row.append(days, time);
  return row;
}

function renderHours() {
  const list = document.getElementById("hours-list");
  if (list) {
    const fragment = document.createDocumentFragment();
    SITE.hours.forEach((item) => fragment.append(createHoursRow(item, "hours__row")));
    list.replaceChildren(fragment);
  }

  const visitHours = document.getElementById("visit-hours");
  if (visitHours) {
    const fragment = document.createDocumentFragment();
    SITE.hours.forEach((item) => fragment.append(createHoursRow(item, "hours__row")));
    visitHours.replaceChildren(fragment);
  }

  const heroHours = document.getElementById("hero-hours");
  if (heroHours) heroHours.textContent = hoursSummary();
}

function renderReviews() {
  const grid = document.getElementById("reviews-grid");
  if (!grid) return;

  const fragment = document.createDocumentFragment();

  SITE.reviews.forEach((review, index) => {
    const article = document.createElement("article");
    article.className = "review";
    if (index === 0) article.classList.add("review--lead");

    const quote = document.createElement("blockquote");
    quote.className = "review__quote";
    quote.textContent = localText(review.text);

    const foot = document.createElement("div");
    foot.className = "review__foot";

    const dot = document.createElement("span");
    dot.className = "review__dot";
    dot.setAttribute("aria-hidden", "true");

    let source;
    if (review.url) {
      source = document.createElement("a");
      source.className = "review__source";
      source.href = review.url;
      source.target = "_blank";
      source.rel = "noopener";
      source.setAttribute("aria-label", t("reviewSourceAria", { source: review.source }));
      source.append(document.createTextNode(review.source));
      source.insertAdjacentHTML("beforeend", ARROW_ICON);
    } else {
      source = document.createElement("span");
      source.className = "review__source";
      source.textContent = review.source;
    }

    foot.append(dot, source);
    article.append(quote, foot);
    fragment.append(article);
  });

  grid.replaceChildren(fragment);
}

function renderFaq() {
  const list = document.getElementById("faq-list");
  if (!list) return;

  if (list.children.length > 0) {
    state.openFaq = new Set(
      Array.from(list.querySelectorAll("details[open]")).map((item) => Number(item.dataset.index))
    );
  }

  const fragment = document.createDocumentFragment();

  SITE.faq.forEach((item, index) => {
    const details = document.createElement("details");
    details.className = "faq-item";
    details.dataset.index = String(index);
    details.open = state.openFaq.has(index);

    const summary = document.createElement("summary");
    const question = document.createElement("span");
    question.textContent = localText(item.q);

    const icon = document.createElement("span");
    icon.className = "faq-icon";
    icon.setAttribute("aria-hidden", "true");

    summary.append(question, icon);

    const answer = document.createElement("div");
    answer.className = "faq-answer";
    answer.textContent = format(localText(item.a), tokens());

    details.append(summary, answer);
    fragment.append(details);
  });

  list.replaceChildren(fragment);
}

function renderAll() {
  renderStatic();
  renderRatings();
  renderServices();
  renderHours();
  renderReviews();
  renderFaq();
}

function setLanguage(lang) {
  if (!COPY[lang] || lang === currentLang()) return;

  state.lang = lang;
  storeLanguage(lang);
  renderAll();

  const status = document.getElementById("lang-status");
  if (status) status.textContent = t("langStatus");
}

function setupLanguageSwitch() {
  document.querySelectorAll("[data-lang]").forEach((button) => {
    button.addEventListener("click", () => setLanguage(button.dataset.lang));
  });
}

function setupReveal() {
  const items = Array.from(document.querySelectorAll(".reveal:not(.is-visible)"));
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (items.length === 0) return;

  if (reducedMotion || !("IntersectionObserver" in window)) {
    items.forEach((item) => item.classList.add("is-visible"));
    return;
  }

  const revealAll = () => {
    items.forEach((item) => item.classList.add("is-visible"));
  };

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      });
    },
    {
      rootMargin: "0px",
      threshold: 0
    }
  );

  items.forEach((item) => observer.observe(item));

  // Safety net: never leave a section invisible if an observer frame is missed.
  window.setTimeout(revealAll, 1200);
  if (document.readyState === "complete") {
    window.setTimeout(revealAll, 300);
  } else {
    window.addEventListener("load", () => window.setTimeout(revealAll, 300), { once: true });
  }
}

function injectSchema() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "HairSalon",
    name: SITE.name,
    telephone: SITE.phone.display,
    priceRange: "5-25 GEL",
    address: {
      "@type": "PostalAddress",
      streetAddress: SITE.address.street,
      addressLocality: SITE.address.city,
      addressCountry: SITE.address.country
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: SITE.coords.lat,
      longitude: SITE.coords.lng
    },
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
        opens: "08:00",
        closes: "20:00"
      },
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: "Sunday",
        opens: "08:30",
        closes: "20:00"
      }
    ],
    sameAs: [
      SITE.instagram.url,
      SITE.maps.googleCard,
      SITE.maps.yandexCard
    ]
  };

  const node = document.createElement("script");
  node.type = "application/ld+json";
  node.textContent = JSON.stringify(schema);
  document.head.append(node);
}

setupLanguageSwitch();
renderAll();
setupReveal();
injectSchema();
