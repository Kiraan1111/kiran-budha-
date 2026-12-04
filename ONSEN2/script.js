const menuToggle = document.querySelector(".menu-toggle");
const primaryNav = document.querySelector(".primary-nav");

if (menuToggle && primaryNav) {
  menuToggle.addEventListener("click", () => {
    const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
    menuToggle.setAttribute("aria-expanded", String(!isOpen));
    menuToggle.setAttribute("aria-label", isOpen ? "Open navigation" : "Close navigation");
    primaryNav.classList.toggle("is-open", !isOpen);
  });

  primaryNav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      primaryNav.classList.remove("is-open");
      menuToggle.setAttribute("aria-expanded", "false");
      menuToggle.setAttribute("aria-label", "Open navigation");
    });
  });
}

const translations = {
  en: {
    "header.tagline": "Modern Ryokan",
    "nav.stay": "Stay",
    "nav.rooms": "Rooms",
    "nav.dining": "Dining",
    "nav.experiences": "Experiences",
    "nav.reviews": "Reviews",
    "nav.book": "Book your stay",
    "hero.eyebrow": "A QUIETER SIDE OF KYOTO",
    "hero.title": "A modern ryokan,<br>quietly immersive.",
    "hero.description": "Minimal design, warm hospitality, and seasonal kaiseki—steps away from nature.",
    "hero.searchLabel": "Your travel dates",
    "hero.searchPlaceholder": "Search dates, guests, room type",
    "hero.searchButtonAria": "Check availability",
    "hero.viewRooms": "View rooms",
    "hero.checkAvailability": "Check availability",
    "hero.tag.stay": "Stay",
    "hero.tag.explore": "Explore",
    "hero.tag.unwind": "Unwind",
    "rooms.eyebrow": "ROOMS &amp; RATES",
    "rooms.heading": "Featured stays",
    "rooms.copy": "Curated rooms designed with tatami calm and contemporary comfort.",
    "rooms.compare": "Compare plans",
    "rooms.all": "See all rooms",
    "stay.eyebrow": "THOUGHTFUL BY DESIGN",
    "stay.heading": "Your stay, designed in layers.",
    "stay.copy": "From check-in to bedtime—every detail feels intentional and effortless.",
    "stay.arrival.label": "01 / ARRIVAL",
    "stay.arrival.title": "Check-in at Your Pace",
    "stay.arrival.text": "A quiet tea greeting and a guided overview of your room—designed for a calm arrival.",
    "stay.arrival.tag1": "Flexible",
    "stay.arrival.tag2": "Guided",
    "stay.table.label": "02 / AT THE TABLE",
    "stay.table.title": "Seasonal Kaiseki",
    "stay.table.text": "Chef-led courses featuring local ingredients, plating that feels both minimal and expressive.",
    "stay.table.tag1": "Local",
    "stay.table.tag2": "Seasonal",
    "stay.slow.label": "03 / SLOW DOWN",
    "stay.slow.title": "Onsen &amp; Private Soaks",
    "stay.slow.text": "Warmth, clean design, and gentle lighting, plus select rooms with private bathing options.",
    "stay.slow.tag1": "Onsen",
    "stay.slow.tag2": "Private",
    "stay.out.label": "04 / OUT &amp; ABOUT",
    "stay.out.title": "Gentle Experiences",
    "stay.out.text": "Tea, lantern walks, river air. Daily offerings that balance culture and comfort—choose what fits your mood.",
    "stay.out.tag1": "Tea Ritual",
    "stay.out.tag2": "Art Walk",
    "reviews.eyebrow": "KIND WORDS",
    "reviews.heading": "Guest reviews",
    "reviews.copy": "Loved for atmosphere, food, and attentive service—verified stays.",
    "reviews.leave": "Leave a review",
    "reviews.more": "Read more",
    "reviews.one": "The kaiseki was stunning—modern plating but deeply traditional flavors. The room was a little haven.",
    "reviews.two": "Beautiful lighting and thoughtful amenities. Our private bath was the perfect end to each day.",
    "reviews.three": "Check-in was effortless, and the staff explained everything without rushing. A truly restful stay.",
    "reviews.four": "A great balance of contemporary design and ryokan warmth. Quiet nights, lovely mornings.",
    "reviews.five": "Every detail felt considered, from the tea on arrival to the view over the garden.",
    "reviews.six": "We came to slow down, and FUMEIKAN made that feel wonderfully easy.",
    "included.eyebrow": "A LITTLE MORE, INCLUDED",
    "included.heading": "What’s included",
    "included.copy": "Everything you need for a comfortable, modern ryokan experience.",
    "included.dinnerTitle": "Dinner: Kaiseki",
    "included.dinnerCopy": "Seasonal course",
    "included.breakfastTitle": "Breakfast",
    "included.breakfastCopy": "Traditional Japanese set",
    "included.vegTitle": "Vegetarian options available",
    "included.vegCopy": "Just let us know",
    "included.teaTitle": "Tea set &amp; amenities",
    "included.teaCopy": "Thoughtful essentials",
    "quote.text": "“A contemporary ryokan that respects tradition—crafted for quiet luxury, seasonal flavor, and warm hospitality.”",
    "quote.mark": "— THE FUMEIKAN WAY —",
    "booking.heroEyebrow": "LET US PLAN YOUR STAY",
    "booking.heroHeading": "Request a booking quote",
    "booking.heroCopy": "Tell us your dates and preferences. We’ll confirm room availability and dietary needs.",
    "booking.stamp": "STAY AWHILE",
    "booking.checkin": "Check-in date",
    "booking.checkout": "Check-out date",
    "booking.guests": "Guests",
    "booking.guestsPlaceholder": "e.g. 2 adults",
    "booking.childrenPolicy": "Children policy available on request.",
    "booking.room": "Room preference",
    "booking.anyRoom": "Any room",
    "booking.dietary": "Dietary preference",
    "booking.dietaryPlaceholder": "e.g. Vegetarian, allergies",
    "booking.dietaryNote": "We’ll adjust kaiseki if possible.",
    "booking.email": "Contact email",
    "booking.emailPlaceholder": "you@example.com",
    "booking.notes": "Anything else we should know?",
    "booking.notesPlaceholder": "A special occasion, accessibility needs, or a question...",
    "booking.reset": "Reset",
    "booking.submit": "Send request",
    "booking.flexible": "Flexible? Add a note below.",
    "location.text": "Located at 3 Chome-23-16 Hongo, Bunkyo City, Tokyo 113-0033.",
    "location.link": "Explore the neighborhood",
    "footer.tagline": "Modern Ryokan",
    "footer.hours": "Hours: 09:00–20:00 (Front desk)",
    "footer.address": "Address: 3 Chome-23-16 Hongo, Bunkyo City, Tokyo 113-0033",
    "footer.phone": "Phone: 0120160350",
    "footer.emailLabel": "Email:",
    "footer.copyright": "© 2026 FUMEIKAN. All rights reserved."
  },
  ja: {
    "header.tagline": "現代の旅籠",
    "nav.stay": "宿泊",
    "nav.rooms": "客室",
    "nav.dining": "食事",
    "nav.experiences": "体験",
    "nav.reviews": "口コミ",
    "nav.book": "宿を予約する",
    "hero.eyebrow": "静かな京都の奥地",
    "hero.title": "静かな旅籠、<br>心を整えるひととき。",
    "hero.description": "洗練された空間と温かなおもてなし。季節の会席を楽しめる、自然に寄り添う宿です。",
    "hero.searchLabel": "旅行日程",
    "hero.searchPlaceholder": "日程、人数、部屋タイプを検索",
    "hero.searchButtonAria": "空室確認",
    "hero.viewRooms": "客室を見る",
    "hero.checkAvailability": "空室を確認",
    "hero.tag.stay": "宿泊",
    "hero.tag.explore": "散策",
    "hero.tag.unwind": "癒し",
    "rooms.eyebrow": "客室・料金",
    "rooms.heading": "おすすめの宿泊プラン",
    "rooms.copy": "畳の落ち着きと現代的な快適さを兼ね備えた客室をご用意しています。",
    "rooms.compare": "プラン比較",
    "rooms.all": "客室一覧",
    "stay.eyebrow": "丁寧に整えられた滞在",
    "stay.heading": "一層深まる、心安らぐ宿泊体験。",
    "stay.copy": "チェックインから就寝まで、すべての時間がやさしく整えられています。",
    "stay.arrival.label": "01 / 到着",
    "stay.arrival.title": "自分のペースでチェックイン",
    "stay.arrival.text": "静かな茶のひとときと、部屋のご案内で、落ち着いた時間をお過ごしください。",
    "stay.arrival.tag1": "柔軟",
    "stay.arrival.tag2": "ガイド付き",
    "stay.table.label": "02 / 食卓",
    "stay.table.title": "季節の会席料理",
    "stay.table.text": "地元食材を活かしたお料理は、余白のある美しさと繊細な味わいを大切にしています。",
    "stay.table.tag1": "地元産",
    "stay.table.tag2": "季節感",
    "stay.slow.label": "03 / くつろぎ",
    "stay.slow.title": "温泉と私湯",
    "stay.slow.text": "やわらかな光と清らかな空間で、選べるプライベートな湯をお楽しみください。",
    "stay.slow.tag1": "温泉",
    "stay.slow.tag2": "私湯",
    "stay.out.label": "04 / 外の時間",
    "stay.out.title": "やさしい体験",
    "stay.out.text": "茶の時間、灯りの散歩、川辺の風。文化と休息の両立を感じられる日々をお楽しみください。",
    "stay.out.tag1": "茶の儀式",
    "stay.out.tag2": "アート散歩",
    "reviews.eyebrow": "お客様の声",
    "reviews.heading": "ゲストレビュー",
    "reviews.copy": "雰囲気、食事、丁寧なサービスに高い評価をいただいています。",
    "reviews.leave": "レビューを残す",
    "reviews.more": "もっと見る",
    "reviews.one": "会席料理は見事で、現代的な盛り付けの中にも伝統の深みがありました。部屋は小さな静かな楽園でした。",
    "reviews.two": "照明が美しく、設備も丁寧でした。私湯で一日の終わりを優雅に過ごせました。",
    "reviews.three": "チェックインはスムーズで、スタッフの方が急がず丁寧に説明してくださいました。まさに心休まる滞在でした。",
    "reviews.four": "現代的なデザインと旅籠の温もりがとてもよく調和していました。静かな夜と気持ちよい朝が印象的です。",
    "reviews.five": "茶のひとときから庭の景色まで、細部まで丁寧に設計されていてとても落ち着きました。",
    "reviews.six": "ゆっくり過ごしたくて訪れましたが、FUMEIKANはその想いにぴったりの場所でした。",
    "included.eyebrow": "さらに充実した内容",
    "included.heading": "内容紹介",
    "included.copy": "心地よい現代の旅籠をお楽しみいただくための設備とサービスをご用意しています。",
    "included.dinnerTitle": "夕食：会席料理",
    "included.dinnerCopy": "季節のコース料理",
    "included.breakfastTitle": "朝食",
    "included.breakfastCopy": "和食の定食",
    "included.vegTitle": "ベジタリアン対応可",
    "included.vegCopy": "お気軽にご相談ください",
    "included.teaTitle": "茶器とアメニティ",
    "included.teaCopy": "心遣いのある必需品",
    "quote.text": "「伝統を尊重しながら、静かな贅沢と季節の豊かさを大切にした現代的な旅籠。」",
    "quote.mark": "— FUMEIKANの想い —",
    "booking.heroEyebrow": "ご滞在のご相談",
    "booking.heroHeading": "ご予約のご相談",
    "booking.heroCopy": "ご希望のご日程やご要望をお知らせください。空室と食事のご希望を確認いたします。",
    "booking.stamp": "ゆったりお過ごしください",
    "booking.checkin": "チェックイン日",
    "booking.checkout": "チェックアウト日",
    "booking.guests": "ご宿泊人数",
    "booking.guestsPlaceholder": "例：2名",
    "booking.childrenPolicy": "子ども料金は別途ご案内いたします。",
    "booking.room": "ご希望の部屋",
    "booking.anyRoom": "部屋を選ばない",
    "booking.dietary": "食事のご希望",
    "booking.dietaryPlaceholder": "例：ベジタリアン、アレルギー",
    "booking.dietaryNote": "会席料理は可能な範囲で調整いたします。",
    "booking.email": "メールアドレス",
    "booking.emailPlaceholder": "you@example.com",
    "booking.notes": "その他ご要望はございますか？",
    "booking.notesPlaceholder": "ご記念日、バリアフリーのご要望、質問など",
    "booking.reset": "リセット",
    "booking.submit": "送信する",
    "booking.flexible": "柔軟に対応可能です。備考をご入力ください。",
    "location.text": "所在地：〒113-0033 東京都文京区本郷3丁目23-16。",
    "location.link": "周辺を探す",
    "footer.tagline": "現代の旅籠",
    "footer.hours": "受付時間：09:00〜20:00",
    "footer.address": "所在地：〒113-0033 東京都文京区本郷3丁目23-16",
    "footer.phone": "電話：0120160350",
    "footer.emailLabel": "メール：",
    "footer.copyright": "© 2026 FUMEIKAN. All rights reserved."
  }
};

