const categories = { "奶": "鮮奶茶", "果": "果茶 / 茶" };
const drinks = drinkRows.map(([category, shop, name, order = "", custom = "", note = "", tags = []]) => ({
  category, shop, name, order, custom, note, tags,
}));
const knownShops = [...new Set(drinks.map(drink => drink.shop).filter(Boolean))]
  .sort((left, right) => left.localeCompare(right, "zh-Hant"));
const unspecifiedShop = "店家待補";
const shopNames = drinks.some(drink => !drink.shop) ? [...knownShops, unspecifiedShop] : knownShops;
const state = { view: "category", category: "", shop: "", query: "", preference: "" };
const byId = id => document.getElementById(id);
const results = byId("results");
const search = byId("search");
const shopFilter = byId("shop-filter");
const dialog = byId("wheel-dialog");
const disc = byId("wheel-disc");
const spinButton = byId("spin-wheel");
const wheelResult = byId("wheel-result");
const openDrinkWheel = byId("open-wheel");
const openShopWheel = byId("open-shop-wheel");
const shopResultLink = byId("show-wheel-shop");
const messageDialog = byId("message-dialog");
const certificateDialog = byId("certificate-dialog");
const wheelMessages = {
  5: "不要再轉了",
  7: "怎麼還沒決定?",
  10: "你乾脆不要喝",
  15: "==? 講不聽",
  20: "有這樣的堅持做什麼都會成功 (懶得講)",
};
const clickMessages = { 100: "不要再點了", 150: " 你找不到了" };
const otherNameMessage = "你在想什麼?? 以為 serena 可以其他人也可以嗎";
const missingDrinkMessage = "可能是我沒喝到、沒有記憶點、或是很難喝 ";
const givenNames = new Set((
  "alex alice amy andy anna ben bella betty bob brian carol cathy charlie chris claire dan daniel danny david diana " +
  "edward emily emma eric eva gary grace helen henry jack jacob james jane jason jay jenny jessica jim joe john " +
  "julia kate kevin kyle leo lily linda lisa lucas lucy mark mary matt michael mike nina olivia oscar peter rachel " +
  "ryan sam sarah serena sophia steven tina tom tony vivian wendy william"
).split(" "));
const chineseSurnames = "王李張刘劉陳陈楊杨黃黄趙赵吳吴周徐孫孙馬马朱胡郭何高林羅罗鄭郑梁謝谢宋唐許许韓韩鄧邓曹彭曾蕭萧肖蘇苏潘蔡蔣蒋葉叶阮呂吕盧卢丁田程傅沈顏颜方石姚譚谭廖鄒邹熊金陸陆邱丘江尹薛段雷侯龍龙史陶賀贺顧顾毛郝龔龚邵萬万錢钱戴嚴严鍾钟鐘洪余游藍蓝柯詹翁白賴赖簡简杜張范趙趙";
const searchMessages = {
  "6:3816705537": {
    text: "是不是覺得我不在的公司變的很無聊?",
    stickers: ["rabbit-hearts.png", "rabbit-rose.png", "rabbit-sparkles.png"],
  },
  "12:183650562": {
    text: "竟然記得我的姓?",
    stickers: ["rabbit-wink.png"],
  },
  "8:3601192906": {
    text: "連我的工號都知道???",
    stickers: ["rabbit-jump.png", "rabbit-blush.png"],
  },
};
const wheelColors = ["#e4a08b", "#eec665", "#74a686", "#eadea8", "#d98466", "#a2c7a1", "#f4daa1", "#4e8363"];
let wheelPool = [];
let wheelOpener = openDrinkWheel;
let rotation = 0;
let spinAnimation;
let completedSpins = 0;

function element(tag, className, content) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (content) node.textContent = content;
  return node;
}

function normalize(text) {
  return text.normalize("NFKC").toLocaleLowerCase().replace(/\s/g, "");
}

