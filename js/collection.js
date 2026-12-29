/* Draws the cards, filters and pop-ups on the Projects and Media pages.
   The words and pictures live in data/projects.js and data/media.js. */
(function () {
  "use strict";

  var root = document.querySelector("[data-collection]");
  if (!root) return;
  var data = window.COLLECTION;
  if (!data || !Array.isArray(data.items)) {
    root.textContent = "This list could not load. If you just edited its data file, check for a missing quote or comma.";
    return;
  }

  var noun = root.getAttribute("data-collection"); // "project" or "piece"
  var tagColors = data.tags || {};
  // Examples marked placeholder stay in the data file but off the page.
  var items = data.items.filter(function (item) { return !item.placeholder; });

  function el(name, attrs, children) {
    var node = document.createElement(name);
    Object.keys(attrs || {}).forEach(function (key) {
      if (key === "text") node.textContent = attrs[key];
      else node.setAttribute(key, attrs[key]);
    });
    (children || []).forEach(function (child) { if (child) node.appendChild(child); });
    return node;
  }

  function list(value) { return Array.isArray(value) ? value : value ? [value] : []; }

  // Only allow ordinary web links and files from this site.
  function safeUrl(value) {
    try {
      var url = new URL(value, document.baseURI);
      return /^(https?|mailto|file):$/.test(url.protocol) ? url.href : "";
    } catch (e) { return ""; }
  }

  function tag(name) {
    return el("li", { "class": "cx-tag", "data-color": tagColors[name] || "gray", text: name });
  }

  function tagList(item) {
    return el("ul", { "class": "cx-tags", "aria-label": "Tags" }, list(item.tags).map(tag));
  }

  function picture(item, index, onCard) {
    var cover = onCard && item.cover;
    var file = cover || item.image;
    var src = file && safeUrl(file);
    var box = el("div", { "class": "cx-pic", "data-fabric": String(index % 4) });
    if (src) box.appendChild(el("img", { src: src, alt: cover ? "" : item.imageAlt || "", loading: "lazy", decoding: "async" }));
    else box.appendChild(el("span", { "class": "cx-pic-label", text: "Picture coming soon" }));
    if (onCard && item.badge) {
      // A red star; its words are for screen readers.
      var star = el("span", { "class": "cx-badge" });
      star.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.6l2.9 6 6.5.9-4.7 4.6 1.1 6.5L12 17.5l-5.8 3.1 1.1-6.5L2.6 9.5l6.5-.9z"/></svg>';
      star.appendChild(el("span", { "class": "visually-hidden", text: item.badge }));
      box.appendChild(star);
    }
    return box;
  }

  // The pop-up can show a second picture beside the first.
  function pictures(item, index) {
    var shots = list(item.images).filter(function (shot) { return shot && shot.src && safeUrl(shot.src); });
    if (shots.length) return el("div", { "class": "cx-pic cx-gallery" }, shots.map(function (shot) {
      return el("img", { src: safeUrl(shot.src), alt: shot.alt || "", decoding: "async" });
    }));
    var first = picture(item, index);
    var src = item.image && item.image2 && safeUrl(item.image2);
    if (!src) return first;
    first.appendChild(el("img", { src: src, alt: item.image2Alt || "", loading: "lazy", decoding: "async" }));
    first.classList.add("cx-pair");
    return first;
  }

  // Only award winners get stars; a screening or display is a plain line.
  function awardList(awards, starred) {
    return el("ul", { "class": "cx-awards" + (starred ? "" : " cx-plain"), "aria-label": starred ? "Awards" : "Recognition" }, awards.map(function (award) { return el("li", { text: award }); }));
  }

  function when(item) {
    return el("p", { "class": "cx-when" }, [
      item.role ? el("span", { "class": "cx-tag cx-role", "data-color": tagColors[item.role] || "blue", text: item.role }) : null,
      item.when ? el("span", { text: item.when }) : null,
      item.draft ? el("span", { "class": "cx-draft", text: "Draft text" }) : null
    ]);
  }

  /* ---- Cards ---- */
  var cards = items.map(function (item, index) {
    var open = el("button", { type: "button", "class": "cx-open", "aria-haspopup": "dialog", text: item.title });
    var card = el("li", { "class": "cx-card" }, [
      picture(item, index, true),
      el("div", { "class": "cx-body" }, [
        el("h2", { "class": "cx-title" }, [open]),
        when(item),
        el("p", { "class": "cx-short", text: item.short || "" }),
        tagList(item)
      ])
    ]);
    open.addEventListener("click", function () { show(index); });
    return { node: card, button: open };
  });

  /* ---- Filters ---- */
  function matches(item, name) {
    if (!name) return true;
    return list(item.tags).indexOf(name) !== -1;
  }

  // Every tag, in alphabetical order.
  var names = Object.keys(tagColors);
  items.forEach(function (item) {
    list(item.tags).forEach(function (name) { if (names.indexOf(name) === -1) names.push(name); });
  });
  names = names.filter(function (name) {
    // Skip anything that would show no cards, or all of them.
    var count = items.filter(function (item) { return matches(item, name); }).length;
    return count > 0 && count < items.length;
  }).sort(function (a, b) { return a.localeCompare(b, "en"); });

  var status = el("p", { "class": "cx-count visually-hidden", role: "status" });
  var select = el("select", { id: "cx-filter", "class": "cx-select" }, [""].concat(names).map(function (name) {
    var count = items.filter(function (item) { return matches(item, name); }).length;
    return el("option", { value: name, text: (name || "All " + noun + "s") + " (" + count + ")" });
  }));
  var filterBox = el("div", { "class": "cx-filter" }, [
    el("label", { "for": "cx-filter", "class": "visually-hidden", text: "Filter by tag" }),
    el("span", { "class": "cx-select-wrap" }, [select])
  ]);
  select.addEventListener("change", function () { filter(select.value); });

  function filter(name) {
    var shown = 0;
    items.forEach(function (item, i) {
      var on = matches(item, name);
      cards[i].node.hidden = !on;
      if (on) shown++;
    });
    select.value = name;
    // The stitching takes the color of the chosen tag.
    filterBox.setAttribute("data-color", !name ? "all" : tagColors[name] || "gray");
    status.textContent = "Showing " + shown + " " + noun + (shown === 1 ? "" : "s");
  }

  /* ---- Pop-up ---- */
  var close = el("button", { type: "button", "class": "cx-close", "aria-label": "Close" });
  close.innerHTML = '<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d="M5 5l14 14M19 5L5 19" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"/></svg>';
  var content = el("div", { "class": "cx-pop-content" });
  var pop = el("dialog", { "class": "cx-pop", "aria-labelledby": "cx-pop-title", tabindex: "-1", autofocus: "" }, [el("div", { "class": "cx-pop-top" }, [close]), content]);
  var opener = null;

  function player(value) {
    var src = value && safeUrl(value);
    if (!src) return null;
    var yt = src.match(/(?:youtu\.be\/|youtube\.com\/(?:watch\?(?:.*&)?v=|embed\/|shorts\/))([\w-]{6,})/);
    var vimeo = src.match(/vimeo\.com\/(?:video\/)?(\d+)/);
    var embed = yt ? "https://www.youtube-nocookie.com/embed/" + yt[1] : vimeo ? "https://player.vimeo.com/video/" + vimeo[1] : "";
    var node = embed
      ? el("iframe", { src: embed, title: "Video player", allow: "fullscreen; picture-in-picture; encrypted-media", allowfullscreen: "", referrerpolicy: "strict-origin-when-cross-origin" })
      : el("video", { src: src, controls: "", playsinline: "", preload: "metadata" });
    return el("div", { "class": "cx-video" }, [node]);
  }

  function setHash(id) {
    try { history.replaceState(history.state, "", id ? "#" + encodeURIComponent(id) : location.pathname + location.search); } catch (e) { /* opened as a local file */ }
  }

  function show(index) {
    var item = items[index];
    var links = list(item.links).filter(function (l) { return l && l.url && safeUrl(l.url); });
    var tools = list(item.tools);
    content.textContent = "";
    [
      player(item.video) || (item.tall ? null : pictures(item, index)),
      el("div", { "class": "cx-pop-text" }, [
        el("div", { "class": "cx-pop-head" }, [
          el("h2", { id: "cx-pop-title", text: item.title }),
          when(item),
          tagList(item)
        ])
      ].concat(
        list(item.more).map(function (text) { return el("p", { text: text }); }),
        list(item.awards).length ? [awardList(item.awards, !!item.badge)] : [],
        item.photo && safeUrl(item.photo.src) ? [el("img", { "class": "cx-photo", src: safeUrl(item.photo.src), alt: item.photo.alt || "", width: item.photo.width, height: item.photo.height, decoding: "async" })] : [],
        tools.length ? [el("p", { "class": "cx-tools" }, [document.createTextNode("Made with "), el("strong", { text: tools.join(", ") })])] : [],
        links.length
          ? [el("ul", { "class": "cx-links" }, links.map(function (l) {
              return el("li", {}, [el("a", { href: safeUrl(l.url), target: "_blank", rel: "noopener", text: l.label || "Open link" })]);
            }))]
          : item.links === "none" ? [] : [el("p", { "class": "cx-nolinks", text: "Links coming soon" })],
        // A long picture, such as an infographic, goes last at full width.
        item.tall && item.image && safeUrl(item.image) ? [el("img", { "class": "cx-photo", src: safeUrl(item.image), alt: item.imageAlt || "", decoding: "async" })] : []
      ))
    ].forEach(function (node) { if (node) content.appendChild(node); });
    opener = cards[index].button;
    document.documentElement.classList.add("cx-locked");
    pop.showModal();
    pop.focus({ preventScroll: true }); // not the X, or some browsers draw a box around it
    pop.scrollTop = 0;
    setHash(item.id);
  }

  close.addEventListener("click", function () { pop.close(); });

  // Close on a click outside, but not when a drag that began inside ends outside.
  var pressedOutside = false;
  function outside(event) {
    if (event.target !== pop) return false;
    var box = pop.getBoundingClientRect();
    return event.clientX < box.left || event.clientX > box.right || event.clientY < box.top || event.clientY > box.bottom;
  }
  pop.addEventListener("pointerdown", function (event) { pressedOutside = outside(event); });
  pop.addEventListener("click", function (event) { if (pressedOutside && outside(event)) pop.close(); });

  pop.addEventListener("close", function () {
    content.textContent = ""; // also stops any video
    document.documentElement.classList.remove("cx-locked");
    setHash("");
    if (opener) opener.focus({ preventScroll: true });
  });

  /* ---- Put it on the page ---- */
  root.textContent = "";
  if (names.length) root.appendChild(el("div", { "class": "cx-bar" }, [filterBox, status]));
  root.appendChild(el("ul", { "class": "cx-grid" }, cards.map(function (c) { return c.node; })));
  document.body.appendChild(pop);
  filter("");

  // A link such as projects.html#study-skills opens that pop-up.
  function openFromHash() {
    var id = "";
    try { id = decodeURIComponent(location.hash.slice(1)); } catch (e) { return; }
    var index = items.findIndex(function (item) { return item.id === id; });
    if (index === -1) return;
    if (pop.open) { opener = null; pop.close(); }
    show(index);
  }
  window.addEventListener("hashchange", openFromHash);
  if (location.hash) openFromHash();
})();