const langSelect = document.querySelector("#lang-select");

const updateReviewsButtonLabel = (lang) => {
  const reviewsToggle = document.querySelector("#reviews-toggle");
  if (!reviewsToggle) return;

  const isExpanded = reviewsToggle.getAttribute("aria-expanded") === "true";
  reviewsToggle.textContent = translations[lang]?.["reviews.more"] || (isExpanded ? "Read more" : "Show less");
  if (lang === "ja") {
    reviewsToggle.textContent = isExpanded ? translations.ja["reviews.more"] : "閉じる";
  }
};

const applyLanguage = (lang) => {
  const selectedTranslations = translations[lang] || translations.en;

  document.documentElement.lang = lang;
  if (langSelect) {
    langSelect.value = lang;
  }

  document.querySelectorAll("[data-i18n]").forEach((element) => {
    const value = selectedTranslations[element.dataset.i18n];
    if (value) {
      element.innerHTML = value;
    }
  });

  document.querySelectorAll("[data-i18n-placeholder]").forEach((element) => {
    const value = selectedTranslations[element.dataset.i18nPlaceholder];
    if (value) {
      element.placeholder = value;
    }
  });

  document.querySelectorAll("[data-i18n-aria]").forEach((element) => {
    const value = selectedTranslations[element.dataset.i18nAria];
    if (value) {
      element.setAttribute("aria-label", value);
    }
  });

  updateReviewsButtonLabel(lang);
};

