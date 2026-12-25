
/* Birthday website additions
   Open When letters + hidden secret messages + secret counter
*/

(() => {
  function installBirthdayAdditions() {
    const letterPage = document.getElementById("letter");

    if (!letterPage || document.getElementById("openwhen")) return;

    // -------------------------------
    // OPEN WHEN LETTERS
    // -------------------------------

    const openTile = document.createElement("button");
    openTile.className = "tile";
    openTile.type = "button";
    openTile.innerHTML = `
      <span class="emoji">💌</span>
      <h3>Open when...</h3>
      <p>little letters for different moments</p>
    `;

    openTile.addEventListener("click", () => showPage("openwhen"));

    const menu = document.querySelector("#home .menu");
    const letterTile = document.getElementById("letterTile");

    if (menu && letterTile) {
      menu.insertBefore(openTile, letterTile);
    }

    const openPage = document.createElement("section");
    openPage.id = "openwhen";
    openPage.className = "page";

    openPage.innerHTML = `
      <button class="back-btn" type="button"
        onclick="showPage('home')">← Back</button>

      <div class="page-head">
        <div class="tiny-label">A little collection of letters</div>
        <h2>Open when... 💌</h2>
        <p>some words for some particular moments</p>
      </div>

      <div class="open-when-grid" id="openWhenGrid"></div>

      <article class="letter hidden" id="openWhenLetter">
        <button class="back-btn" type="button"
          onclick="closeWhenLetter()">← All letters</button>
        <div class="salutation" id="openWhenTitle"></div>
        <div id="openWhenBody"></div>
      </article>
    `;

    letterPage.parentNode.insertBefore(openPage, letterPage);

    const OPEN_WHEN = [
      {
        icon: "💌",
        title: "Open when you miss me",
        body: "just know that when i'm not here, i'll still be thinking about you."
      },
      {
        icon: "☁️",
        title: "Open when you're sad",
        body: "I'll always be there for you no matter what happens"
      },
      {
        icon: "🌙",
        title: "Open when you can't sleep",
        body: "Chichiii lovess u smmmm and you're literally his everythinggg"
      },
      {
        icon: "😂",
        title: "Open when you need a laugh",
        body: "ur chess games are peak broo"
      }
    ];

    function renderOpenWhen() {
      const grid = document.getElementById("openWhenGrid");

      OPEN_WHEN.forEach((item, index) => {
        const card = document.createElement("button");
        card.type = "button";
        card.className = "envelope-card";

        const icon = document.createElement("span");
        icon.className = "envelope-icon";
        icon.textContent = item.icon;

        const title = document.createElement("h3");
        title.textContent = item.title;

        const hint = document.createElement("p");
        hint.textContent = "Tap to open ♡";

        card.append(icon, title, hint);
        card.addEventListener("click", () => openWhenLetter(index));

        grid.appendChild(card);
      });
    }

    window.openWhenLetter = function(index) {
      const item = OPEN_WHEN[index];
      if (!item) return;

      document.getElementById("openWhenGrid").classList.add("hidden");
      document.getElementById("openWhenLetter").classList.remove("hidden");
      document.getElementById("openWhenTitle").textContent = item.title;

      const body = document.getElementById("openWhenBody");
      body.replaceChildren();

      item.body.split(/\n\s*\n/).forEach(paragraph => {
        const p = document.createElement("p");
        p.textContent = paragraph;
        body.appendChild(p);
      });
    };

    window.closeWhenLetter = function() {
      document.getElementById("openWhenLetter").classList.add("hidden");
      document.getElementById("openWhenGrid").classList.remove("hidden");
    };

    // -------------------------------
    // SECRET MESSAGES
    // -------------------------------

    const SECRET_MESSAGES = [
      "ashleshosaurusssssssssssss",
      "uuuuu soooooooo cutieeeeeeeee",
      "i loveeeeeeeeeee youuuuuuuuuuuuuuu",
      "awaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa",
      "bububububububububuuuuuuuuuu i loveeeeeeee uuuuuuu",
      "total surface area 🔥🔥",
      "qat",
      "cyragg lovesss hiss bubuuuuu",
      "achuuukuttyyyy is peakestttt",
      "remember when achu got wet from dihhh 😝😝",
      "chichiiii lovesss mommyyyyyy",
      "i wannaaaaaaaaaa makee outt with u againnn",
      "we're gonnaaa gettt marriedddd somedayyyy",
      "panda panda panda panda panda pandaaaaaaaaaaaa",
      "mwah mwah mwah mwah mwahhhhhhhhhhhhh"
    ];

    const SECRET_SYMBOLS = [
      "✦", "♡", "✧",
      "☆", "❀",
      "☾", "✿", "♡", "✦",
      "✧", "☆",
      "☁", "♡",
      "✿", "✦"
    ];

    const SECRET_PLACEMENTS = [
      { section: "us", count: 3 },
      { section: "her", count: 2 },
      { section: "story", count: 4 },
      { section: "reasons", count: 2 },
      { section: "little", count: 2 },
      { section: "letter", count: 2 }
    ];

    // -------------------------------
    // SAVED SECRET PROGRESS
    // -------------------------------

    const STORAGE_KEY = "achuBirthdaySecretsFound";

    let discoveredSecrets = new Set();

    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");

      if (Array.isArray(saved)) {
        discoveredSecrets = new Set(
          saved.filter(index =>
            Number.isInteger(index) &&
            index >= 0 &&
            index < SECRET_MESSAGES.length
          )
        );
      }
    } catch (error) {
      discoveredSecrets = new Set();
    }

    // -------------------------------
    // SECRET COUNTER
    // -------------------------------

    function createSecretCounter() {
      const label = document.querySelector(".topbar .tiny-label");

      if (!label || document.getElementById("secretCounterWrap")) return;

      const wrap = document.createElement("div");
      wrap.id = "secretCounterWrap";

      wrap.innerHTML = `
        <button id="secretCounter" type="button"
          aria-expanded="false">
          ♡ 0 / 15 secrets found
        </button>

        <div id="secretHints" hidden>
          <strong>A little treasure hunt ♡</strong>

          <p>There are 15 hidden messages scattered throughout this website.</p>

          <p>Look carefully through:</p>

          <ul>
            <li>Photos of us</li>
            <li>Her photos</li>
            <li>Our timeline</li>
            <li>Reasons</li>
            <li>Little surprises</li>
            <li>The final letter</li>
          </ul>

          <p>Find all 15 to uncover every little message I've left for you.</p>

          <span id="secretHintProgress">0 of 15 discovered ♡</span>
        </div>
      `;

      label.insertAdjacentElement("afterend", wrap);

      document.getElementById("secretCounter").addEventListener("click", () => {
        const hints = document.getElementById("secretHints");
        const button = document.getElementById("secretCounter");

        hints.hidden = !hints.hidden;
        button.setAttribute("aria-expanded", String(!hints.hidden));
      });

      updateSecretCounter();
    }

    function updateSecretCounter() {
      const count = discoveredSecrets.size;

      const counter = document.getElementById("secretCounter");
      const progress = document.getElementById("secretHintProgress");

      if (counter) {
        counter.textContent = `♡ ${count} / 15 secrets found`;
      }

      if (progress) {
        progress.textContent = `${count} of 15 discovered ♡`;
      }
    }

    // -------------------------------
    // SECRET POPUP
    // -------------------------------

    const popup = document.createElement("div");
    popup.id = "secretPopup";
    popup.className = "secret-popup hidden";

    popup.innerHTML = `
      <div class="secret-paper">
        <button type="button" class="secret-close"
          aria-label="Close message">×</button>

        <div class="tiny-label">Something just for you</div>
        <div class="secret-paper-symbol">♡</div>
        <p id="secretPopupText"></p>
      </div>
    `;

    document.body.appendChild(popup);

    popup.querySelector(".secret-close").addEventListener("click", () => {
      popup.classList.add("hidden");
    });

    popup.addEventListener("click", event => {
      if (event.target === popup) {
        popup.classList.add("hidden");
      }
    });

    // -------------------------------
    // REVEAL SECRET
    // -------------------------------

    function revealSecret(index) {
      if (!discoveredSecrets.has(index)) {
        discoveredSecrets.add(index);

        try {
          localStorage.setItem(
            STORAGE_KEY,
            JSON.stringify([...discoveredSecrets])
          );
        } catch (error) {
          console.warn("Could not save secret progress.");
        }
      }

      updateSecretCounter();

      const symbol = document.querySelector(
        '[data-secret-index="' + index + '"]'
      );

      if (symbol) {
        symbol.classList.add("secret-found");
      }

      document.getElementById("secretPopupText").textContent =
        SECRET_MESSAGES[index];

      popup.classList.remove("hidden");
    }

    // -------------------------------
    // PLACE SECRET SYMBOLS
    // -------------------------------

    function addSecretsToSection(sectionId, count, startIndex) {
      const section = document.getElementById(sectionId);

      if (!section) {
        console.warn("Secret section not found:", sectionId);
        return;
      }

      const candidates = Array.from(section.children).filter(element => {
        return !element.classList.contains("back-btn") &&
          !element.classList.contains("page-head") &&
          element.id !== "secretPopup";
      });

      for (let i = 0; i < count; i++) {
        const index = startIndex + i;

        const button = document.createElement("button");
        button.type = "button";
        button.className = "hidden-secret";
        button.textContent = SECRET_SYMBOLS[index];
        button.dataset.secretIndex = index;
        button.setAttribute("aria-label", "Discover a hidden message");

        if (discoveredSecrets.has(index)) {
          button.classList.add("secret-found");
        }

        button.addEventListener("click", () => revealSecret(index));

        if (candidates.length > 0) {
          const target = candidates[
            Math.min(
              candidates.length - 1,
              Math.floor((i + 1) * candidates.length / (count + 1))
            )
          ];

          target.appendChild(button);
        } else {
          section.appendChild(button);
        }
      }
    }

    // Add all 15 symbols.
    let messageIndex = 0;

    SECRET_PLACEMENTS.forEach(placement => {
      addSecretsToSection(
        placement.section,
        placement.count,
        messageIndex
      );

      messageIndex += placement.count;
    });

    // -------------------------------
    // STYLING
    // -------------------------------

    const style = document.createElement("style");

    style.textContent = `
      .open-when-grid {
        display: grid;
        grid-template-columns: repeat(2, minmax(0, 1fr));
        gap: 16px;
        max-width: 800px;
        margin: 28px auto;
      }

      .envelope-card {
        background: var(--ivory);
        color: var(--indigo);
        border: 1px solid var(--lav);
        padding: 24px 14px;
        min-height: 145px;
        cursor: pointer;
        box-shadow: 0 5px 15px #080d2b25;
        transition: transform .2s, box-shadow .2s;
      }

      .envelope-card:hover {
        transform: translateY(-4px) rotate(-1deg);
        box-shadow: var(--shadow);
      }

      .envelope-icon {
        display: block;
        font-size: 34px;
        margin-bottom: 12px;
      }

      .envelope-card h3 {
        font-weight: normal;
        font-size: 19px;
        margin: 0 0 7px;
      }

      .envelope-card p {
        font: 12px Arial, sans-serif;
        color: #59658c;
      }

      /* Hidden-in-plain-sight symbols */

      .hidden-secret {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        width: 27px;
        height: 27px;
        margin: 5px 8px;
        padding: 0;
        border: 0;
        background: transparent;
        color: var(--lav);
        font-size: 20px;
        cursor: pointer;
        opacity: .85;
        transition: transform .2s, color .2s;
        vertical-align: middle;
      }

      .hidden-secret:hover {
        color: var(--ivory);
        transform: scale(1.3) rotate(12deg);
      }

      .hidden-secret.secret-found {
        color: var(--ivory);
        opacity: 1;
      }

      /* Secret message popup */

      .secret-popup {
        position: fixed;
        inset: 0;
        z-index: 99999;
        display: flex;
        align-items: center;
        justify-content: center;
        padding: 20px;
        background: rgba(10, 14, 39, .78);
      }

      .secret-popup.hidden {
        display: none;
      }

      .secret-paper {
        position: relative;
        width: min(420px, 100%);
        min-height: 220px;
        padding: 45px 30px 35px;
        background: var(--ivory);
        color: var(--indigo);
        text-align: center;
        box-shadow: 0 15px 50px #0005;
        animation: secretAppear .25s ease-out;
      }

      .secret-paper-symbol {
        font-size: 30px;
        margin: 15px 0;
      }

      .secret-paper p {
        line-height: 1.8;
        white-space: pre-wrap;
      }

      .secret-close {
        position: absolute;
        top: 10px;
        right: 15px;
        border: 0;
        background: transparent;
        color: var(--indigo);
        font-size: 27px;
        cursor: pointer;
      }

      @keyframes secretAppear {
        from {
          opacity: 0;
          transform: translateY(12px) rotate(-2deg);
        }
        to {
          opacity: 1;
          transform: translateY(0) rotate(0);
        }
      }

      /* Secret counter */

      #secretCounterWrap {
        display: block;
        width: fit-content;
        margin-left: auto;
        text-align: right;
        position: relative;
        z-index: 100;
      }

      #secretCounter {
        background: transparent;
        border: none;
        color: var(--lav);
        font: inherit;
        font-size: 11px;
        cursor: pointer;
        padding: 5px 0;
      }

      #secretHints {
        position: absolute;
        top: 100%;
        right: 0;
        width: 240px;
        max-width: 80vw;
        padding: 16px;
        background: var(--ivory);
        color: var(--night);
        border: 1px solid var(--lav);
        border-radius: 10px;
        text-align: left;
        font-size: 12px;
        line-height: 1.6;
        box-shadow: 0 8px 25px #0004;
      }

      #secretHints[hidden] {
        display: none;
      }

      #secretHints p {
        margin: 8px 0;
      }

      #secretHints ul {
        padding-left: 18px;
      }

      #secretHintProgress {
        color: var(--blue);
        font-weight: bold;
      }

      @media (max-width: 420px) {
        .open-when-grid {
          gap: 10px;
        }

        .envelope-card {
          padding: 18px 10px;
        }
      }
    `;

    document.head.appendChild(style);

    // Create counter and render letters.
    createSecretCounter();
    renderOpenWhen();
  }

  if (document.readyState === "loading") {
    document.addEventListener(
      "DOMContentLoaded",
      installBirthdayAdditions,
      { once: true }
    );
  } else {
    installBirthdayAdditions();
  }
})();
