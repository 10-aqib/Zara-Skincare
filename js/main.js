/* Zara Skincare — interactions */
(() => {
  "use strict";

  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const pkr = (n) => "Rs " + n.toLocaleString("en-PK");
  const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
  const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------------- Data ---------------- */
  const PRODUCTS = [
    {
      id: "neroli-oil", name: "Neroli Body Oil", tag: "Promotion", img: "assets/img/p-oil.jpg",
      title: "Cold-pressed body oil for skin that drinks it in.",
      variants: [
        { label: "Neroli", color: "#C98B2E", price: 4950 },
        { label: "Saffron", color: "#8E3F4F", price: 5250 },
        { label: "Jasmine", color: "#7B8B68", price: 4950 },
      ],
    },
    {
      id: "rosehip-serum", name: "Rosehip Serum", tag: "New", img: "assets/img/p-serum.jpg",
      title: "Rosehip & sea-buckthorn overnight serum.",
      variants: [
        { label: "30 ml", color: "#B8683A", price: 3850 },
        { label: "50 ml", color: "#4A2A2F", price: 5450 },
      ],
    },
    {
      id: "oat-fluid", name: "Oat Milk Fluid", tag: "Customer favorite", img: "assets/img/p-fluid.jpg",
      title: "Oat milk day fluid in a refillable airless pump.",
      variants: [
        { label: "Dewy", color: "#E5D8C5", price: 2950 },
        { label: "Matte", color: "#B4ABA2", price: 2950 },
        { label: "Glow", color: "#D9956F", price: 3150 },
      ],
    },
    {
      id: "calendula-balm", name: "Calendula Balm", tag: "New", img: "assets/img/p-balm.jpg",
      title: "Calendula repair balm in reusable glass.",
      variants: [
        { label: "Calendula", color: "#D8A82C", price: 2450 },
        { label: "Aloe", color: "#9BAE83", price: 2450 },
      ],
    },
    {
      id: "ubtan-cleanser", name: "Ubtan Cleanser", tag: "Bestseller", img: "assets/img/p-cleanser.jpg",
      title: "Ubtan glow cleanser with turmeric & sandalwood.",
      variants: [
        { label: "Ubtan", color: "#D9B35C", price: 1950 },
        { label: "Sandal", color: "#B98A64", price: 2150 },
      ],
    },
    {
      id: "rose-toner", name: "Rose Clay Toner", tag: "Promotion", img: "assets/img/p-toner.jpg",
      title: "Multani clay & rose toner in refillable glass.",
      variants: [
        { label: "200 ml", color: "#D79A93", price: 2250 },
        { label: "400 ml", color: "#9A5A5E", price: 3950 },
      ],
    },
  ];

  const REVIEWS = [
    ["I wear the serum overnight, and I wake up looking like I slept ten hours.", "Fatima Sheikh", "Verified buyer"],
    ["Sensitive skin and zero reactions. The calendula balm is in every bag I own.", "Ayesha Khan", "Verified buyer"],
    ["Smells like a garden after rain. Fast delivery to Karachi and beautiful wrapping.", "Mahnoor Ali", "Gift buyer"],
    ["The body oil sinks in within a minute and my skin has never felt this calm in winter.", "Hira Malik", "Verified buyer"],
    ["Refills arrive in paper, the glass lives on my shelf. Finally a brand that thinks ahead.", "Sana Raza", "Subscriber"],
    ["The ubtan cleanser feels like my nani's recipe, only more refined.", "Zainab Qureshi", "Verified buyer"],
  ];

  /* ---------------- Nav ---------------- */
  const nav = $("#nav");
  const hero = $(".hero");
  const burger = $("#burger");
  const navLinks = $("#navLinks");

  const updateNav = () => nav.classList.toggle("is-solid", window.scrollY > hero.offsetHeight - 90);
  burger.addEventListener("click", () => {
    const open = burger.getAttribute("aria-expanded") !== "true";
    burger.setAttribute("aria-expanded", open);
    navLinks.classList.toggle("open", open);
  });
  $$("a", navLinks).forEach((a) => a.addEventListener("click", () => {
    burger.setAttribute("aria-expanded", "false");
    navLinks.classList.remove("open");
  }));

  /* ---------------- Toast ---------------- */
  const toastEl = $("#toast");
  let toastTimer;
  const toast = (msg) => {
    toastEl.textContent = msg;
    toastEl.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove("show"), 2600);
  };

  /* ---------------- Products ---------------- */
  const track = $("#productTrack");
  const selected = Object.fromEntries(PRODUCTS.map((p) => [p.id, 0]));

  const cardHTML = (p) => {
    const v = p.variants[selected[p.id]];
    return `
    <article class="card" data-id="${p.id}">
      <div class="card__media">
        <span class="card__tag">${p.tag}</span>
        <img src="${p.img}" alt="${p.name}" loading="lazy" />
      </div>
      <div class="card__body">
        <div class="swatches" role="radiogroup" aria-label="${p.name} options">
          ${p.variants.map((x, i) => `<button class="swatch${i === selected[p.id] ? " is-active" : ""}" style="background:${x.color}" data-i="${i}" role="radio" aria-checked="${i === selected[p.id]}" aria-label="${x.label}"></button>`).join("")}
          <span class="swatch-label">${v.label}</span>
        </div>
        <h3 class="card__title">${p.title}</h3>
        <div class="card__foot">
          <span class="card__price">${pkr(v.price)}</span>
          <button class="add-btn" aria-label="Add ${p.name} to bag">+ Cart</button>
        </div>
      </div>
    </article>`;
  };
  track.innerHTML = PRODUCTS.map(cardHTML).join("");

  track.addEventListener("click", (e) => {
    const card = e.target.closest(".card");
    if (!card) return;
    const p = PRODUCTS.find((x) => x.id === card.dataset.id);

    const sw = e.target.closest(".swatch");
    if (sw) {
      selected[p.id] = +sw.dataset.i;
      const v = p.variants[selected[p.id]];
      $$(".swatch", card).forEach((s, i) => {
        s.classList.toggle("is-active", i === selected[p.id]);
        s.setAttribute("aria-checked", i === selected[p.id]);
      });
      $(".swatch-label", card).textContent = v.label;
      $(".card__price", card).textContent = pkr(v.price);
      return;
    }

    const add = e.target.closest(".add-btn");
    if (add) {
      addToCart(p, selected[p.id]);
      add.classList.add("added");
      add.textContent = "Added";
      setTimeout(() => { add.classList.remove("added"); add.textContent = "+ Cart"; }, 1400);
    }
  });

  // Carousel arrows + progress
  const prevBtn = $("#prevBtn");
  const nextBtn = $("#nextBtn");
  const bar = $("#progressBar");
  const step = () => (track.querySelector(".card:not([hidden])")?.offsetWidth || 300) + 16;
  prevBtn.addEventListener("click", () => track.scrollBy({ left: -step(), behavior: "smooth" }));
  nextBtn.addEventListener("click", () => track.scrollBy({ left: step(), behavior: "smooth" }));
  const updateProgress = () => {
    const max = track.scrollWidth - track.clientWidth;
    const ratio = track.scrollWidth ? track.clientWidth / track.scrollWidth : 1;
    const p = max > 0 ? track.scrollLeft / max : 0;
    bar.style.width = ratio * 100 + "%";
    bar.style.transform = `translateX(${p * (1 / ratio - 1) * 100}%)`;
    prevBtn.disabled = track.scrollLeft < 4;
    nextBtn.disabled = track.scrollLeft > max - 4;
  };
  track.addEventListener("scroll", updateProgress, { passive: true });
  window.addEventListener("resize", updateProgress);
  updateProgress();

  // Search filter
  const search = $("#searchInput");
  const empty = $("#emptyState");
  search.addEventListener("input", () => {
    const q = search.value.trim().toLowerCase();
    let shown = 0;
    $$(".card", track).forEach((c) => {
      const p = PRODUCTS.find((x) => x.id === c.dataset.id);
      const hit = !q || (p.name + " " + p.title + " " + p.tag).toLowerCase().includes(q);
      c.hidden = !hit;
      if (hit) shown++;
    });
    empty.hidden = shown > 0;
    track.scrollLeft = 0;
    updateProgress();
  });
  search.addEventListener("keydown", (e) => {
    if (e.key === "Enter") $("#shop").scrollIntoView({ behavior: "smooth" });
  });
  // Mobile: expand search on tap
  const searchWrap = $(".nav__search");
  searchWrap.addEventListener("click", () => {
    if (innerWidth <= 860) { searchWrap.classList.add("expanded"); search.focus(); }
  });
  search.addEventListener("blur", () => { if (!search.value) searchWrap.classList.remove("expanded"); });

  /* ---------------- Cart ---------------- */
  const KEY = "zara-bag";
  let cart = [];
  try { cart = JSON.parse(localStorage.getItem(KEY)) || []; } catch { cart = []; }

  const drawer = $("#drawer");
  const overlay = $("#overlay");
  const countEl = $("#cartCount");
  const cartBtn = $("#cartBtn");
  const itemsEl = $("#cartItems");

  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(cart)); } catch {} };

  function addToCart(p, vi) {
    const v = p.variants[vi];
    const key = p.id + "|" + vi;
    const found = cart.find((x) => x.key === key);
    if (found) found.qty++;
    else cart.push({ key, id: p.id, name: p.name, variant: v.label, price: v.price, img: p.img, qty: 1 });
    save();
    renderCart(true);
    toast(`${p.name} added to your bag`);
  }

  function renderCart(bump = false) {
    const count = cart.reduce((s, x) => s + x.qty, 0);
    const total = cart.reduce((s, x) => s + x.qty * x.price, 0);
    countEl.hidden = count === 0;
    countEl.textContent = count;
    cartBtn.classList.toggle("has-items", count > 0);
    if (bump) { countEl.classList.remove("bump"); void countEl.offsetWidth; countEl.classList.add("bump"); }

    itemsEl.innerHTML = cart.map((x) => `
      <li class="bag-item" data-key="${x.key}">
        <img src="${x.img}" alt="${x.name}" />
        <div>
          <h5>${x.name}</h5>
          <small>${x.variant} &middot; ${pkr(x.price)}</small>
          <button class="remove" data-act="remove">Remove</button>
        </div>
        <div class="qty">
          <button data-act="dec" aria-label="Decrease">&minus;</button>
          <span>${x.qty}</span>
          <button data-act="inc" aria-label="Increase">+</button>
        </div>
      </li>`).join("");
    $("#cartEmpty").hidden = cart.length > 0;
    itemsEl.hidden = cart.length === 0;
    $("#cartSubtotal").textContent = pkr(total);
  }

  itemsEl.addEventListener("click", (e) => {
    const btn = e.target.closest("button[data-act]");
    if (!btn) return;
    const key = btn.closest(".bag-item").dataset.key;
    const item = cart.find((x) => x.key === key);
    if (btn.dataset.act === "inc") item.qty++;
    if (btn.dataset.act === "dec") item.qty--;
    if (btn.dataset.act === "remove" || item.qty < 1) cart = cart.filter((x) => x.key !== key);
    save();
    renderCart();
  });

  const openDrawer = () => {
    drawer.classList.add("open"); overlay.classList.add("open");
    drawer.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  };
  const closeDrawer = () => {
    drawer.classList.remove("open"); overlay.classList.remove("open");
    drawer.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  };
  cartBtn.addEventListener("click", openDrawer);
  $("#closeDrawer").addEventListener("click", closeDrawer);
  overlay.addEventListener("click", closeDrawer);
  $$("[data-close]").forEach((a) => a.addEventListener("click", closeDrawer));
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") closeDrawer(); });
  $("#checkoutBtn").addEventListener("click", () => {
    if (!cart.length) return toast("Your bag is empty");
    toast("Order placed. Cash on delivery across Pakistan.");
    cart = []; save(); renderCart();
    setTimeout(closeDrawer, 900);
  });
  renderCart();

  /* ---------------- Reviews ---------------- */
  const reviewHTML = ([t, n, r]) => `
    <article class="review">
      <span class="review__q">&ldquo;</span>
      <p>${t}</p>
      <div class="review__who"><span class="serif">${n}</span><small>${r}</small></div>
    </article>`;
  const rt = $("#reviewTrack");
  rt.innerHTML = REVIEWS.map(reviewHTML).join("") + REVIEWS.map(reviewHTML).join("");
  $$(".review", rt).slice(REVIEWS.length).forEach((el) => el.setAttribute("aria-hidden", "true"));

  const countUp = (el, to, { dec = 0, dur = 1800, fmt = (v) => v.toFixed(dec) } = {}) => {
    if (reduceMotion) { el.textContent = fmt(to); return; }
    const t0 = performance.now();
    const tick = (t) => {
      const k = clamp((t - t0) / dur);
      const e = 1 - Math.pow(1 - k, 3);
      el.textContent = fmt(to * e);
      if (k < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  };

  /* ---------------- Word splitting ---------------- */
  const splitWords = (root) => {
    const walk = (node) => {
      [...node.childNodes].forEach((n) => {
        if (n.nodeType === 3) {
          const frag = document.createDocumentFragment();
          n.textContent.split(/(\s+)/).forEach((w) => {
            if (!w) return;
            if (/^\s+$/.test(w)) frag.append(w);
            else { const s = document.createElement("span"); s.className = "word"; s.textContent = w; frag.append(s); }
          });
          n.replaceWith(frag);
        } else if (n.nodeType === 1 && n.tagName !== "IMG") walk(n);
        else if (n.tagName === "IMG") n.classList.add("word");
      });
    };
    walk(root);
    return $$(".word", root);
  };
  const storyWords = splitWords($("#storyText"));
  const missionWords = splitWords($("#missionText"));

  /* ---------------- Reveal on view ---------------- */
  const io = new IntersectionObserver((entries) => {
    entries.forEach((en) => {
      if (!en.isIntersecting) return;
      const el = en.target;
      el.classList.add("in");
      if (el.classList.contains("reviews")) {
        countUp($("#ratingNum"), 4.9, { dec: 1 });
        countUp($("#reviewNum"), 24000, { fmt: (v) => Math.round(v).toLocaleString("en-US") });
      }
      io.unobserve(el);
    });
  }, { threshold: 0.18, rootMargin: "0px 0px -6% 0px" });

  // stagger siblings
  $$(".rituals__grid, .features").forEach((g) => $$("[data-reveal]", g).forEach((el, i) => el.style.setProperty("--d", i * 0.1 + "s")));
  $$("[data-reveal], .wipe, #fan, #footerMark").forEach((el) => io.observe(el));

  /* ---------------- Scroll-driven effects ---------------- */
  const storySec = $(".story");
  const storyCard = $("#storyCard");
  const gallery = $("#gallery");
  const gTrack = $("#galleryTrack");
  const gItems = $$(".g-item", gTrack);
  const gOffsets = [90, -40, 60, 150, -20, 110, 40];
  const mission = $(".mission");

  const lightWords = (words, p) => {
    const n = Math.round(p * words.length);
    words.forEach((w, i) => w.classList.toggle("on", i < n));
  };

  let ticking = false;
  const onScroll = () => {
    ticking = false;
    updateNav();
    const vh = innerHeight;

    // Story: card grows, words light up
    const sr = storySec.getBoundingClientRect();
    const sp = clamp(-sr.top / (sr.height - vh));
    storyCard.style.setProperty("--p", clamp(sp / 0.45).toFixed(3));
    lightWords(storyWords, clamp((sp - 0.25) / 0.6));

    // Gallery: staggered cards settle and drift sideways
    const gr = gallery.getBoundingClientRect();
    const gp = clamp((vh - gr.top) / (vh + gr.height));
    const settle = clamp((vh - gr.top) / (vh * 0.85));
    gItems.forEach((it, i) => it.style.setProperty("--y", ((1 - settle) * gOffsets[i % gOffsets.length]).toFixed(1) + "px"));
    const maxShift = Math.max(0, gTrack.scrollWidth - innerWidth + 40);
    gTrack.style.transform = `translateX(${(-gp * maxShift * 0.6).toFixed(1)}px)`;

    // Mission words
    const mr = mission.getBoundingClientRect();
    lightWords(missionWords, clamp((vh * 0.9 - mr.top) / (mr.height * 0.75)));
  };

  if (reduceMotion) {
    storyCard.style.setProperty("--p", 1);
    [...storyWords, ...missionWords].forEach((w) => w.classList.add("on"));
    window.addEventListener("scroll", updateNav, { passive: true });
    updateNav();
  } else {
    window.addEventListener("scroll", () => { if (!ticking) { ticking = true; requestAnimationFrame(onScroll); } }, { passive: true });
    window.addEventListener("resize", onScroll);
    onScroll();
  }

  /* ---------------- Hero stat count ---------------- */
  const stat = $(".hero__stat strong");
  setTimeout(() => countUp(stat, 96, { dur: 1600, fmt: (v) => Math.round(v) + "%" }), 900);

  /* ---------------- Newsletter ---------------- */
  $("#newsForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const input = $("#newsEmail");
    const ok = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(input.value.trim());
    input.classList.toggle("invalid", !ok);
    if (!ok) return toast("Please enter a valid email address");
    input.value = "";
    toast("Welcome to Slow Notes. See you next month.");
  });
})();
