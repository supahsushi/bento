const categories = [
  ["utilities", "Utilities", "Keeps the lights glowing and cheers whenever the meter behaves."],
  ["internet", "Internet", "Carries every signal safely through the bento, one happy connection at a time."],
  ["phone", "Phone", "Never misses a call, a text or the perfect time to say hello."],
  ["streaming", "Streaming", "Queues up cozy watch nights and always remembers the next episode."],
  ["apps", "Apps", "Keeps every download tidy, updated and ready for a little tap."],
  ["aiProductivity", "AI & Productivity", "Turns bright ideas into tiny, achievable plans."],
  ["wellness", "Wellness", "Reminds the whole crew to breathe, rest and sip something warm."],
  ["fitness", "Fitness", "Small but mighty, with enough energy for one more cheerful rep."],
  ["creditCard", "Credit Card", "Guards every statement and keeps spending from getting slippery."],
  ["shopping", "Shopping", "Brings a careful list, a roomy basket and excellent bargain instincts."],
  ["foodDining", "Food & Dining", "Knows that every good plan deserves a delicious little reward."],
  ["sportsEvents", "Sports & Events", "Shows up early, cheers loudly and keeps every ticket safe."],
  ["autoTransportation", "Auto & Transportation", "Gets the bento crew where they need to go, right on schedule."],
  ["securityPrivacy", "Security & Privacy", "Protects private details with a brave heart and a very serious pose."],
  ["other", "Other", "Happily holds every surprise that does not fit in another compartment."]
];

const packs = {
  sushi: {
    title: "Sushi Champloo", kicker: "Always included",
    description: "The original crew that gave Bento its heart. Fifteen sushi friends turn bill categories into a lunchbox you can read at a glance.",
    prefix: "BentoCategory", folder: "sushi",
    dishes: ["Unagi power nigiri", "Ika signal nigiri", "Tako telephone nigiri", "Saba streaming nigiri", "California roll app buddy", "Onigiri idea helper", "Cucumber roll wellness buddy", "Ebi fitness nigiri", "Maguro card keeper", "Rainbow roll shopper", "Salmon dining roll", "Hanami dango fan", "Scallop commuter nigiri", "Inari privacy guardian", "Rainbow roll surprise"],
    japanese: ["うなぎの握り", "いかの握り", "たこの握り", "さばの握り", "カリフォルニアロール", "おにぎり", "きゅうり巻き", "えびの握り", "まぐろの握り", "レインボーロール", "サーモンロール", "花見だんご", "ほたての握り", "いなり寿司", "レインボーロール"]
  },
  chicken: {
    title: "Chicken Bento", kicker: "Pick one to keep free",
    description: "A warm, hearty crew of grilled, crispy and cozy chicken dishes. Each one has a different silhouette for quick category spotting.",
    prefix: "Chicken", folder: "chicken",
    dishes: ["Omelet-wrapped chicken power buddy", "Chicken gyoza Wi-Fi buddy", "Tsukune telephone cup", "Karaage theater bucket", "Chicken katsu app burger", "Oyakodon idea bowl", "Grilled chicken salad cup", "Chicken weightlifter", "Katsu card wallet", "Croquette shopping basket", "Chicken curry plate", "Victory chicken wings", "Teriyaki chicken wrap car", "Chicken rice shield", "Mystery karaage bento"],
    japanese: ["鶏肉のオムレツ包み", "鶏餃子", "つくねカップ", "からあげバケツ", "チキンカツバーガー", "親子丼", "グリルチキンサラダ", "力持ちチキン", "カツのカード入れ", "コロッケかご", "チキンカレー", "手羽先", "照り焼きチキンラップ", "鶏そぼろの盾", "からあげ弁当"]
  },
  fish: {
    title: "Fish Bento", kicker: "Pick one to keep free",
    description: "A bright seaside assortment with salmon, mackerel, cod, tuna and more, all packed into category-sized adventures.",
    prefix: "Fish", folder: "fish",
    dishes: ["Lightning grilled salmon", "Mackerel Wi-Fi miso cup", "Kamaboko telephone", "Mackerel streaming box", "Taiyaki app tile", "Black cod productivity bowl", "Steamed cod with green tea", "Tuna steak weightlifter", "Tuna tataki card wallet", "Fish market basket", "Yellowtail restaurant platter", "Fish croquette trophy", "Salmon bento car", "Cod fish-cake shield", "Mystery fish bento"],
    japanese: ["焼き鮭", "さばの味噌汁", "かまぼこ電話", "さばの配信ボックス", "たい焼き", "銀だら丼", "蒸しだらと緑茶", "まぐろステーキ", "まぐろのたたき", "魚市場のかご", "ぶりの定食", "魚のコロッケ", "鮭弁当カー", "たらのかまぼこ盾", "おまかせ魚弁当"]
  },
  vegetarian: {
    title: "Vegetarian Bento", kicker: "Pick one to keep free",
    description: "Colorful vegetables, tofu, mochi and tea-time treats make this garden crew cozy, expressive and easy to recognize.",
    prefix: "Vegetarian", folder: "vegetarian",
    dishes: ["Roasted Japanese sweet potato", "Miso soup Wi-Fi cup", "Strawberry mochi telephone", "Edamame theater snack box", "Pumpkin korokke app tray", "Tofu soboro idea bowl", "Silken tofu tea companion", "Grilled eggplant weightlifter", "Beet croquette card wallet", "Vegetable market basket", "Vegetable curry bowl", "Lotus-root tempura trophy", "Teriyaki tofu bento car", "Vegetable onigiri guardian", "Dango tea-time companion"],
    japanese: ["焼きいも", "味噌汁", "いちご大福", "枝豆のおやつ箱", "かぼちゃコロッケ", "豆腐そぼろ丼", "絹ごし豆腐とお茶", "焼きなす", "ビーツコロッケ", "野菜市場のかご", "野菜カレー", "れんこんの天ぷら", "照り焼き豆腐弁当", "野菜おにぎり", "だんごとお茶"]
  },
  assorted: {
    title: "Assorted Bento", kicker: "Pick one to keep free",
    description: "The anything-goes lunchbox, starring the famous octopus hotdog, omurice car, takoyaki trophy and a navy mystery bundle.",
    prefix: "Assorted", folder: "assorted",
    dishes: ["Lightning ebi fry", "Ramen Wi-Fi cup", "Octopus hotdog telephone", "Tamagoyaki cinema projector", "Four-compartment app bento", "Curry-rice robot assistant", "Ochazuke tea companion", "Tsukune weightlifter", "Umeboshi card purse", "Bento shopping basket", "Hambāgu (Hamburger) Teishoku", "Takoyaki trophy", "Omurice bento car", "Tonkatsu shield guardian", "Furoshiki mystery bento bundle"],
    japanese: ["エビフライ", "ラーメン", "たこさんウインナー", "卵焼き", "四つ仕切り弁当", "カレーライス", "お茶漬け", "つくね", "梅干しの小銭入れ", "お弁当かご", "ハンバーグ定食", "たこ焼き", "オムライス", "とんかつ", "風呂敷包み"]
  }
};

