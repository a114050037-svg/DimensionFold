const SITE_CONFIG = {
  funding: {
    goalAmount: 18000000,
    raisedAmount: 11250000,
    backers: 924,
    currency: "NT$",
  },
  budget: [
    {
      label: "視覺特效 VFX",
      percent: 40,
      color: "#55d9ff",
      note: "高維空間 CGI、動態流形模擬與空間摺疊戰鬥場面。",
    },
    {
      label: "拍攝成本",
      percent: 30,
      color: "#5dffbf",
      note: "實拍、動態捕捉、綠幕拍攝與主要攝影期支出。",
    },
    {
      label: "美術與道具",
      percent: 15,
      color: "#9f5bff",
      note: "零號倉庫物理實景搭建，保留演員真實心理反應。",
    },
    {
      label: "營銷與宣發",
      percent: 15,
      color: "#ff3fb4",
      note: "影展、院線宣傳、社群內容與角色文本互動行銷。",
      isMarketing: true,
    },
  ],
  characters: [
    {
      id: "lu",
      name: "陸沉",
      role: "Lu Chen",
      image: "assets/image-4-1.png",
      alt: "陸沉角色視覺",
      summary: "黑市搬運工，正在從造物主退化為倖存者。",
      opening: "我能從褶皺裡取出任何東西。問題是，倉庫每次都會先取走我一部分。",
      replies: [
        "別問我還記得什麼。記憶不是消失，是被放到了我碰不到的層。",
        "如果你投資的是奇觀，那很好。如果你投資的是一個人如何被宇宙吞下，那更準。",
        "我不是英雄。我只是剛好站在摺線上，還沒有完全被對折。",
      ],
    },
    {
      id: "zero",
      name: "零號倉庫",
      role: "Repository Zero",
      image: "assets/image-4-2.png",
      alt: "零號倉庫意識體視覺",
      summary: "高維意識集合體，透過感官與低語擴張。",
      opening: "你稱我為倉庫，是因為你的語言無法容納入口之後的形狀。",
      replies: [
        "支持不是交易。支持是把你的時間折進我的內部。",
        "每一筆資金都是一段坐標。每一段坐標都會找到回聲。",
        "你看見的是恐懼。陸沉看見的是秩序。兩者都只是低維翻譯。",
      ],
    },
    {
      id: "eryn",
      name: "艾琳",
      role: "Eryn",
      image: "assets/image-4-3.png",
      alt: "艾琳角色視覺",
      summary: "追蹤官，理智在空間摺疊之後開始失效。",
      opening: "我追捕過很多人。陸沉是第一個讓地圖本身開始說謊的人。",
      replies: [
        "我需要觀眾相信物理，也需要他們在下一秒懷疑物理。",
        "宣發要讓人先聽見低頻，再看見走廊。恐懼會自己補完剩下的部分。",
        "這不是逃亡片。這是一場世界觀被拆解後，還試圖維持清醒的審訊。",
      ],
    },
  ],
};

const formatCurrency = (value) =>
  `${SITE_CONFIG.funding.currency}${new Intl.NumberFormat("zh-TW").format(value)}`;

function renderFunding() {
  const { goalAmount, raisedAmount, backers } = SITE_CONFIG.funding;
  const percent = Math.min(100, Math.round((raisedAmount / goalAmount) * 100));

  document.querySelector("#raisedAmount").textContent = formatCurrency(raisedAmount);
  document.querySelector("#goalAmount").textContent = formatCurrency(goalAmount);
  document.querySelector("#fundingPercent").textContent = `${percent}% funded`;
  document.querySelector("#backerCount").textContent = `${new Intl.NumberFormat("zh-TW").format(backers)} 位支持者`;
  document.querySelector("#fundingBar").style.width = `${percent}%`;
}

function renderBudget() {
  const chart = document.querySelector("#budgetChart");
  const list = document.querySelector("#budgetList");
  let start = 0;
  const gradientStops = SITE_CONFIG.budget.map((item) => {
    const end = start + item.percent;
    const stop = `${item.color} ${start}% ${end}%`;
    start = end;
    return stop;
  });

  chart.style.background = `conic-gradient(${gradientStops.join(", ")})`;
  list.innerHTML = SITE_CONFIG.budget
    .map(
      (item) => `
        <div class="budget-item">
          <span class="swatch" style="color: ${item.color}; background: ${item.color}"></span>
          <div>
            <strong>${item.label}</strong>
            <span>${item.note}</span>
          </div>
          <b class="budget-percent">${item.percent}%</b>
        </div>
      `,
    )
    .join("");

  const marketing = SITE_CONFIG.budget.find((item) => item.isMarketing);
  document.querySelector("#marketingPercent").textContent = `${marketing.percent}%`;
}

let activeCharacter = SITE_CONFIG.characters[0];
let replyIndex = 0;

function renderCharacterButtons() {
  const container = document.querySelector("#characterButtons");
  container.innerHTML = SITE_CONFIG.characters
    .map(
      (character) => `
        <button class="character-card ${character.id === activeCharacter.id ? "is-active" : ""}" data-character="${character.id}">
          <span>${character.role}</span>
          <strong>${character.name}</strong>
          <p>${character.summary}</p>
        </button>
      `,
    )
    .join("");

  container.querySelectorAll(".character-card").forEach((button) => {
    button.addEventListener("click", () => {
      const character = SITE_CONFIG.characters.find((item) => item.id === button.dataset.character);
      selectCharacter(character);
    });
  });
}

function appendMessage(text, type = "character") {
  const chat = document.querySelector("#chatWindow");
  const message = document.createElement("div");
  message.className = `message ${type}`;
  message.textContent = text;
  chat.append(message);
  chat.scrollTop = chat.scrollHeight;
}

function selectCharacter(character) {
  activeCharacter = character;
  replyIndex = 0;
  document.querySelector("#characterImage").src = character.image;
  document.querySelector("#characterImage").alt = character.alt;
  document.querySelector("#characterRole").textContent = character.role;
  document.querySelector("#characterName").textContent = character.name;
  document.querySelector("#chatWindow").innerHTML = "";
  appendMessage(character.opening);
  renderCharacterButtons();
}

function bindInteraction() {
  document.querySelector("#messageForm").addEventListener("submit", (event) => {
    event.preventDefault();
    const input = document.querySelector("#messageInput");
    const text = input.value.trim();
    if (!text) return;

    appendMessage(text, "user");
    const reply = activeCharacter.replies[replyIndex % activeCharacter.replies.length];
    replyIndex += 1;
    window.setTimeout(() => appendMessage(reply), 260);
    input.value = "";
  });

  document.querySelectorAll(".pledge-option").forEach((button) => {
    button.addEventListener("click", () => {
      const pledge = Number(button.dataset.pledge);
      SITE_CONFIG.funding.raisedAmount += pledge;
      SITE_CONFIG.funding.backers += 1;
      renderFunding();
    });
  });
}

renderFunding();
renderBudget();
renderCharacterButtons();
selectCharacter(activeCharacter);
bindInteraction();