if (langSelect) {
  langSelect.addEventListener("change", (event) => {
    applyLanguage(event.target.value);
  });
}

applyLanguage("en");

document.querySelector("#availability-search").addEventListener("submit", (event) => {
  event.preventDefault();
  document.querySelector("#booking").scrollIntoView({ behavior: "smooth" });
  document.querySelector("#checkin").focus({ preventScroll: true });
});

const reviewsToggle = document.querySelector("#reviews-toggle");
const reviewGrid = document.querySelector(".review-grid");

if (reviewsToggle && reviewGrid) {
  reviewsToggle.addEventListener("click", () => {
    const isExpanded = reviewsToggle.getAttribute("aria-expanded") === "true";
    reviewsToggle.setAttribute("aria-expanded", String(!isExpanded));
    const currentLang = document.documentElement.lang || "en";
    const label = currentLang === "ja" ? (isExpanded ? "もっと見る" : "閉じる") : (isExpanded ? "Read more" : "Show less");
    reviewsToggle.textContent = label;
    reviewGrid.classList.toggle("is-expanded", !isExpanded);
  });
}

const bookingForm = document.querySelector("#booking-form");
const checkinInput = document.querySelector("#checkin");
const checkoutInput = document.querySelector("#checkout");
const formMessage = document.querySelector("#form-message");

