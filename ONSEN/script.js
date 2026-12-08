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
    "rooms.perNight": "/ night",
    "rooms.discountTen": "10% OFF",
    "rooms.discountFifteen": "15% OFF",
    "rooms.sizeLarge": "42 m²",
    "rooms.sizeCorner": "48 m²",
    "rooms.sizeMedium": "32 m²",
    "rooms.sizeTatami": "28 m²",
    "rooms.maxTwo": "最大2名",
    "rooms.maxThree": "最大3名",
    "rooms.maxFour": "最大4名",
    "rooms.twinBeds": "ツインベッド2台",
    "rooms.wifi": "無料Wi-Fi",
    "rooms.nonSmoking": "禁煙",
    "rooms.privateBath": "専用バス",
    "rooms.gardenView": "庭園ビュー",
    "rooms.aircon": "空調完備",
    "rooms.safe": "客室金庫",
    "rooms.tatami": "畳敷き",
    "rooms.breakfast": "朝食付き",
    "rooms.available": "予約可能",
    "rooms.detailEyebrow": "客室詳細",
    "rooms.includesHeading": "利用可能な設備",
    "rooms.bookThisRoom": "この部屋を予約",
    "rooms.sizeLarge": "42 m²",
    "rooms.sizeCorner": "48 m²",
    "rooms.sizeMedium": "32 m²",
    "rooms.sizeTatami": "28 m²",
    "rooms.maxTwo": "Max 2 guests",
    "rooms.maxThree": "Max 3 guests",
    "rooms.maxFour": "Max 4 guests",
    "rooms.twinBeds": "2 twin beds",
    "rooms.wifi": "Free Wi-Fi",
    "rooms.nonSmoking": "Non-smoking",
    "rooms.privateBath": "Private bath",
    "rooms.gardenView": "Garden view",
    "rooms.aircon": "Air conditioning",
    "rooms.safe": "In-room safe",
    "rooms.tatami": "Tatami flooring",
    "rooms.breakfast": "Breakfast included",
    "rooms.available": "Available",
    "rooms.detailEyebrow": "ROOM DETAILS",
    "rooms.includesHeading": "Available amenities",
    "rooms.bookThisRoom": "Book this room",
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
    "menu.eyebrow": "FROM THE SEASON",
    "menu.heading": "Dining menu",
    "menu.copy": "Seasonal ingredients, carefully prepared and served in the quiet elegance of FUMEIKAN.",
    "menu.breakfastLabel": "BREAKFAST · 07:30–10:00",
    "menu.breakfastTitle": "Japanese Morning Set",
    "menu.breakfastPrice": "¥4,500 per person",
    "menu.breakfastOne": "Grilled seasonal fish",
    "menu.breakfastOneDetail": "daikon · grated yam",
    "menu.breakfastTwo": "Kyo-yasai simmered dish",
    "menu.breakfastTwoDetail": "seasonal Kyoto vegetables",
    "menu.breakfastThree": "Rice, miso soup and pickles",
    "menu.breakfastThreeDetail": "Kyoto-style red miso",
    "menu.breakfastFour": "Soft-boiled farm egg",
    "menu.breakfastFourDetail": "nori · fresh wasabi",
    "menu.dinnerLabel": "DINNER · 18:00–21:00",
    "menu.dinnerTitle": "Seasonal Kaiseki",
    "menu.dinnerPrice": "From ¥12,000 per person",
    "menu.dinnerOne": "Sakizuke",
    "menu.dinnerOneDetail": "seasonal appetizer",
    "menu.dinnerTwo": "Mukozuke",
    "menu.dinnerTwoDetail": "chef’s sashimi selection",
    "menu.dinnerThree": "Takiawase",
    "menu.dinnerThreeDetail": "simmered mountain vegetables",
    "menu.dinnerFour": "Yakimono",
    "menu.dinnerFourDetail": "chargrilled fish",
    "menu.dinnerFive": "Rice, miso soup and pickles",
    "menu.dinnerFiveDetail": "finished with seasonal dessert",
    "menu.drinksLabel": "DRINKS &amp; TEA",
    "menu.drinksTitle": "Selected Pairings",
    "menu.drinksPrice": "¥3,500–¥8,000",
    "menu.drinkOne": "Kyoto craft sake",
    "menu.drinkOneDetail": "served by the glass",
    "menu.drinkTwo": "Japanese whisky",
    "menu.drinkTwoDetail": "highball or straight",
    "menu.drinkThree": "Local tea selection",
    "menu.drinkThreeDetail": "sencha · hojicha · matcha",
    "menu.drinkFour": "Zero-proof pairing",
    "menu.drinkFourDetail": "seasonal juice and tea",
    "menu.note": "Menu items and ingredients may change with the season. Please mention allergies or dietary preferences when booking.",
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
    "onsen.eyebrow": "A MOMENT IN WARM WATER",
    "onsen.heading": "Onsen, close to nature.",
    "onsen.copy": "Take in two open-air Japanese hot-spring settings framed by forest, stone and flowing water—a reminder to slow down.",
    "onsen.forestCaption": "Forest-side rotenburo · Takanoyu",
    "onsen.riverCaption": "Hot spring beside a mountain stream",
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
    "booking.payment": "Payment method",
    "booking.paymentBank": "Bank transfer",
    "booking.paymentKonbini": "Convenience store",
    "booking.paymentCash": "Cash at the property",
    "booking.paymentNote": "Payment details will be securely confirmed after availability is checked.",
    "booking.cancelHeading": "Need to cancel a booking?",
    "booking.cancelPolicy": "For cancellations or changes to your stay dates, guest count, or number of rooms, cancellation fees are calculated based on your check-in date.",
    "booking.cancelRate.early": "8 days or more before check-in: No fee",
    "booking.cancelRate.week": "7–4 days before check-in: 30% of the accommodation fee",
    "booking.cancelRate.mid": "3–2 days before check-in: 50% of the accommodation fee",
    "booking.cancelRate.eve": "The day before check-in: 80% of the accommodation fee",
    "booking.cancelRate.day": "On the day of check-in: 100% of the accommodation fee",
    "booking.cancelRate.noShow": "No-show without notice: 100% of the accommodation fee",
    "booking.cancelNote.price": "Cancellation fees are calculated from the total accommodation price at booking, including service charges and consumption tax.",
    "booking.cancelNote.meals": "For plans including dinner or breakfast, the same policy applies because ingredients are arranged in advance.",
    "booking.cancelReference": "Booking reference",
    "booking.cancelEmail": "Email used for booking",
    "booking.cancelReason": "Reason",
    "booking.cancelReasonPlaceholder": "Tell us why you need to cancel",
    "booking.cancelButton": "Cancel booking",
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
    "rooms.perNight": "/ 泊",
    "rooms.discountTen": "10% OFF",
    "rooms.discountFifteen": "15% OFF",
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
    "menu.eyebrow": "旬の恵み",
    "menu.heading": "お食事メニュー",
    "menu.copy": "旬の素材を丁寧に調理し、楓明館の静かな空間でお楽しみいただけます。",
    "menu.breakfastLabel": "朝食 · 07:30–10:00",
    "menu.breakfastTitle": "和朝食セット",
    "menu.breakfastPrice": "お一人様 ¥4,500",
    "menu.breakfastOne": "季節の焼き魚",
    "menu.breakfastOneDetail": "大根 · とろろ",
    "menu.breakfastTwo": "京野菜の煮物",
    "menu.breakfastTwoDetail": "旬の京都野菜",
    "menu.breakfastThree": "ご飯、味噌汁、お新香",
    "menu.breakfastThreeDetail": "京都風赤味噌",
    "menu.breakfastFour": "温泉卵",
    "menu.breakfastFourDetail": "海苔 · 生わさび",
    "menu.dinnerLabel": "夕食 · 18:00–21:00",
    "menu.dinnerTitle": "季節の会席料理",
    "menu.dinnerPrice": "お一人様 ¥12,000～",
    "menu.dinnerOne": "先付",
    "menu.dinnerOneDetail": "季節の前菜",
    "menu.dinnerTwo": "向付",
    "menu.dinnerTwoDetail": "本日の刺身盛り合わせ",
    "menu.dinnerThree": "煮物",
    "menu.dinnerThreeDetail": "山菜と季節野菜",
    "menu.dinnerFour": "焼物",
    "menu.dinnerFourDetail": "炭火焼き魚",
    "menu.dinnerFive": "ご飯、味噌汁、お新香",
    "menu.dinnerFiveDetail": "季節のデザート",
    "menu.drinksLabel": "お飲み物・お茶",
    "menu.drinksTitle": "お料理に合うペアリング",
    "menu.drinksPrice": "¥3,500～¥8,000",
    "menu.drinkOne": "京都産クラフト酒",
    "menu.drinkOneDetail": "グラスでご提供",
    "menu.drinkTwo": "ジャパニーズウイスキー",
    "menu.drinkTwoDetail": "ハイボールまたはストレート",
    "menu.drinkThree": "京都茶のセレクション",
    "menu.drinkThreeDetail": "煎茶 · ほうじ茶 · 抹茶",
    "menu.drinkFour": "ノンアルコールペアリング",
    "menu.drinkFourDetail": "季節のジュースと茶",
    "menu.note": "メニューや食材は季節により変更になる場合があります。アレルギーや食事のご希望はご予約時にお知らせください。",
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
    "onsen.eyebrow": "湯けむりに包まれるひととき",
    "onsen.heading": "自然に寄り添う温泉。",
    "onsen.copy": "森や石、清流に囲まれた日本の露天風呂の風景をご紹介します。ゆっくりと心をほどくひとときを。",
    "onsen.forestCaption": "森に佇む露天風呂・高湯温泉",
    "onsen.riverCaption": "山あいの清流に寄り添う温泉",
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
    "booking.payment": "お支払い方法",
    "booking.paymentBank": "銀行振込",
    "booking.paymentKonbini": "コンビニ決済",
    "booking.paymentCash": "宿泊施設で現金払い",
    "booking.paymentNote": "空室確認後、安全な方法でお支払い方法を案内いたします。",
    "booking.cancelHeading": "ご予約のキャンセル",
    "booking.cancelPolicy": "ご予約の取消し、または宿泊日・人数・客室数の変更につきましては、チェックイン日を基準として以下のキャンセル料を申し受けます。",
    "booking.cancelRate.early": "8日前まで：無料",
    "booking.cancelRate.week": "7日前～4日前：宿泊料金の30%",
    "booking.cancelRate.mid": "3日前～2日前：宿泊料金の50%",
    "booking.cancelRate.eve": "前日：宿泊料金の80%",
    "booking.cancelRate.day": "当日：宿泊料金の100%",
    "booking.cancelRate.noShow": "ご連絡なしの不泊：宿泊料金の100%",
    "booking.cancelNote.price": "キャンセル料の算出対象は、予約時の宿泊料金（サービス料・消費税等を含むプラン料金）です。",
    "booking.cancelNote.meals": "夕食・朝食付きプランの場合も、食材手配の都合上、上記規定が適用されます。",
    "booking.cancelReference": "予約番号",
    "booking.cancelEmail": "予約時のメールアドレス",
    "booking.cancelReason": "キャンセル理由",
    "booking.cancelReasonPlaceholder": "キャンセル理由をご記入ください",
    "booking.cancelButton": "予約をキャンセル",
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

