/* THE MELT RITUAL · site behaviour (vanilla JavaScript, no libraries) */
(function () {
  "use strict";
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const byId = id => PRODUCTS.find(p => p.id === id);
  const img = n => "assets/img/" + n + ".jpg";
  const money = n => "₹" + Number(n).toLocaleString("en-IN");
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const priceHtml = p => p.price == null
    ? '<span class="price ask">Price on request</span>'
    : '<span class="price">' + money(p.price) + "</span>";
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const store = {
    get(k, d) { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch (e) { return d; } },
    set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
  };

  /* ---------- PAGE TRANSITION: curtains open on arrival, close on leaving ---------- */
  const pt = $("#pageCurtain");
  if (pt) {
    const reveal = () => { pt.classList.remove("closing"); pt.classList.add("opened"); };
    if (reduce) reveal(); else requestAnimationFrame(() => requestAnimationFrame(reveal));
    window.addEventListener("pageshow", e => { if (e.persisted) reveal(); });
    document.addEventListener("click", e => {
      const a = e.target.closest("a[href]");
      if (!a || reduce || e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
      if (a.target === "_blank" || a.hasAttribute("download")) return;
      const url = new URL(a.href, location.href);
      if (url.origin !== location.origin || !/\.html?$|\/$/.test(url.pathname)) return;
      if (url.pathname === location.pathname && url.hash) return;      // same-page anchor
      e.preventDefault();
      pt.classList.remove("opened"); pt.classList.add("closing");
      setTimeout(() => { location.href = a.href; }, 520);
    });
  }

  /* ---------- toast ---------- */
  let toastTimer;
  function toast(msg) {
    const t = $("#toast"); if (!t) return;
    t.textContent = msg; t.classList.add("show");
    clearTimeout(toastTimer); toastTimer = setTimeout(() => t.classList.remove("show"), 2600);
  }

  /* ---------- header: mobile menu, progress line, back to top ---------- */
  const menuBtn = $("#menuBtn"), nav = $("#nav");
  if (menuBtn) menuBtn.addEventListener("click", () => {
    const open = nav.classList.toggle("open");
    menuBtn.setAttribute("aria-expanded", open);
  });
  if (nav) nav.addEventListener("click", e => { if (e.target.closest("a")) nav.classList.remove("open"); });
  const bar = $("#progress"), topBtn = $("#toTop");

  /* ---------- SCROLL CURTAIN: panels slide apart as you scroll ---------- */
  const curtain = $("#curtain");
  function curtainProgress() {
    if (!curtain) return;
    const r = curtain.getBoundingClientRect();
    const total = curtain.offsetHeight - window.innerHeight;
    const p = reduce ? 1 : Math.min(1, Math.max(0, -r.top / (total * 0.75)));
    curtain.style.setProperty("--p", p.toFixed(3));
    curtain.classList.toggle("is-open", p > 0.55);
  }

  function onScroll() {
    const h = document.documentElement;
    const max = h.scrollHeight - h.clientHeight;
    if (bar) bar.style.width = (max > 0 ? (h.scrollTop / max) * 100 : 0) + "%";
    if (topBtn) topBtn.classList.toggle("show", h.scrollTop > 700);
    curtainProgress();
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", onScroll);
  onScroll();
  if (topBtn) topBtn.addEventListener("click", () => window.scrollTo({ top: 0 }));

  /* ---------- CART ---------- */
  let cart = store.get("mr_cart", []);
  const drawer = $("#drawer"), scrim = $("#scrim");
  const save = () => { store.set("mr_cart", cart); renderCart(); };
  const count = () => cart.reduce((n, i) => n + i.qty, 0);
  function addToCart(id) {
    const line = cart.find(i => i.id === id);
    line ? line.qty++ : cart.push({ id, qty: 1 });
    save(); toast(byId(id).name + " added to your cart");
  }
  function setQty(id, d) {
    const line = cart.find(i => i.id === id); if (!line) return;
    line.qty += d; if (line.qty <= 0) cart = cart.filter(i => i.id !== id);
    save();
  }
  const removeLine = id => { cart = cart.filter(i => i.id !== id); save(); };
  function totals() {
    const priced = cart.filter(i => byId(i.id) && byId(i.id).price != null);
    return { allPriced: priced.length === cart.length && cart.length > 0, sum: priced.reduce((s, i) => s + byId(i.id).price * i.qty, 0) };
  }
  function renderCart() {
    cart = cart.filter(i => byId(i.id));
    $$(".cart-count").forEach(el => el.textContent = count());
    const box = $("#cartItems"); if (!box) return;
    if (!cart.length) {
      box.innerHTML = '<div class="empty"><p>Your cart is empty.</p><p><a class="btn sm" href="shop.html">Browse the shop</a></p></div>';
      $("#checkoutBtn").disabled = true; $("#cartNote").textContent = ""; return;
    }
    $("#checkoutBtn").disabled = false;
    box.innerHTML = cart.map(i => {
      const p = byId(i.id);
      const pic = p.images[0] ? '<img src="' + img(p.images[0]) + '" alt="' + esc(p.name) + '">' : '<div class="nophoto"></div>';
      return '<div class="line-item">' + pic + "<div><h4>" + esc(p.name) + "</h4><small>" + (p.price == null ? "Price on request" : money(p.price)) +
        '</small><div class="qty"><button type="button" data-d="-1" data-id="' + p.id + '" aria-label="Fewer ' + esc(p.name) + '">−</button><span>' + i.qty +
        '</span><button type="button" data-d="1" data-id="' + p.id + '" aria-label="More ' + esc(p.name) + '">+</button></div></div><button type="button" class="rm" data-rm="' + p.id + '">Remove</button></div>';
    }).join("");
    const t = totals();
    $("#cartNote").textContent = t.allPriced ? "Total: " + money(t.sum) + ". Delivery charges are confirmed when we reply." : "Prices and delivery charges are confirmed by us when we reply to your order.";
  }
  function openDrawer() { drawer.classList.add("open"); scrim.classList.add("show"); drawer.setAttribute("aria-hidden", "false"); $("#closeCart").focus(); }
  function closeDrawer() { drawer.classList.remove("open"); scrim.classList.remove("show"); drawer.setAttribute("aria-hidden", "true"); }
  $$("[data-open-cart]").forEach(b => b.addEventListener("click", openDrawer));
  $("#closeCart").addEventListener("click", closeDrawer);
  scrim.addEventListener("click", () => { closeDrawer(); closeModal(); });
  $("#cartItems").addEventListener("click", e => {
    const b = e.target.closest("button"); if (!b) return;
    if (b.dataset.d) setQty(b.dataset.id, +b.dataset.d);
    if (b.dataset.rm) removeLine(b.dataset.rm);
  });
  document.addEventListener("click", e => { const a = e.target.closest("[data-add]"); if (a) addToCart(a.dataset.add); });

  /* ---------- CHECKOUT ---------- */
  const modal = $("#checkout");
  function openModal() { closeDrawer(); modal.classList.add("open"); scrim.classList.add("show"); $("#o_name").focus(); }
  function closeModal() { modal.classList.remove("open"); if (!drawer.classList.contains("open")) scrim.classList.remove("show"); }
  function orderText() {
    const f = id => ($("#" + id).value || "").trim();
    const lines = cart.map(i => { const p = byId(i.id); return "• " + p.name + " × " + i.qty + (p.price != null ? " (" + money(p.price * i.qty) + ")" : ""); });
    const t = totals();
    return "New order for The Melt Ritual\n\n" + lines.join("\n") + (t.allPriced ? "\n\nTotal: " + money(t.sum) : "") +
      "\n\nName: " + f("o_name") + "\nPhone: " + f("o_phone") + "\nDelivery address: " + f("o_addr") + (f("o_notes") ? "\nNotes: " + f("o_notes") : "");
  }
  function copy(text, msg) {
    const done = () => toast(msg);
    const fallback = () => {
      const ta = document.createElement("textarea"); ta.value = text; ta.style.cssText = "position:fixed;opacity:0";
      document.body.appendChild(ta); ta.select();
      try { document.execCommand("copy"); done(); } catch (e) { toast("Copy failed. Select the text and copy it."); }
      ta.remove();
    };
    if (navigator.clipboard && window.isSecureContext) navigator.clipboard.writeText(text).then(done, fallback); else fallback();
  }
  $("#checkoutBtn").addEventListener("click", openModal);
  $("#closeModal").addEventListener("click", closeModal);
  $("#orderForm").addEventListener("submit", e => {
    e.preventDefault();
    $("#orderPreview").textContent = orderText();
    $("#step2").classList.add("show");
    $("#orderPreview").scrollIntoView({ block: "center", behavior: "smooth" });
  });
  $("#sendEmail").addEventListener("click", () => {
    location.href = "mailto:" + CONTACT.email + "?subject=" + encodeURIComponent("New order – The Melt Ritual") + "&body=" + encodeURIComponent(orderText());
  });
  $("#sendInsta").addEventListener("click", () => { copy(orderText(), "Order copied. Paste it in the Instagram chat."); window.open(CONTACT.instagramDm, "_blank", "noopener"); });
  $("#copyOrder").addEventListener("click", () => copy(orderText(), "Order copied"));
  document.addEventListener("keydown", e => { if (e.key === "Escape") { closeDrawer(); closeModal(); closeLb(); } });

  /* ---------- LIGHTBOX ---------- */
  const lb = $("#lightbox"); let lbSet = [], lbI = 0, lbName = "";
  function showLb() { $("#lbImg").src = img(lbSet[lbI]); $("#lbImg").alt = lbName + " – photo " + (lbI + 1); $("#lbCap").textContent = lbName + "  (" + (lbI + 1) + " of " + lbSet.length + ")"; }
  function openLb(p) { if (!p.images.length) return; lbSet = p.images; lbI = 0; lbName = p.name; showLb(); lb.classList.add("open"); $("#lbClose").focus(); }
  function closeLb() { lb.classList.remove("open"); }
  function stepLb(d) { lbI = (lbI + d + lbSet.length) % lbSet.length; showLb(); }
  $("#lbClose").addEventListener("click", closeLb);
  $("#lbPrev").addEventListener("click", () => stepLb(-1));
  $("#lbNext").addEventListener("click", () => stepLb(1));
  lb.addEventListener("click", e => { if (e.target === lb) closeLb(); });
  document.addEventListener("keydown", e => { if (!lb.classList.contains("open")) return; if (e.key === "ArrowLeft") stepLb(-1); if (e.key === "ArrowRight") stepLb(1); });
  let x0 = null;
  lb.addEventListener("touchstart", e => x0 = e.touches[0].clientX, { passive: true });
  lb.addEventListener("touchend", e => { if (x0 == null) return; const dx = e.changedTouches[0].clientX - x0; if (Math.abs(dx) > 50) stepLb(dx < 0 ? 1 : -1); x0 = null; });

  /* ---------- SHOP PAGE ---------- */
  const grid = $("#grid");
  if (grid) {
    const params = new URLSearchParams(location.search);
    let active = CATEGORIES.some(c => c.id === params.get("category")) ? params.get("category") : "all";
    const tabs = $("#tabs");
    tabs.innerHTML = [{ id: "all", label: "All" }, ...CATEGORIES].map(c => '<button type="button" class="tab" data-cat="' + c.id + '" aria-pressed="false">' + c.label + "</button>").join("");
    const draw = () => {
      $$(".tab", tabs).forEach(t => t.setAttribute("aria-pressed", t.dataset.cat === active));
      grid.innerHTML = PRODUCTS.filter(p => active === "all" || p.cat === active).map(p => {
        const media = p.images.length
          ? '<button type="button" class="ph" data-view="' + p.id + '" aria-label="View photos of ' + esc(p.name) + '"><img loading="lazy" src="' + img(p.images[0]) + '" alt="' + esc(p.name) + '">' + (p.images.length > 1 ? '<span class="count">' + p.images.length + " photos</span>" : "") + "</button>"
          : '<div class="noph">Photo coming soon</div>';
        return '<article class="card">' + media + '<div class="body"><span class="tag">' + esc(p.tag) + "</span><h3>" + esc(p.name) + "</h3><p>" + esc(p.desc) + '</p><div class="foot">' + priceHtml(p) + '<button type="button" class="btn sm" data-add="' + p.id + '">Add to cart</button></div></div></article>';
      }).join("");
    };
    tabs.addEventListener("click", e => {
      const t = e.target.closest(".tab"); if (!t) return;
      active = t.dataset.cat; draw();
      history.replaceState(null, "", active === "all" ? "shop.html" : "shop.html?category=" + active);
    });
    grid.addEventListener("click", e => { const v = e.target.closest("[data-view]"); if (v) openLb(byId(v.dataset.view)); });
    draw();
  }

  /* ---------- REVIEWS ---------- */
  $$("[data-reviews]").forEach(rev => {
    rev.innerHTML = (typeof REVIEWS !== "undefined" && REVIEWS.length)
      ? '<div class="rev-grid">' + REVIEWS.map(r => '<figure class="rev"><blockquote>“' + esc(r.text) + '”</blockquote><cite><strong>' + esc(r.name) + "</strong>" + esc(r.role || "") + "</cite></figure>").join("") + "</div>"
      : '<div class="invite"><h3>Be the first to share your experience</h3><p>Tried one of our soaps, oils or candles? Send us a message on Instagram and tell us how it went. With your permission, your words will appear here.</p><div class="btn-row" style="justify-content:center"><a class="btn" href="' + CONTACT.instagramUrl + '" target="_blank" rel="noopener">Message us on Instagram</a></div></div>';
  });

  /* ---------- CONTACT FORM: validation + confirmation ---------- */
  const cf = $("#contactForm");
  if (cf) {
    const msgText = () => "Name: " + $("#c_name").value.trim() + "\nEmail: " + $("#c_email").value.trim() + "\n\n" + $("#c_msg").value.trim();
    const setErr = (id, msg) => { const el = $("#" + id); el.setAttribute("aria-invalid", msg ? "true" : "false"); $("#" + id + "_err").textContent = msg; return !msg; };
    cf.addEventListener("submit", e => {
      e.preventDefault();
      const okName = setErr("c_name", $("#c_name").value.trim().length < 2 ? "Please enter your name." : "");
      const okMail = setErr("c_email", /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test($("#c_email").value.trim()) ? "" : "Please enter a valid email address.");
      const okMsg = setErr("c_msg", $("#c_msg").value.trim().length < 10 ? "Please write at least a short message (10 letters or more)." : "");
      if (!(okName && okMail && okMsg)) return;
      location.href = "mailto:" + CONTACT.email + "?subject=" + encodeURIComponent("Enquiry from the website – " + $("#c_name").value.trim()) + "&body=" + encodeURIComponent(msgText());
      $("#cfHelp").hidden = false;
    });
    $("#cfCopy").addEventListener("click", () => copy(msgText(), "Message copied"));
  }

  /* ---------- VIDEO: muted, loads when scrolled to, play/pause button ---------- */
  $$("[data-video]").forEach(frame => {
    const v = $("video", frame), btn = $(".play", frame);
    const sync = () => btn.textContent = v.paused ? "Play" : "Pause";
    btn.addEventListener("click", () => v.paused ? v.play() : v.pause());
    v.addEventListener("play", sync); v.addEventListener("pause", sync);
    if ("IntersectionObserver" in window) {
      new IntersectionObserver(es => es.forEach(en => {
        if (en.isIntersecting) { v.preload = "auto"; if (!reduce) v.play().catch(() => {}); } else if (!v.paused) v.pause();
      }), { threshold: .4 }).observe(frame);
    }
    sync();
  });

  renderCart();
})();