const accents = {
  sushi: ["#A85B23", "#8AB5D1", "#E76A78", "#476B93", "#E89434", "#4A453B", "#7AA859", "#D6503F", "#C93139", "#B67A3C", "#D87943", "#D59B32", "#D68A58", "#6B7A4D", "#E0694B"],
  chicken: ["#F0B52A", "#D99A52", "#C96B2F", "#E83B2F", "#E8751A", "#E3A21A", "#6FAE3D", "#6B9E3C", "#E6482E", "#D96A1F", "#B86A2C", "#C86F27", "#D98235", "#8A6A24", "#E94732"],
  fish: ["#F27A3D", "#4E78A0", "#F06A8B", "#D94736", "#D99A2B", "#7B4B2E", "#78A84B", "#D9574D", "#D33B3B", "#C9904D", "#D98240", "#D5A52E", "#C64C3A", "#557A67", "#355D7D"],
  vegetarian: ["#8E4A74", "#4E8E87", "#E8798C", "#C63E36", "#D78322", "#28252D", "#8AAA66", "#6D437D", "#B62F42", "#B9823E", "#A64C2E", "#D7A52D", "#9D3A2E", "#4D493E", "#C96D89"],
  assorted: ["#E3A52C", "#D95942", "#E85332", "#D49A27", "#B5332F", "#7A3D2B", "#839B64", "#A96235", "#B92E42", "#B77C3D", "#87513B", "#D7A32A", "#D88C25", "#8A4B2D", "#304A78"]
};

const suffixes = ["Utilities", "Internet", "Phone", "Streaming", "Apps", "AIProductivity", "Wellness", "Fitness", "CreditCard", "Shopping", "FoodDining", "SportsEvents", "AutoTransportation", "SecurityPrivacy", "Other"];
const grid = document.querySelector("#crew-grid");

function showPack(packID) {
  const pack = packs[packID];
  document.querySelector("#pack-title").textContent = pack.title;
  document.querySelector("#pack-kicker").textContent = pack.kicker;
  document.querySelector("#pack-description").textContent = pack.description;
  grid.setAttribute("aria-label", `${pack.title} mascots`);
  grid.replaceChildren(...categories.map((category, index) => {
    const [id, label, bio] = category;
    const article = document.createElement("article");
    article.className = "crew-card";
    article.style.setProperty("--accent", accents[packID][index]);
    const imageName = `${pack.prefix}${suffixes[index]}.webp`;
    article.innerHTML = `
      <div class="mascot-stage"><img src="assets/${pack.folder}/${imageName}?v=2" alt="${pack.dishes[index]} mascot for ${label}" width="360" height="360" loading="lazy"></div>
      <div class="crew-copy">
        <span class="category-label">${label}</span>
        <h3>${pack.dishes[index]}</h3>
        <p class="japanese-name" lang="ja">${pack.japanese[index]}</p>
        <p>${bio}</p>
      </div>`;
    return article;
  }));
  document.querySelectorAll(".pack-tab").forEach(tab => {
    const active = tab.dataset.pack === packID;
    tab.classList.toggle("active", active);
    tab.setAttribute("aria-selected", active ? "true" : "false");
  });
}

document.querySelectorAll(".pack-tab").forEach(tab => tab.addEventListener("click", () => showPack(tab.dataset.pack)));
showPack("sushi");