const cancellationForm = document.querySelector("#cancellation-form");
const cancelMessage = document.querySelector("#cancel-message");

if (cancellationForm && cancelMessage) {
  cancellationForm.addEventListener("submit", (event) => {
    event.preventDefault();
    if (!cancellationForm.reportValidity()) return;

    const isJapanese = document.documentElement.lang === "ja";
    const confirmed = window.confirm(
      isJapanese
        ? "この予約をキャンセルしてもよろしいですか？"
        : "Are you sure you want to cancel this booking?"
    );

    if (!confirmed) return;

    cancellationForm.reset();
    cancelMessage.textContent = isJapanese
      ? "キャンセル依頼を受け付けました。キャンセル内容はご登録のメールアドレスに確認します。"
      : "Your cancellation request has been submitted. We’ll send confirmation to the booking email.";
  });
}

const roomDialog = document.querySelector("#room-dialog");
const roomDialogPhoto = document.querySelector("#room-dialog-photo");
const roomDialogTitle = document.querySelector("#room-dialog-title");
const roomDialogPrice = document.querySelector("#room-dialog-price");
const roomDialogSpec = document.querySelector("#room-dialog-spec");
const roomDialogAmenities = document.querySelector("#room-dialog-amenities");
const roomDialogBook = document.querySelector("#room-dialog-book");
const roomDialogClose = document.querySelector(".room-dialog-close");
const roomSelect = document.querySelector("#room");
let selectedRoom = "";