if (checkinInput && checkoutInput) {
  checkinInput.addEventListener("change", () => {
    checkoutInput.min = checkinInput.value;
    if (checkoutInput.value && checkoutInput.value <= checkinInput.value) {
      checkoutInput.value = "";
    }
  });
}

if (bookingForm && formMessage && checkoutInput) {
  bookingForm.addEventListener("reset", () => {
    formMessage.textContent = "";
    checkoutInput.removeAttribute("min");
  });

  bookingForm.addEventListener("submit", (event) => {
    event.preventDefault();
    if (!bookingForm.reportValidity()) return;

    if (checkoutInput.value <= checkinInput.value) {
      const isJapanese = document.documentElement.lang === "ja";
      checkoutInput.setCustomValidity(isJapanese ? "チェックアウト日はチェックイン日より後の日付を選択してください。" : "Choose a check-out date after your check-in date.");
      checkoutInput.reportValidity();
      checkoutInput.setCustomValidity("");
      return;
    }

    const formData = new FormData(bookingForm);
    const guestCount = Number(formData.get("guests"));
    if (!Number.isInteger(guestCount) || guestCount < 1 || guestCount > 12) {
      const guestField = document.querySelector("#guests");
      guestField.setCustomValidity(document.documentElement.lang === "ja" ? "1〜12名の範囲で入力してください。" : "Enter a guest count from 1 to 12.");
      guestField.reportValidity();
      guestField.setCustomValidity("");
      return;
    }

    bookingForm.reset();
    formMessage.textContent = document.documentElement.lang === "ja"
      ? "ありがとうございます。ご予約のご相談を受け付けました。コンシェルジュよりご連絡いたします。"
      : "Thank you—your quote request is ready. Our concierge will be in touch shortly.";
  });
}