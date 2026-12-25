/* Birthday website additions:
   Open when... + Secret messages

   Add this file beside index.html, then include:
   <script src="./birthday-additions.js"></script>
   immediately before </body>.
*/

(() => {
  function installBirthdayAdditions() {
    const menu = document.querySelector("#home .menu");
    const letterPage = document.getElementById("letter");

    if (!menu || !letterPage || document.getElementById("openwhen")) return;

    // Add two new homepage tiles before Final Surprise.
    const letterTile = document.getElementById("letterTile");

    const openTile = document.createElement("button");
    openTile.className = "tile";
    openTile.type = "button";
    openTile.innerHTML = `
      <span class="emoji">💌</span>
      <h3>Open when...</h3>
      <p>little letters for different moments</p>
    `;
    openTile.addEventListener("click", () => showPage("openwhen"));

    const secretTile = document.createElement("button");
    secretTile.className = "tile";
    secretTile.type = "button";
    secretTile.innerHTML = `
      <span class="emoji">✨</span>
      <h3>Secret messages</h3>
      <p>15 little things hidden for you</p>
    `;
    secretTile.addEventListener("click", () => showPage("secrets"));

    menu.insertBefore(openTile, letterTile);
    menu.insertBefore(secretTile, letterTile);

    // Styling for the new sections.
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

      .envelope-card .envelope-icon {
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

      .secret-progress {
        text-align: center;
        color: var(--lav);
        font: 13px Arial, sans-serif;
        margin: 20px 0;
      }

      .secret-grid {
        display: grid;
        grid-template-columns: repeat(5, minmax(0, 1fr));
        gap: 13px;
        max-width: 750px;
        margin: 25px auto;
      }

      .secret-star {
        aspect-ratio: 1;
        border: 1px solid var(--lav);
        background: var(--indigo);
        color: var(--ivory);
        font-size: 28px;
        cursor: pointer;
        transition: transform .2s, background .2s;
      }

      .secret-star:hover {
        background: var(--blue);
        transform: scale(1.08);
      }

      .secret-star.discovered {
        background: var(--ivory);
        color: var(--indigo);
      }

      .secret-star:focus-visible,
      .envelope-card:focus-visible {
        outline: 3px solid var(--lav);
        outline-offset: 3px;
      }

      @media (max-width: 420px) {
        .open-when-grid {
          gap: 10px;
        }

        .secret-grid {
          gap: 8px;
        }
      }
    `;

    document.head.appendChild(style);

    // Create Open When page.
    const openPage = document.createElement("section");
    openPage.id = "openwhen";
    openPage.className = "page";

    openPage.innerHTML = `
      <button class="back-btn" type="button"
        onclick="showPage('home')">
        ← Back
      </button>

      <div class="page-head">
        <div class="tiny-label">A little collection of letters</div>
        <h2>Open when... 💌</h2>
        <p>some words for some particular moments</p>
      </div>

      <div class="open-when-grid" id="openWhenGrid"></div>

      <article class="letter hidden" id="openWhenLetter">
        <button class="back-btn" type="button"
          onclick="closeWhenLetter()">
          ← All letters
        </button>

        <div class="salutation" id="openWhenTitle"></div>
        <div id="openWhenBody"></div>
      </article>
    `;

    // Create Secret Messages page.
    const secretPage = document.createElement("section");
    secretPage.id = "secrets";
    secretPage.className = "page";

    secretPage.innerHTML = `
      <button class="back-btn" type="button"
        onclick="showPage('home')">
        ← Back
      </button>

      <div class="page-head">
        <div class="tiny-label">A little secret</div>
        <h2>Secret messages ✨</h2>
        <p>15 little messages waiting to be found</p>
      </div>

      <div class="secret-progress" id="secretProgress">
        0 of 15 discovered ♡
      </div>

      <div class="secret-grid" id="secretGrid"></div>

      <article class="letter hidden" id="secretMessage">
        <button class="back-btn" type="button"
          onclick="closeSecretMessage()">
          ← Back to the stars
        </button>

        <div class="salutation">A little secret ♡</div>
        <p id="secretMessageText"></p>
      </article>
    `;

    // Insert both pages before the existing final letter.
    letterPage.parentNode.insertBefore(openPage, letterPage);
    letterPage.parentNode.insertBefore(secretPage, letterPage);

    // EDIT THESE LETTERS.
    const OPEN_WHEN = [
      {
        icon: "💌",
        title: "Open when you miss me",
        body: `[Write your personal letter here.]`
      },
      {
        icon: "☁️",
        title: "Open when you're sad",
        body: `[Write a comforting message here.]`
      },
      {
        icon: "🌙",
        title: "Open when you can't sleep",
        body: `[Write a little bedtime message here.]`
      },
      {
        icon: "😂",
        title: "Open when you need a laugh",
        body: `[Write a funny memory or message here.]`
      }
    ];

    // EDIT THESE 15 SECRET MESSAGES.
    const SECRET_MESSAGES = [
      "[Secret message 1]",
      "[Secret message 2]",
      "[Secret message 3]",
      "[Secret message 4]",
      "[Secret message 5]",
      "[Secret message 6]",
      "[Secret message 7]",
      "[Secret message 8]",
      "[Secret message 9]",
      "[Secret message 10]",
      "[Secret message 11]",
      "[Secret message 12]",
      "[Secret message 13]",
      "[Secret message 14]",
      "[Secret message 15]"
    ];

    const SECRET_SYMBOLS = [
      "✦", "♡", "✧", "✿", "☆",
      "☾", "❀", "✦", "♡", "✧",
      "☆", "✿", "☁", "♡", "✦"
    ];

    const discoveredSecrets = new Set();

    // Render the four Open When cards.
    function renderOpenWhen() {
      const grid = document.getElementById("openWhenGrid");
      grid.replaceChildren();

      OPEN_WHEN.forEach((item, index) => {
        const card = document.createElement("button");

        card.type = "button";
        card.className = "envelope-card";

        card.innerHTML = `
          <span class="envelope-icon">${item.icon}</span>
          <h3></h3>
          <p>Tap to open ♡</p>
        `;

        card.querySelector("h3").textContent = item.title;

        card.addEventListener("click", () => {
          openWhenLetter(index);
        });

        grid.appendChild(card);
      });
    }

    // Open an individual letter.
    window.openWhenLetter = function(index) {
      const item = OPEN_WHEN[index];
      if (!item) return;

      document.getElementById("openWhenGrid")
        .classList.add("hidden");

      const letter = document.getElementById("openWhenLetter");
      letter.classList.remove("hidden");

      document.getElementById("openWhenTitle").textContent =
        item.title;

      const body = document.getElementById("openWhenBody");
      body.replaceChildren();

      item.body.split(/\n\s*\n/).forEach(paragraph => {
        const p = document.createElement("p");
        p.textContent = paragraph;
        body.appendChild(p);
      });

      letter.scrollIntoView({
        behavior: "smooth",
        block: "start"
      });
    };

    // Return to all four letters.
    window.closeWhenLetter = function() {
      document.getElementById("openWhenLetter")
        .classList.add("hidden");

      document.getElementById("openWhenGrid")
        .classList.remove("hidden");
    };

    // Render all 15 secret symbols.
    function renderSecretMessages() {
      const grid = document.getElementById("secretGrid");
      grid.replaceChildren();

      SECRET_MESSAGES.forEach((message, index) => {
        const button = document.createElement("button");

        button.type = "button";
        button.className = "secret-star";
        button.textContent = SECRET_SYMBOLS[index];

        button.setAttribute(
          "aria-label",
          "Secret message " + (index + 1)
        );

        button.addEventListener("click", () => {
          revealSecret(index);
        });

        grid.appendChild(button);
      });
    }

    // Reveal a secret message.
    function revealSecret(index) {
      const message = SECRET_MESSAGES[index];

      if (typeof message !== "string") return;

      discoveredSecrets.add(index);

      document.querySelectorAll(".secret-star")[index]
        ?.classList.add("discovered");

      document.getElementById("secretMessageText").textContent =
        message;

      document.getElementById("secretMessage")
        .classList.remove("hidden");

      document.getElementById("secretProgress").textContent =
        discoveredSecrets.size + " of 15 discovered ♡";

      document.getElementById("secretMessage").scrollIntoView({
        behavior: "smooth",
        block: "start"
      });
    }

    // Return to the secret symbols.
    window.closeSecretMessage = function() {
      document.getElementById("secretMessage")
        .classList.add("hidden");

      document.getElementById("secretGrid").scrollIntoView({
        behavior: "smooth",
        block: "center"
      });
    };

    renderOpenWhen();
    renderSecretMessages();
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