document.querySelectorAll(".room-image").forEach((roomLink) => {
  roomLink.addEventListener("click", (event) => {
    event.preventDefault();

    const card = roomLink.closest(".room-card");
    if (!card || !roomDialog) return;

    const photo = roomLink.querySelector("img");
    const title = card.querySelector("h3");
    const price = card.querySelector(".room-info > p");
    const spec = card.querySelector(".room-spec");
    const amenityKeys = (roomLink.dataset.amenities || "").split("|").filter(Boolean);
    const currentTranslations = translations[document.documentElement.lang] || translations.en;

    selectedRoom = roomLink.dataset.room;
    roomDialogPhoto.src = photo?.src || "";
    roomDialogPhoto.alt = photo?.alt || selectedRoom;
    roomDialogTitle.textContent = title?.textContent.trim() || selectedRoom;
    roomDialogPrice.innerHTML = price?.innerHTML || "";
    roomDialogSpec.innerHTML = spec?.innerHTML || "";
    roomDialogAmenities.innerHTML = "";

    amenityKeys.forEach((key) => {
      const detail = document.createElement("li");
      detail.dataset.i18n = key;
      detail.textContent = currentTranslations[key] || key;
      roomDialogAmenities.appendChild(detail);
    });

    if (typeof roomDialog.showModal === "function") {
      roomDialog.showModal();
    } else {
      roomDialog.setAttribute("open", "");
    }
  });
});

if (roomDialogClose && roomDialog) {
  roomDialogClose.addEventListener("click", () => {
    if (typeof roomDialog.close === "function") {
      roomDialog.close();
    } else {
      roomDialog.removeAttribute("open");
    }
  });
}

if (roomDialog && roomDialogBook && roomSelect) {
  roomDialog.addEventListener("click", (event) => {
    if (event.target === roomDialog) {
      if (typeof roomDialog.close === "function") {
        roomDialog.close();
      } else {
        roomDialog.removeAttribute("open");
      }
    }
  });

  roomDialogBook.addEventListener("click", () => {
    roomSelect.value = selectedRoom;
    if (typeof roomDialog.close === "function") {
      roomDialog.close();
    } else {
      roomDialog.removeAttribute("open");
    }
    document.querySelector("#booking")?.scrollIntoView({ behavior: "smooth" });
    roomSelect.focus({ preventScroll: true });
  });
}