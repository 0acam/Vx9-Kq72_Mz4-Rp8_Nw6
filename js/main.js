(function () {
  const ICONS = {
    discord: "assets/icons/discord.svg",
    roblox: "assets/icons/roblox.svg"
  };
  const IMAGE_DIR = "vouches/images/";

  const manual = Array.isArray(window.VOUCHES) ? window.VOUCHES.slice() : [];
  const found = Array.isArray(window.VOUCH_IMAGES) ? window.VOUCH_IMAGES : [];
  const listed = new Set(
    manual.map(function (vouch) {
      return vouch.image;
    })
  );
  const vouches = manual.concat(
    found
      .filter(function (item) {
        return !listed.has(item.file);
      })
      .map(function (item) {
        return { image: item.file, added: item.added };
      })
  );

  function parseDate(value) {
    if (!value) return null;
    const text = String(value);
    const date = new Date(/^\d{4}-\d{2}-\d{2}$/.test(text) ? text + "T00:00:00" : text);
    return isNaN(date.getTime()) ? null : date;
  }

  const formatter = new Intl.DateTimeFormat("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric"
  });

  function el(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined) node.textContent = text;
    return node;
  }

  const panels = document.querySelectorAll("[data-panel]");
  const tabs = document.querySelectorAll("[data-tab]");

  function show() {
    const key = location.hash === "#vouches" ? "vouches" : "profile";
    panels.forEach(function (panel) {
      panel.hidden = panel.dataset.panel !== key;
    });
    tabs.forEach(function (tab) {
      if (tab.dataset.tab === key) {
        tab.setAttribute("aria-current", "page");
      } else {
        tab.removeAttribute("aria-current");
      }
    });
    document.title = key === "vouches" ? "Vouches | shotflick" : "shotflick | Middleman";
    window.scrollTo(0, 0);
  }

  window.addEventListener("hashchange", show);
  show();

  document.querySelectorAll("[data-vouch-count]").forEach(function (node) {
    node.textContent = vouches.length;
  });

  const lightbox = document.getElementById("lightbox");
  const lightboxImage = lightbox.querySelector("img");

  lightbox.addEventListener("click", function (event) {
    if (event.target === lightbox || event.target.closest("[data-close]")) {
      lightbox.close();
    }
  });

  function openImage(src, alt) {
    lightboxImage.src = src;
    lightboxImage.alt = alt;
    lightbox.showModal();
  }

  function renderVouch(vouch) {
    const card = el("article", "vouch");
    const head = el("div", "vouch-head");

    const platform = String(vouch.platform || "").toLowerCase();
    if (ICONS[platform]) {
      const tile = el("span", "tile tile-" + platform);
      const icon = document.createElement("img");
      icon.src = ICONS[platform];
      icon.alt = "";
      tile.appendChild(icon);
      head.appendChild(tile);
    }

    const who = el("div");
    who.appendChild(el("span", "vouch-name", vouch.name || "Anonymous"));
    const date = parseDate(vouch.date);
    if (date) who.appendChild(el("span", "vouch-date", formatter.format(date)));
    if (vouch.name || vouch.platform || vouch.date) {
      head.appendChild(who);
      card.appendChild(head);
    }

    if (vouch.message) card.appendChild(el("p", "vouch-text", vouch.message));

    if (vouch.image) {
      const src = IMAGE_DIR + encodeURIComponent(vouch.image);
      const alt = vouch.name ? "Vouch from " + vouch.name : "Vouch screenshot";
      const button = el("button", "shot");
      button.type = "button";
      button.setAttribute("aria-label", "View full image: " + alt);
      const thumb = document.createElement("img");
      thumb.src = src;
      thumb.alt = alt;
      thumb.loading = "lazy";
      button.appendChild(thumb);
      button.addEventListener("click", function () {
        openImage(src, alt);
      });
      card.appendChild(button);
    }

    return card;
  }

  const list = document.getElementById("vouch-list");
  const empty = document.getElementById("vouch-empty");

  vouches.sort(function (a, b) {
    const da = parseDate(a.date || a.added);
    const db = parseDate(b.date || b.added);
    if (da && db) return db - da;
    if (da) return -1;
    if (db) return 1;
    return 0;
  });

  if (vouches.length === 0) {
    empty.hidden = false;
  } else {
    vouches.forEach(function (vouch) {
      list.appendChild(renderVouch(vouch));
    });
  }

  const copyButton = document.getElementById("copy-id");
  const discordId = document.getElementById("discord-id").textContent.trim();
  let resetTimer;

  copyButton.addEventListener("click", async function () {
    let copied = false;
    try {
      await navigator.clipboard.writeText(discordId);
      copied = true;
    } catch (error) {
      const field = document.createElement("textarea");
      field.value = discordId;
      field.style.position = "fixed";
      field.style.opacity = "0";
      document.body.appendChild(field);
      field.select();
      try {
        copied = document.execCommand("copy");
      } catch (inner) {
        copied = false;
      }
      field.remove();
    }
    copyButton.textContent = copied ? "Copied" : "Copy failed";
    clearTimeout(resetTimer);
    resetTimer = setTimeout(function () {
      copyButton.textContent = "Copy";
    }, 1800);
  });
})();
