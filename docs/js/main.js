const TEXTS = {
  ko: {
    app_name: "괴물여관 친구들",
    tagline: "괴물 친구와 함께하는 집중 타이머",
    friends_title: "집중을 마치면 친구가 놀러 와요",
    game: "나만의 개성을 담은 괴물 숙소를 만드세요.\n오늘은 어떤 손님이 찾아올까요?",
    wishlist: "스팀에서 찜하기",
    privacy: "개인정보처리방침",
  },
  en: {
    app_name: "Monsterest Friends",
    tagline: "Focus with a monster friend",
    friends_title: "Finish a session, and a friend drops by",
    game: "Manage a monster-friendly inn.\nWhat kind of monster guest will visit today?",
    wishlist: "Wishlist on Steam",
    privacy: "Privacy Policy",
  },
  ja: {
    app_name: "モンスター宿屋 フレンズ",
    tagline: "モンスターのお友だちといっしょに集中できるタイマー",
    friends_title: "集中をやりとげると、友だちが遊びに来ます",
    game: "モンスターたちのための宿屋を経営しましょう。\n今日はどんなモンスターのお客さんがやって来るでしょう？",
    wishlist: "Steamでウィッシュリストに追加",
    privacy: "プライバシーポリシー",
  },
};

const SAVED_LANGUAGE = "monsterest-timer-language";

function preferredLanguage() {
  const asked = new URLSearchParams(location.search).get("lang");
  const saved = localStorage.getItem(SAVED_LANGUAGE);
  const candidates = [asked, saved, ...navigator.languages].filter(Boolean);
  for (const candidate of candidates) {
    const code = candidate.slice(0, 2).toLowerCase();
    if (TEXTS[code]) {
      return code;
    }
  }
  return "en";
}

function showLanguage(lang) {
  const texts = TEXTS[lang];
  document.documentElement.lang = lang;
  document.title = texts[document.documentElement.dataset.title || "app_name"];
  document.querySelector('meta[name="description"]').content = texts.tagline;
  for (const element of document.querySelectorAll("[data-text]")) {
    element.textContent = texts[element.dataset.text];
  }
  for (const element of document.querySelectorAll("[data-only]")) {
    element.hidden = element.dataset.only !== lang;
  }
  for (const image of document.querySelectorAll("img[data-src]")) {
    image.src = image.dataset.src.replace("{lang}", lang);
  }
  for (const button of document.querySelectorAll(".languages button")) {
    button.setAttribute("aria-current", String(button.dataset.lang === lang));
  }
}

function carryTouchpointToSteam() {
  const touchpoint = new URLSearchParams(location.search).get("utm_campaign") || "";
  if (!/^[a-z_]{1,32}$/.test(touchpoint)) {
    return;
  }
  const link = document.getElementById("wishlist");
  if (!link) {
    return;
  }
  const steam = new URL(link.href);
  steam.searchParams.set("utm_medium", "app");
  steam.searchParams.set("utm_campaign", touchpoint);
  link.href = steam.href;
}

for (const button of document.querySelectorAll(".languages button")) {
  button.addEventListener("click", () => {
    localStorage.setItem(SAVED_LANGUAGE, button.dataset.lang);
    showLanguage(button.dataset.lang);
  });
}

showLanguage(preferredLanguage());
carryTouchpointToSteam();
