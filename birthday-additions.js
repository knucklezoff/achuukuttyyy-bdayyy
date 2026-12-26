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
          <strong>summaaa</strong>

          <p>theres 15 message hidden throughout this page</p>

          <p>Look carefully through:</p>

          <ul>
            <li>Photos of us</li>
            <li>Her photos</li>
            <li>Our timeline</li>
            <li>Reasons</li>
            <li>Little surprises</li>
            <li>The final letter</li>
          </ul>

          <p>Find all 15 idk why</p>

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

      /* Handwritten letter book */

      .handwritten-book {
        width: min(900px, 100%);
        margin: 26px auto 10px;
        color: var(--indigo);
      }

      .letter-book-cover {
        width: min(420px, 100%);
        min-height: 270px;
        margin: 10px auto;
        padding: 38px 25px;
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        gap: 18px;
        border: 1px solid #c9bfae;
        border-radius: 5px 12px 12px 5px;
        background: linear-gradient(135deg, #e8dfce, #f3efe5 48%, #e2d7c3);
        color: var(--indigo);
        box-shadow: 8px 10px 0 #11193625, 0 16px 35px #080d2b30;
        cursor: pointer;
        text-align: center;
        transition: transform .2s, box-shadow .2s;
      }

      .letter-book-cover:hover {
        transform: translateY(-4px) rotate(-.5deg);
        box-shadow: 10px 14px 0 #11193625, 0 20px 40px #080d2b35;
      }

      .book-cover-small {
        font: 10px Arial, sans-serif;
        letter-spacing: 3px;
      }

      .book-cover-title {
        max-width: 300px;
        font-family: Georgia, serif;
        font-size: clamp(27px, 5vw, 38px);
        line-height: 1.2;
      }

      .book-cover-subtitle {
        font: italic 14px Georgia, serif;
      }

      .book-cover-open {
        margin-top: 12px;
        font: 11px Arial, sans-serif;
        letter-spacing: 1px;
        opacity: .75;
      }

      .letter-book-inside {
        width: 100%;
      }

      .letter-book-spread {
        display: grid;
        grid-template-columns: repeat(2, minmax(0, 1fr));
        gap: 12px;
        align-items: start;
        width: 100%;
        margin: 12px auto;
      }

      .handwritten-page {
        min-width: 0;
        padding: 8px;
        background: #e9e1d2;
        border: 1px solid #cfc4b1;
        box-shadow: 0 8px 24px #080d2b25;
      }

      .handwritten-page img {
        display: block;
        width: 100%;
        height: auto;
        object-fit: contain;
      }

      .letter-page-error {
        min-height: 240px;
        display: flex;
        align-items: center;
        justify-content: center;
        padding: 20px;
        color: var(--indigo);
        font: 13px Arial, sans-serif;
        text-align: center;
        line-height: 1.6;
      }

      .letter-book-controls {
        display: flex;
        align-items: center;
        justify-content: center;
        gap: 20px;
        margin: 18px auto 10px;
        color: var(--lav);
        font: 12px Arial, sans-serif;
      }

      .letter-book-controls button,
      .letter-book-close {
        padding: 9px 14px;
        border: 1px solid var(--lav);
        border-radius: 3px;
        background: transparent;
        color: var(--ivory);
        font: inherit;
        cursor: pointer;
      }

      .letter-book-controls button:disabled {
        opacity: .35;
        cursor: not-allowed;
      }

      .letter-book-close {
        display: block;
        margin: 10px auto;
        color: var(--lav);
      }

      @media (max-width: 600px) {
        .letter-book-spread {
          grid-template-columns: minmax(0, 1fr);
          max-width: 520px;
        }

        .handwritten-page {
          padding: 6px;
        }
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
    initHandwrittenBook();

    // -------------------------------
    // HANDWRITTEN BIRTHDAY LETTER BOOK
    // -------------------------------

    function initHandwrittenBook() {
      const letterContent = document.getElementById("letterContent");
      const pagesContainer = document.getElementById("letterPages");

      if (!letterContent || !pagesContainer || document.getElementById("handwrittenBook")) {
        return;
      }

      // Remove the old placeholder heading and paragraph.
      letterContent.querySelector(".salutation")?.remove();

      const placeholder = Array.from(letterContent.children).find(element =>
        element.tagName === "P" &&
        element.textContent.includes("Your letter will live here soon")
      );
      placeholder?.remove();

      const pageImages = [
        "./images/letter/letter-page-1.jpg",
        "./images/letter/letter-page-2.jpg",
        "./images/letter/letter-page-3.jpg",
        "./images/letter/letter-page-4.jpg"
      ];

      pagesContainer.innerHTML = `
        <div class="handwritten-book" id="handwrittenBook">
          <button class="letter-book-cover" id="letterBookCover" type="button">
            <span class="book-cover-small">A LITTLE SOMETHING FOR YOU</span>
            <span class="book-cover-title">A letter for my bubu ♡</span>
            <span class="book-cover-subtitle">written with love, just for you</span>
            <span class="book-cover-open">Tap to open</span>
          </button>

          <div class="letter-book-inside hidden" id="letterBookInside">
            <div class="letter-book-spread" id="letterBookSpread"></div>
            <div class="letter-book-controls">
              <button type="button" id="letterBookPrev" disabled>← Previous</button>
              <span id="letterBookPageNumber">1 / 4</span>
              <button type="button" id="letterBookNext">Next →</button>
            </div>
            <button class="letter-book-close" id="letterBookClose" type="button">
              Close letter
            </button>
          </div>
        </div>
      `;

      const cover = document.getElementById("letterBookCover");
      const inside = document.getElementById("letterBookInside");
      const spread = document.getElementById("letterBookSpread");
      const previous = document.getElementById("letterBookPrev");
      const next = document.getElementById("letterBookNext");
      const pageNumber = document.getElementById("letterBookPageNumber");
      const close = document.getElementById("letterBookClose");

      let currentPage = 0;

      function isMobileBook() {
        return window.matchMedia("(max-width: 600px)").matches;
      }

      function pagesPerView() {
        return isMobileBook() ? 1 : 2;
      }

      function renderBookPages() {
        const perView = pagesPerView();
        const visiblePages = pageImages.slice(currentPage, currentPage + perView);

        spread.replaceChildren();

        visiblePages.forEach((src, visibleIndex) => {
          const page = document.createElement("div");
          page.className = "handwritten-page";

          const image = document.createElement("img");
          image.src = src;
          image.alt = `Handwritten letter page ${currentPage + visibleIndex + 1}`;
          image.loading = "lazy";
          image.onerror = () => {
            page.classList.add("letter-page-error");
            page.textContent = `Page ${currentPage + visibleIndex + 1} could not be loaded. Check that the image is uploaded to images/letter/ with the correct filename.`;
          };

          page.appendChild(image);
          spread.appendChild(page);
        });

        const lastPage = Math.min(currentPage + perView, pageImages.length);
        pageNumber.textContent = `${currentPage + 1}–${lastPage} / ${pageImages.length}`;
        previous.disabled = currentPage === 0;
        next.disabled = currentPage + perView >= pageImages.length;
      }

      cover.addEventListener("click", () => {
        cover.classList.add("hidden");
        inside.classList.remove("hidden");
        currentPage = 0;
        renderBookPages();
      });

      previous.addEventListener("click", () => {
        currentPage = Math.max(0, currentPage - pagesPerView());
        renderBookPages();
      });

      next.addEventListener("click", () => {
        currentPage = Math.min(
          pageImages.length - 1,
          currentPage + pagesPerView()
        );
        renderBookPages();
      });

      close.addEventListener("click", () => {
        inside.classList.add("hidden");
        cover.classList.remove("hidden");
        currentPage = 0;
      });

      window.addEventListener("resize", () => {
        if (!inside.classList.contains("hidden")) {
          const perView = pagesPerView();
          currentPage = Math.floor(currentPage / perView) * perView;
          renderBookPages();
        }
      });
    }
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
    const pageImages = [
      "./images/letter/letter-page-1.jpg",
      "./images/letter/letter-page-2.jpg",
      "./images/letter/letter-page-3.jpg",
      "./images/letter/letter-page-4.jpg"
    ];

    let currentPage = 0;
    let bookIsOpen = false;

    const book = document.createElement("div");
    book.id = "handwrittenBook";
    book.className = "handwritten-book";

    book.innerHTML = `
      <div class="letter-book-cover" id="letterBookCover">
        <div class="letter-book-cover-inner">
          <div class="letter-book-decoration">♡</div>
          <h2>A letter for my bubu</h2>
          <p>Something I wrote just for you.</p>
          <button type="button" id="openLetterBook">
            Open your letter
          </button>
        </div>
      </div>

      <div class="letter-book-inside hidden" id="letterBookInside">
        <div class="letter-book-pages" id="letterBookPageDisplay"></div>

        <div class="letter-book-controls">
          <button type="button" id="previousLetterPage">
            ← Previous
          </button>

          <span id="letterPageNumber"></span>

          <button type="button" id="nextLetterPage">
            Next →
          </button>
        </div>

        <button type="button" class="letter-book-close" id="closeLetterBook">
          Close letter
        </button>
      </div>
    `;

    pagesContainer.appendChild(book);

    // Remove the original placeholder text.
    const oldSalutation = letterContent.querySelector(".salutation");
    const oldParagraph = letterContent.querySelector("p");

    if (oldSalutation) {
      oldSalutation.remove();
    }

    if (
      oldParagraph &&
      oldParagraph.parentElement === letterContent
    ) {
      oldParagraph.remove();
    }

    const cover = document.getElementById("letterBookCover");
    const inside = document.getElementById("letterBookInside");
    const pageDisplay = document.getElementById("letterBookPageDisplay");

    const previousButton = document.getElementById("previousLetterPage");
    const nextButton = document.getElementById("nextLetterPage");
    const pageNumber = document.getElementById("letterPageNumber");

    // Show one page on mobile and two pages on larger screens.
    function pagesPerView() {
      return window.innerWidth <= 600 ? 1 : 2;
    }

    function renderLetterPages() {
      const amount = pagesPerView();
      const visiblePages = pageImages.slice(
        currentPage,
        currentPage + amount
      );

      pageDisplay.innerHTML = "";

      visiblePages.forEach((imagePath, index) => {
        const page = document.createElement("div");
        page.className = "handwritten-letter-page";

        const image = document.createElement("img");
        image.src = imagePath;
        image.alt = "Handwritten letter page " + (currentPage + index + 1);

        image.onerror = function () {
          page.innerHTML = `
            <p class="letter-image-error">
              This page couldn't be loaded.
              Please check that the image is uploaded to
              <strong>images/letter/</strong>.
            </p>
          `;
        };

        page.appendChild(image);
        pageDisplay.appendChild(page);
      });

      const firstPage = currentPage + 1;
      const lastPage = Math.min(
        currentPage + amount,
        pageImages.length
      );

      pageNumber.textContent =
        firstPage === lastPage
          ? `Page ${firstPage} of ${pageImages.length}`
          : `Pages ${firstPage}–${lastPage} of ${pageImages.length}`;

      previousButton.disabled = currentPage === 0;

      nextButton.disabled =
        currentPage + amount >= pageImages.length;
    }

    // Open the book.
    document.getElementById("openLetterBook").addEventListener("click", () => {
      bookIsOpen = true;
      cover.classList.add("hidden");
      inside.classList.remove("hidden");

      currentPage = 0;
      renderLetterPages();
    });

    // Previous pages.
    previousButton.addEventListener("click", () => {
      if (!bookIsOpen) return;

      currentPage = Math.max(
        0,
        currentPage - pagesPerView()
      );

      renderLetterPages();
    });

    // Next pages.
    nextButton.addEventListener("click", () => {
      if (!bookIsOpen) return;

      currentPage = Math.min(
        pageImages.length - 1,
        currentPage + pagesPerView()
      );

      renderLetterPages();
    });

    // Close the letter and return to its cover.
    document.getElementById("closeLetterBook").addEventListener("click", () => {
      bookIsOpen = false;
      inside.classList.add("hidden");
      cover.classList.remove("hidden");
      currentPage = 0;
    });

    // Re-render if the screen changes between mobile and desktop.
    window.addEventListener("resize", () => {
      if (bookIsOpen) {
        renderLetterPages();
      }
    });
    }
  }

  // Install everything once the page is ready.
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