function matchDrink(drink, query) {
  const keywords = [drink.shop || unspecifiedShop, drink.name, drink.order, drink.custom, drink.note, ...drink.tags];
  return normalize(keywords.join(" ")).includes(query);
}

function looksLikePerson(text) {
  const name = text.normalize("NFKC").trim();
  if (/茶|飲|饮|咖啡|奶|果汁|珍珠|波霸|拿鐵|拿铁|茶凍|冬瓜|甘蔗|可可|芋頭|(?:^|\s)(?:tea|coffee|boba|milk|cafe|juice|latte|drinks?)(?:$|\s)/i.test(name)) return false;
  if (/^[\p{Script=Han}]{2,3}$/u.test(name)) {
    return chineseSurnames.includes(name[0]) || /^小[明美華华杰傑芳強强]/.test(name);
  }
  if (/^(?:歐陽|欧阳|司馬|司马|司徒|諸葛|诸葛|上官)[\p{Script=Han}]{1,2}$/u.test(name)) return true;
  if (!/^[A-Za-z]+(?:[-' ][A-Za-z]+){0,3}$/.test(name)) return false;
  const words = name.toLowerCase().split(" ");
  return givenNames.has(words[0].split("-")[0])
    || (words.length > 1 && /^(?:chang|chen|huang|hsu|lee|li|lin|liu|wang|wu|tsai|tseng|yang|zhang|smith|johnson|brown|williams|jones|garcia|martin)$/.test(words.at(-1)));
}

function searchFingerprint(text) {
  const query = text.normalize("NFKC").trim().toLowerCase().replace(/\s+/g, " ");
  let hash = 2166136261;
  for (const character of query) hash = Math.imul(hash ^ character.charCodeAt(0), 16777619);
  return query.length + ":" + (hash >>> 0);
}

function showMessage(message, presentation, stickers = []) {
  byId("secret-message").textContent = message;
  const stickerList = byId("message-stickers");
  stickerList.replaceChildren(...stickers.map(filename => {
    const sticker = element("img");
    sticker.alt = "";
    sticker.decoding = "async";
    sticker.src = "./assets/" + filename;
    return sticker;
  }));
  stickerList.hidden = !stickers.length;
  messageDialog.dataset.presentation = presentation;
  messageDialog.showModal();
}

function matchesPreference(drink) {
  switch (state.preference) {
    case "": return true;
    case "果茶": return drink.category === "果";
    case "鮮奶茶": return drink.category === "奶";
    default: return drink.tags.includes(state.preference);
  }
}

function appendCalories(card, shop, name) {
  const entries = drinkCalories[`${shop}｜${name}`];
  if (!entries) return;
  const list = element("ul", "calorie-list");
  for (const [values, condition, source, url, detail] of entries) {
    const item = element("li", "calorie-entry");
    const link = element("a", "", source);
    link.href = url;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    item.append(element("strong", "", values), element("span", "", `${condition} · `), link);
    if (detail) item.append(element("small", "", detail));
    list.append(item);
  }
  card.append(list);
}

function makeDrinkCard(drink) {
  const card = element("article", "drink-card");
  const meta = element("p", "drink-top");
  meta.append(element("span", "", drink.shop || unspecifiedShop));
  if (state.view === "shop") meta.append(element("span", "", categories[drink.category]));
  card.append(meta, element("h4", "", drink.name));
  const order = [drink.order, drink.custom].filter(Boolean).join(" ｜ ");
  if (order) card.append(element("p", "order", order));
  if (drink.note) card.append(element("p", "drink-note", drink.note));
  appendCalories(card, drink.shop, drink.name);
  return card;
}

function setPressed(groupId, dataKey, value) {
  for (const button of byId(groupId).querySelectorAll("button")) {
    button.setAttribute("aria-pressed", String(button.dataset[dataKey] === value));
  }
}

function render() {
  setPressed("view-switch", "view", state.view);
  setPressed("category-filters", "category", state.category);
  setPressed("preferences", "preference", state.preference);
  byId("category-filters").hidden = state.view !== "category";
  byId("shop-filter-label").hidden = state.view !== "shop";
  shopFilter.value = state.shop;

  const preferenceMatches = drinks.filter(matchesPreference);
  const browsingShops = state.view === "shop";
  const menuDrinks = browsingShops ? drinks : preferenceMatches;
  const query = normalize(state.query);
  const matches = menuDrinks.filter(drink => {
    if (state.view === "category" && state.category && drink.category !== state.category) return false;
    if (state.view === "shop" && state.shop && (drink.shop || unspecifiedShop) !== state.shop) return false;
    return matchDrink(drink, query);
  });

  byId("suggestions").hidden = !state.preference;
  byId("suggestion-summary").textContent = state.preference === "CP 值"
    ? `有 ${preferenceMatches.length} 款，都是 Serena 註記加料不用錢的品項。`
    : `有 ${preferenceMatches.length} 款符合「${state.preference}」。`;
  byId("suggestion-list").replaceChildren(...preferenceMatches.slice(0, 3).map(drink =>
    element("li", "", [drink.shop || unspecifiedShop, drink.name, drink.custom].filter(Boolean).join("・"))));
  byId("more-suggestions").hidden = !preferenceMatches.length;
  openDrinkWheel.disabled = !preferenceMatches.length;
  openShopWheel.disabled = !knownShops.length;

  for (const button of byId("category-filters").querySelectorAll("button")) {
    const category = button.dataset.category;
    button.querySelector("span").textContent = preferenceMatches.filter(drink => !category || drink.category === category).length;
  }
  const activePreference = browsingShops ? "" : state.preference;
  byId("results-count").textContent = `${activePreference ? activePreference + "・" : ""}顯示 ${matches.length} 款推薦`;
  byId("clear-filters").hidden = !(activePreference || state.category || state.shop || state.query);
  results.replaceChildren();
  if (!matches.length) {
    results.append(element("p", "empty", "找不到符合的飲料，試試其他關鍵字或清除篩選。"));
    return;
  }

  const groups = state.view === "category" ? Object.keys(categories) : shopNames;
  for (const group of groups) {
    const items = matches.filter(drink => state.view === "category"
      ? drink.category === group
      : (drink.shop || unspecifiedShop) === group);
    if (!items.length) continue;
    const section = element("section", "drink-group");
    const grid = element("div", "card-grid");
    grid.append(...items.map(makeDrinkCard));
    section.append(element("h3", "group-title", categories[group] || group), grid);
    results.append(section);
  }
}

function resetMenuFilters() {
  state.category = "";
  state.shop = "";
  state.query = "";
  search.value = "";
}

for (const [groupId, key] of [["view-switch", "view"], ["category-filters", "category"], ["preferences", "preference"]]) {
  byId(groupId).addEventListener("click", event => {
    const button = event.target.closest("button");
    if (!button) return;
    const value = button.dataset[key];
    if (key === "preference") {
      state.preference = state.preference === value ? "" : value;
      if (state.view === "category") resetMenuFilters();
    } else if (key === "view" && value !== state.view) {
      state.view = value;
      resetMenuFilters();
    } else {
      state[key] = value;
    }
    render();
  });
}

shopFilter.add(new Option("所有店家", ""));
for (const shop of shopNames) shopFilter.add(new Option(shop, shop));
shopFilter.addEventListener("change", () => {
  state.shop = shopFilter.value;
  state.query = "";
  search.value = "";
  render();
});
search.addEventListener("input", () => {
  state.query = search.value;
  if (state.view === "shop" && normalize(state.query)) state.shop = "";
  render();
});
byId("search-form").addEventListener("submit", event => {
  event.preventDefault();
  const fingerprint = searchFingerprint(search.value);
  const easterEgg = searchMessages[fingerprint];
  const query = normalize(search.value);
  state.query = easterEgg ? "" : search.value;
  if (easterEgg) search.value = "";
  render();
  if (easterEgg) {
    search.focus();
    showMessage(easterEgg.text, "search", easterEgg.stickers);
    discoverEgg("search:" + fingerprint);
  } else if (query && !drinks.some(drink => matchDrink(drink, query))) {
    const person = looksLikePerson(search.value);
    search.focus();
    showMessage(person ? otherNameMessage : missingDrinkMessage, person ? "search" : "search-feedback");
    if (person) discoverEgg("search:other-person");
  }
});
byId("clear-filters").addEventListener("click", () => {
  state.preference = "";
  resetMenuFilters();
  render();
  search.focus();
});
byId("more-suggestions").addEventListener("click", () => {
  state.view = "category";
  resetMenuFilters();
  render();
});

function openWheel(opener, byShop) {
  wheelPool = byShop
    ? knownShops.map(shop => ({ name: shop, shopResult: shop }))
    : drinks.filter(matchesPreference);
  if (!wheelPool.length) return;
  wheelOpener = opener;
  const arc = 360 / wheelPool.length;
  const slices = wheelPool.map((_, index) =>
    `${wheelColors[index % wheelColors.length]} ${index * arc}deg ${(index + 1) * arc}deg`);
  disc.style.background = wheelPool.length > 1
    ? `conic-gradient(${slices.join(", ")})`
    : wheelColors[0];
  disc.style.transform = "";
  rotation = 0;
  completedSpins = 0;
  wheelResult.replaceChildren();
  shopResultLink.hidden = true;
  spinButton.disabled = false;
  spinButton.textContent = "開始轉";
  byId("wheel-title").textContent = byShop ? "店家轉盤" : "手搖飲轉盤";
  byId("wheel-pool").textContent = byShop
    ? `全部推薦店家・${wheelPool.length} 家候選`
    : `${state.preference || "全部推薦"}・${wheelPool.length} 款候選`;
  dialog.showModal();
  spinButton.focus();
}

openDrinkWheel.addEventListener("click", () => openWheel(openDrinkWheel, false));
openShopWheel.addEventListener("click", () => openWheel(openShopWheel, true));
shopResultLink.addEventListener("click", () => {
  resetMenuFilters();
  state.preference = "";
  state.view = "shop";
  state.shop = shopResultLink.dataset.shop;
  dialog.close();
  render();
});

spinButton.addEventListener("click", () => {
  const index = Math.floor(Math.random() * wheelPool.length);
  const drink = completedSpins < 20 ? wheelPool[index] : null;
  const targetAngle = 360 - (index + 0.5) * (360 / wheelPool.length);
  const endRotation = rotation + 4 * 360 + (targetAngle - rotation % 360 + 360) % 360;
  const startTransform = `rotate(${rotation}deg)`;
  const endTransform = `rotate(${endRotation}deg)`;
  spinButton.disabled = true;
  shopResultLink.hidden = true;
  wheelResult.textContent = "轉盤轉動中…";

  const showWinner = () => {
    rotation = endRotation;
    disc.style.transform = endTransform;
    wheelResult.replaceChildren();
    if (drink && !drink.shopResult) wheelResult.append(element("p", "", drink.shop || unspecifiedShop));
    wheelResult.append(element("strong", "", drink?.name || "白開水"));
    const order = [drink?.order, drink?.custom].filter(Boolean).join(" ｜ ");
    if (order) wheelResult.append(element("p", "order", order));
    if (drink?.note) wheelResult.append(element("p", "drink-note", drink.note));
    if (drink?.shopResult) {
      shopResultLink.dataset.shop = drink.shopResult;
      shopResultLink.hidden = false;
    }
    spinButton.textContent = "再轉一次";
    spinButton.disabled = false;
    spinButton.focus();
    completedSpins += 1;
    const message = wheelMessages[completedSpins];
    if (message) {
      showMessage(message, "wheel");
      discoverEgg("wheel:" + completedSpins);
    }
    if (!drink) discoverEgg("wheel:water");
  };

  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || !disc.animate) {
    showWinner();
    return;
  }
  const animation = disc.animate([{ transform: startTransform }, { transform: endTransform }], {
    duration: 1350, easing: "cubic-bezier(.12,.67,.19,1)", fill: "forwards",
  });
  spinAnimation = animation;
  animation.onfinish = () => {
    if (!dialog.open || spinAnimation !== animation) return;
    spinAnimation = null;
    showWinner();
    animation.cancel();
  };
});
dialog.addEventListener("close", () => {
  spinAnimation?.cancel();
  spinAnimation = null;
  wheelOpener.focus();
});

const easterEggs = {
  resignation: {
    image: "./assets/egg-resignation.webp",
    alt: "派大星和章魚哥，字幕寫著「猜誰剛辭職了」",
  },
  bye: {
    image: "./assets/egg-bye.webp",
    alt: "粉紅衣服的貓咪人偶提著行李箱離開辦公室，圖上寫著「漂亮寶貝不幹了 Bye～」",
  },
  briefcase: {
    image: "https://media1.tenor.com/m/xD3otQt9Q2MAAAAd/spongebob-i-quit.gif",
    alt: "章魚哥提著公事包說「I Quit」",
    source: "https://tenor.com/view/spongebob-i-quit-spongebob-movie-squidward-pass-gif-14140714269292708707",
  },
  supper: {
    image: "https://megapx-assets.dcard.tw/images/0dc5bda7-2326-4826-8c3e-53d189f3a2bf/1280.jpeg",
    alt: "離職前在午餐群組傳《最後的晚餐》",
    source: "https://www.dcard.tw/f/funny/p/261393356",
  },
  smile: {
    image: "./assets/egg-resignation-smile.png",
    alt: "同事問為什麼上班滿臉笑容，回答「我要辭職了」",
  },
  packing: {
    image: "./assets/egg-packing-up.png",
    alt: "背著背包的貓咪人偶準備離開辦公室，字幕寫著「收拾東西跑路囉」",
  },
  "before-after": {
    image: "./assets/egg-before-after.png",
    alt: "離職前後對照圖，離職後的人露出笑容",
  },
  "mochi-cat": {
    image: "./assets/mochi-cat.gif",
    alt: "麻糬貓站在燃燒的建築前，下一秒炸成一團",
    source: "https://tenor.com/view/mochi-cat-explode-bye-leaving-gif-23641536",
  },
  "sliding-door-cat": {
    image: "./assets/sliding-door-cat.gif",
    alt: "貓咪從拉門退場，畫面寫著「Annnd I’m out」",
    source: "https://tenor.com/view/reverse-sliding-door-cat-goodbye-im-leaving-gif-14008908189471295666",
  },
  "will-ferrell": {
    image: "./assets/will-ferrell-quit.gif",
    alt: "Will Ferrell 在《Saturday Night Live》一本正經宣布退出演藝圈",
    source: "https://giphy.com/gifs/snl-saturday-night-live-will-ferrell-3o72wqYxrqtJwRtM4w",
  },
};
const eggDialog = byId("egg-dialog");
const eggMedia = byId("egg-media");
const eggSource = byId("egg-source");
let eggTrigger;
let lastTappedEgg;
let taps = 0;
let firstTapTime = 0;

for (const trigger of document.querySelectorAll("[data-egg]")) {
  const { image, alt, source } = easterEggs[trigger.dataset.egg];
  const requiredTaps = Number(trigger.dataset.taps || 1);
  trigger.addEventListener("click", () => {
    const now = performance.now();
    if (lastTappedEgg !== trigger || now - firstTapTime > 2500) {
      lastTappedEgg = trigger;
      taps = 0;
      firstTapTime = now;
    }
    taps += 1;
    if (taps < requiredTaps) return;
    taps = 0;
    eggTrigger = trigger;
    const media = element("img");
    media.alt = alt;
    media.decoding = "async";
    eggSource.hidden = true;
    if (source) {
      eggSource.href = source;
      eggSource.textContent = "到原貼文看「" + alt + "」";
      media.addEventListener("error", () => {
        if (eggMedia.firstElementChild !== media) return;
        media.hidden = true;
        eggSource.hidden = false;
      });
    }
    eggMedia.replaceChildren(media);
    media.src = image;
    eggDialog.showModal();
    discoverEgg("picture:" + trigger.dataset.egg);
  });
}
eggDialog.addEventListener("close", () => {
  eggMedia.replaceChildren();
  eggTrigger?.focus();
});

const eggChecklist = new Set([
  ...Object.keys(easterEggs).map(key => "picture:" + key),
  ...Object.keys(searchMessages).map(key => "search:" + key),
  ...Object.keys(wheelMessages).map(key => "wheel:" + key),
  ...Object.keys(clickMessages).map(key => "click:" + key),
  "search:other-person",
  "wheel:water",
]);
const discoveries = new Set();
const pendingClickMessages = [];
const confettiColors = ["#2d7251", "#f2bc5b", "#e37e68", "#a46c9f", "#96b9a0"];
let clicksWithoutNewEgg = 0;
let celebrated = false;
let certificateReady = false;

function discoverEgg(key) {
  if (eggChecklist.has(key) && !discoveries.has(key)) {
    discoveries.add(key);
    if (!key.startsWith("click:")) {
      clicksWithoutNewEgg = 0;
      pendingClickMessages.length = 0;
    }
  }
  flushPageSurprises();
}

function flushPageSurprises() {
  if (messageDialog.open || eggDialog.open || certificateDialog.open) return;
  if (pendingClickMessages.length) {
    const milestone = pendingClickMessages.shift();
    showMessage(clickMessages[milestone], "click");
    discoverEgg("click:" + milestone);
    return;
  }
  if (dialog.open) return;
  if (certificateReady) {
    certificateReady = false;
    certificateDialog.showModal();
    return;
  }
  if (celebrated || discoveries.size !== eggChecklist.size) return;
  celebrated = true;

  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    certificateDialog.showModal();
    return;
  }
  const celebration = byId("celebration");
  const confetti = byId("confetti");
  for (let piece = 0; piece < 64; piece += 1) {
    const ribbon = element("span", "confetti-piece");
    ribbon.style.left = (piece / 63) * 100 + "%";
    ribbon.style.background = confettiColors[piece % confettiColors.length];
    ribbon.style.animationDelay = (piece % 11) * 65 + "ms";
    ribbon.style.setProperty("--drift", (piece % 2 ? -1 : 1) * (18 + piece % 46) + "px");
    ribbon.style.setProperty("--turn", (piece % 2 ? -1 : 1) * (260 + piece * 13) + "deg");
    confetti.append(ribbon);
  }
  celebration.hidden = false;
  window.setTimeout(() => {
    celebration.hidden = true;
    confetti.replaceChildren();
    certificateReady = true;
    flushPageSurprises();
  }, 4800);
}

for (const modal of [dialog, eggDialog, messageDialog, certificateDialog]) {
  modal.addEventListener("close", flushPageSurprises);
}
document.addEventListener("click", event => {
  if (event.target.closest?.("dialog, #search-form")) return;
  clicksWithoutNewEgg += 1;
  if (clickMessages[clicksWithoutNewEgg] && !discoveries.has("click:" + clicksWithoutNewEgg)) {
    pendingClickMessages.push(clicksWithoutNewEgg);
  }
}, true);
document.addEventListener("click", flushPageSurprises);

for (const { shop, orders, note } of avoidRows) {
  const card = element("article", "avoid-card");
  const list = element("ul");
  for (const order of orders) {
    const item = element("li", "", order);
    appendCalories(item, shop, order.split("・")[0]);
    list.append(item);
  }
  card.append(element("h3", "", shop), list, element("p", "", note));
  byId("avoid-list").append(card);
}
render();
