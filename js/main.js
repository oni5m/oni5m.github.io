/* ============================================================
   Darlie Botanical Fresh — interactions (vanilla JS, no build)
   ============================================================ */
(function () {
  "use strict";

  const D = window.SITE_DATA;
  const PRODUCTS = D.PRODUCTS;
  const NEEDS = D.NEEDS;
  const BUNDLES = D.BUNDLES;

  const $ = (s, r) => (r || document).querySelector(s);
  const $$ = (s, r) => Array.from((r || document).querySelectorAll(s));
  const money = (n) => "€" + Number(n).toFixed(2);
  const cap = (s) => s.charAt(0).toUpperCase() + s.slice(1);

  const LS = {
    get(k, d) { try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : d; } catch (e) { return d; } },
    set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { /* private mode */ } }
  };

  /* ---------------- i18n dictionary ---------------- */
  const I18N = {
    en: {
      navProducts: "Products", navShop: "Shop by need", navOffers: "Offers & bundles",
      searchPlaceholder: "Search products…", langLabel: "EN",
      heroEyebrow: "Botanical oral care",
      heroTitle: "Fresh breath, straight from the botanical garden.",
      heroIntro: "Botanical mint and sea-salt whitening in one gentle formula.",
      heroCta: "Shop the series", heroSecondary: "Find your match",
      heroTrustRating: "4.8 average rating", heroTrustDelivery: "Free delivery over €25", heroTrustReturns: "30-day easy returns",
      carSlide1: "Botanical mint, grown for fresh breath",
      carSlide2: "Sea-salt whitening, gentle daily care",
      carSlide3: "Family bundles — save up to 17%",
      needTitle: "Shop by need", needSub: "Choose what your smile needs today.",
      featuredTitle: "Featured botanical care", viewAll: "View all products",
      addToBag: "Add to bag", adding: "Adding…", added: "Added to bag", details: "Details",
      compare: "Compare", save: "Save", saved: "Saved",
      bundleTitle: "Offers & bundles", bundleSub: "Stock up and save with curated sets for the whole family.",
      bundleAdd: "Add bundle",
      infoDeliveryTitle: "Free delivery", infoDeliveryText: "Free standard delivery on orders over €25.",
      infoReturnsTitle: "Easy returns", infoReturnsText: "Changed your mind? Return within 30 days.",
      infoBundleTitle: "Bundle savings", infoBundleText: "Save up to 17% with curated multi-packs.",
      videoTitle: "See the botanical line in action",
      videoCaption: "A short captioned brand video — replace the placeholder with your own MP4.",
      videoNote: "Tip: place your video at assets/video/botanical.mp4 and update the poster.",
      footerProducts: "Products", footerNeeds: "Shop by need", footerOffers: "Offers & support",
      footerNewsletter: "Get botanical tips", footerNewsletterPh: "Your email address", footerSubscribe: "Subscribe",
      footerNote: "Student course project — demo store, no real payment.",
      footerRights: "© 2026 Darlie Botanical Fresh. Educational project.",
      home: "Home", shopTitle: "Shop by need",
      shopSub: "Filter by what your teeth and gums need, sort by price or rating, and compare up to three products.",
      sortBy: "Sort by", sortFeatured: "Featured", sortPriceAsc: "Price: low to high", sortPriceDesc: "Price: high to low", sortRating: "Top rated",
      reset: "Reset", resultsCount: "Showing {shown} of {total} products", loadMore: "Load more",
      compareNow: "Compare", compareTitle: "Compare products", compareClear: "Clear",
      compareMax: "You can compare up to 3 products.", compareAdded: "Added to compare list", compareRemoved: "Removed from compare list",
      suitabilityTitle: "Which need fits you?", bundlePricesTitle: "Bundle prices",
      sizeLabel: "Size", qty: "Quantity", reviewsTitle: "Customer reviews", reviewsCount: "{n} reviews",
      verified: "Verified purchase", faqTitle: "Questions & delivery", deliveryTitle: "Delivery & returns",
      relatedTitle: "Related products", relatedSub: "More botanical care you may like",
      freeDelivery: "Free standard delivery over €25", easyReturns: "30-day returns on unopened items", securePay: "Secure demo checkout",
      sensitiveNote: "If you have sensitive teeth or gums, this gentle variant is recommended. Persistent pain should be checked by a dentist.",
      bagTitle: "Your bag", subtotal: "Subtotal", checkout: "Checkout",
      bagNote: "Demo store — checkout is not connected to a payment provider.",
      bagEmpty: "Your bag is empty. Add a product to get started.", bagEmptyCta: "Browse products",
      remove: "Remove", qtyLabel: "Qty", close: "Close", openMenu: "Open menu", closeMenu: "Close menu", search: "Search",
      noResults: "No products match your filters. Try resetting them.", productNotFound: "Product not found. Showing the first product instead.",
      liveAdded: "{name} added to bag", liveRemoved: "{name} removed from bag",
      liveFavAdded: "{name} saved to favourites", liveFavRemoved: "{name} removed from favourites",
      cartUpdated: "Bag updated", checkoutDemo: "This is a demo store — no payment is processed.",
      newsletterOk: "Thanks! You are subscribed (demo).",
      videoDemo: "Demo placeholder: add assets/video/botanical.mp4 to play your video.",
      bundleSaved: "Bundle added to bag", price: "Price", rating: "Rating", needs: "Needs", actions: "Actions", size: "Size",
      deliveryFaq1Q: "How long does delivery take?", deliveryFaq1A: "Standard delivery takes 2–4 business days within the region. Orders over €25 ship free.",
      deliveryFaq2Q: "What is the return policy?", deliveryFaq2A: "Unopened products can be returned within 30 days for a full refund. Opened toothpaste is returnable only if the sealed packaging is damaged.",
      deliveryFaq3Q: "Are your products cruelty-free?", deliveryFaq3A: "This student project uses placeholder branding; replace this answer with your group's verified claims before publishing.",
      faqDeliveryTitle: "Delivery & returns", breadcrumbShop: "Shop by need",
      mbbBag: "Bag", skipToContent: "Skip to main content", mainNavLabel: "Main navigation", mobileMenuLabel: "Mobile menu",
      bagAria: "Open shopping bag", langAria: "Switch language", menuAria: "Open navigation menu", searchAria: "Search products",
      carouselLabel: "Product highlights", prevSlide: "Previous slide", nextSlide: "Next slide",
      galleryLabel: "Product gallery", thumbAria: "View image {n}", pBundleLabel: "Bundle price", pBundleCta: "Add bundle",
      pBenefitsTitle: "Why you will love it", pReviewsSummary: "Average rating", faqTitle2: "Frequently asked questions",
      deliveryFaqTitle: "Delivery & returns", shopBreadcrumb: "Shop", compareTableNote: "Comparison is a demo feature for this course project.",
      favAria: "Save to favourites", favAriaPressed: "Remove from favourites", compareAria: "Compare {name}",
      sortAria: "Sort products", activeFiltersLabel: "Active filters", removeFilter: "Remove filter {label}",
      emptyCompare: "Select products to compare.", bagItemsLabel: "Bag items", total: "Total",
      reviewSummary: "Based on {n} reviews", viewDetails: "View details",
      userAria: "Open account panel", userTitle: "My account",
      userEmail: "Email", userPassword: "Password", userName: "Full name",
      userEmailPh: "you@example.com", userPasswordPh: "Enter your password", userNamePh: "Your name",
      userLoginBtn: "Sign in", userRegisterBtn: "Create account",
      userToRegister: "No account yet?", userToLogin: "Already have an account?",
      userErrNameRequired: "Please enter your name.",
      userErrEmailRequired: "Please enter your email.", userErrEmailFormat: "Please enter a valid email address.",
      userErrPasswordRequired: "Please enter your password.", userErrPasswordShort: "Password must be at least 6 characters.",
      userLoginOk: "Welcome back, {name}!", userRegisterOk: "Account created. Welcome, {name}!", userSignedOut: "Signed out.",
      userMyOrders: "My orders", userFavourites: "Favourites", userAddresses: "Addresses", userSignOut: "Sign out",
      userDemoToast: "Demo only — this section is not available in the static site.",
      userFormNote: "Demo only: credentials are stored locally in your browser and are never sent to a server."
    },
    zh: {
      navProducts: "产品", navShop: "按需求选购", navOffers: "优惠与套装",
      searchPlaceholder: "搜索产品…", langLabel: "中",
      heroEyebrow: "植物口腔护理",
      heroTitle: "清新口气，源自植物花园。",
      heroIntro: "植物薄荷与海盐美白，温和配方一次拥有。",
      heroCta: "选购系列", heroSecondary: "找到适合我的",
      heroTrustRating: "平均评分 4.8", heroTrustDelivery: "满 €25 免运费", heroTrustReturns: "30 天轻松退换",
      carSlide1: "植物薄荷，为清新口气而生",
      carSlide2: "海盐美白，温和日常护理",
      carSlide3: "家庭套装 — 最高省 17%",
      needTitle: "按需求选购", needSub: "选择今天牙齿与牙龈需要的护理。",
      featuredTitle: "精选植物护理", viewAll: "查看全部产品",
      addToBag: "加入购物袋", adding: "添加中…", added: "已加入购物袋", details: "详情",
      compare: "对比", save: "收藏", saved: "已收藏",
      bundleTitle: "优惠与套装", bundleSub: "精选组合装，全家共享更划算。",
      bundleAdd: "加入套装",
      infoDeliveryTitle: "免费配送", infoDeliveryText: "订单满 €25 标准配送免运费。",
      infoReturnsTitle: "轻松退换", infoReturnsText: "改变主意？30 天内可退换。",
      infoBundleTitle: "套装优惠", infoBundleText: "精选多支装最高省 17%。",
      videoTitle: "看看植物系列的使用演示",
      videoCaption: "带字幕的品牌短视频 —— 可替换为你自己的 MP4。",
      videoNote: "提示：将视频放到 assets/video/botanical.mp4 并更新海报图。",
      footerProducts: "产品", footerNeeds: "按需求选购", footerOffers: "优惠与支持",
      footerNewsletter: "订阅植物护理小贴士", footerNewsletterPh: "你的邮箱地址", footerSubscribe: "订阅",
      footerNote: "学生课程项目 —— 演示商店，不产生真实支付。",
      footerRights: "© 2026 Darlie Botanical Fresh。教学项目。",
      home: "首页", shopTitle: "按需求选购",
      shopSub: "按牙齿与牙龈需求筛选，按价格或评分排序，最多对比三款产品。",
      sortBy: "排序方式", sortFeatured: "推荐", sortPriceAsc: "价格从低到高", sortPriceDesc: "价格从高到低", sortRating: "评分最高",
      reset: "重置", resultsCount: "共 {total} 款产品，当前显示 {shown} 款", loadMore: "加载更多",
      compareNow: "开始对比", compareTitle: "产品对比", compareClear: "清空",
      compareMax: "最多可对比 3 款产品。", compareAdded: "已加入对比", compareRemoved: "已移出对比",
      suitabilityTitle: "哪项需求适合你？", bundlePricesTitle: "套装价格",
      sizeLabel: "规格", qty: "数量", reviewsTitle: "用户评价", reviewsCount: "{n} 条评价",
      verified: "已验证购买", faqTitle: "常见问题与配送", deliveryTitle: "配送与退换",
      relatedTitle: "相关产品", relatedSub: "更多你可能喜欢的植物护理",
      freeDelivery: "满 €25 标准配送免运费", easyReturns: "未拆封商品 30 天可退", securePay: "安全演示结算",
      sensitiveNote: "若牙齿或牙龈敏感，推荐这款温和配方；若疼痛持续请及时就诊牙医。",
      bagTitle: "购物袋", subtotal: "小计", checkout: "去结算",
      bagNote: "演示商店 —— 结算未连接支付服务商。",
      bagEmpty: "购物袋还是空的，先挑选一款产品吧。", bagEmptyCta: "去逛逛",
      remove: "移除", qtyLabel: "数量", close: "关闭", openMenu: "打开菜单", closeMenu: "关闭菜单", search: "搜索",
      noResults: "没有符合筛选条件的产品，试试重置筛选。", productNotFound: "未找到该产品，已显示第一款产品。",
      liveAdded: "{name} 已加入购物袋", liveRemoved: "{name} 已移出购物袋",
      liveFavAdded: "{name} 已加入收藏", liveFavRemoved: "{name} 已取消收藏",
      cartUpdated: "购物袋已更新", checkoutDemo: "这是演示商店，不会产生真实支付。",
      newsletterOk: "订阅成功（演示）！",
      videoDemo: "演示占位：将 assets/video/botanical.mp4 放入项目即可播放。",
      bundleSaved: "套装已加入购物袋", price: "价格", rating: "评分", needs: "适用需求", actions: "操作", size: "规格",
      deliveryFaq1Q: "配送需要多久？", deliveryFaq1A: "区域内标准配送通常需要 2–4 个工作日；满 €25 免运费。",
      deliveryFaq2Q: "退换政策是怎样的？", deliveryFaq2A: "未拆封产品 30 天内可全额退款；已开封牙膏仅在密封包装破损时可退。",
      deliveryFaq3Q: "产品是否 cruelty-free（无动物实验）？", deliveryFaq3A: "本学生项目使用占位品牌信息，正式发布前请替换为小组核实过的声明。",
      faqDeliveryTitle: "配送与退换", breadcrumbShop: "按需求选购",
      mbbBag: "购物袋", skipToContent: "跳到主要内容", mainNavLabel: "主导航", mobileMenuLabel: "移动菜单",
      bagAria: "打开购物袋", langAria: "切换语言", menuAria: "打开导航菜单", searchAria: "搜索产品",
      carouselLabel: "产品亮点", prevSlide: "上一张", nextSlide: "下一张",
      galleryLabel: "产品图库", thumbAria: "查看图片 {n}", pBundleLabel: "套装价", pBundleCta: "加入套装",
      pBenefitsTitle: "你会喜欢的理由", pReviewsSummary: "平均评分", faqTitle2: "常见问题",
      deliveryFaqTitle: "配送与退换", shopBreadcrumb: "商店", compareTableNote: "对比功能为课程项目演示。",
      favAria: "加入收藏", favAriaPressed: "取消收藏", compareAria: "对比 {name}",
      sortAria: "产品排序", activeFiltersLabel: "已选筛选", removeFilter: "移除筛选 {label}",
      emptyCompare: "请选择要对比的产品。", bagItemsLabel: "购物袋商品", total: "合计",
      reviewSummary: "基于 {n} 条评价", viewDetails: "查看详情",
      userAria: "打开账户面板", userTitle: "我的账户",
      userEmail: "邮箱", userPassword: "密码", userName: "姓名",
      userEmailPh: "you@example.com", userPasswordPh: "请输入密码", userNamePh: "你的姓名",
      userLoginBtn: "登录", userRegisterBtn: "注册账户",
      userToRegister: "还没有账户？", userToLogin: "已有账户？",
      userErrNameRequired: "请输入姓名。",
      userErrEmailRequired: "请输入邮箱。", userErrEmailFormat: "请输入有效的邮箱地址。",
      userErrPasswordRequired: "请输入密码。", userErrPasswordShort: "密码至少 6 位。",
      userLoginOk: "欢迎回来，{name}！", userRegisterOk: "账户已创建，欢迎，{name}！", userSignedOut: "已退出登录。",
      userMyOrders: "我的订单", userFavourites: "我的收藏", userAddresses: "收货地址", userSignOut: "退出登录",
      userDemoToast: "演示功能：静态站点暂未开放该模块。",
      userFormNote: "仅作演示：账号信息保存在本机浏览器中，不会上传到服务器。"
    }
  };

  let lang = LS.get("dbf_lang_v1", "en");
  if (!I18N[lang]) lang = "en";
  function t(k, vars) {
    let s = (I18N[lang] && I18N[lang][k]) || I18N.en[k] || k;
    if (vars) Object.keys(vars).forEach((k2) => { s = s.replace("{" + k2 + "}", vars[k2]); });
    return s;
  }
  function pick(obj, base) {
    return lang === "zh" ? (obj[base + "Zh"] != null ? obj[base + "Zh"] : obj[base + "En"]) : (obj[base + "En"] != null ? obj[base + "En"] : obj[base + "Zh"]);
  }

  /* ---------------- Storage state ---------------- */
  let cart = LS.get("dbf_cart_v1", {});
  let favs = new Set(LS.get("dbf_favs_v1", []));
  let user = LS.get("darlie_user", null);
  let userMode = "login";
  const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  function saveCart() { LS.set("dbf_cart_v1", cart); }
  function saveFavs() { LS.set("dbf_favs_v1", Array.from(favs)); }
  const cartCount = () => Object.values(cart).reduce((s, e) => s + e.qty, 0);
  const cartTotal = () => Object.values(cart).reduce((s, e) => s + e.qty * e.price, 0);

  /* ---------------- Toast & live region ---------------- */
  let toastTimer = null;
  function toast(msg) {
    const el = $("#toast");
    if (!el) return;
    el.textContent = msg;
    el.hidden = false;
    requestAnimationFrame(() => el.classList.add("show"));
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => { el.classList.remove("show"); setTimeout(() => { el.hidden = true; }, 240); }, 2400);
  }
  function announce(msg) {
    const lr = $("#liveRegion");
    if (lr) lr.textContent = msg;
  }

  /* ---------------- Catalog helpers ---------------- */
  function findProduct(id) { return PRODUCTS.find((p) => p.id === id); }
  function findBundle(id) { return BUNDLES.find((b) => b.id === id); }
  function needById(id) { return NEEDS.find((n) => n.id === id); }
  function productNeeds(p) { return p.needs.map(needById).filter(Boolean); }
  function starsHtml(rating) {
    const full = Math.round(rating);
    let html = '<span class="stars" role="img" aria-label="' + rating.toFixed(1) + ' / 5">';
    for (let i = 0; i < 5; i++) html += '<img src="./assets/icons/star.svg" alt="" width="15" height="15" style="opacity:' + (i < full ? 1 : 0.35) + '">';
    return html + "</span>";
  }

  /* ---------------- Cart UI ---------------- */
  function addToCart(entry) {
    const key = entry.key;
    if (cart[key]) cart[key].qty += entry.qty;
    else cart[key] = entry;
    saveCart();
    updateBagUI();
    announce(t("liveAdded", { name: entry.name }));
  }
  function changeCartQty(key, delta) {
    if (!cart[key]) return;
    cart[key].qty += delta;
    if (cart[key].qty <= 0) delete cart[key];
    saveCart();
    updateBagUI();
  }
  function removeCartEntry(key) {
    const name = cart[key] ? cart[key].name : "";
    delete cart[key];
    saveCart();
    updateBagUI();
    if (name) announce(t("liveRemoved", { name }));
  }
  function updateBagUI() {
    const count = cartCount();
    const badge = $("#bagBadge");
    if (badge) { badge.textContent = count; badge.hidden = count === 0; }
    const mbbBar = $("#mobileBagBar");
    if (mbbBar) mbbBar.hidden = count === 0 || document.body.classList.contains("page-product");
    const mbbCount = $("#mbbCount"), mbbTotal = $("#mbbTotal");
    if (mbbCount) mbbCount.textContent = count;
    if (mbbTotal) mbbTotal.textContent = money(cartTotal());
    renderBagItems();
  }
  function renderBagItems() {
    const wrap = $("#bagItems");
    if (!wrap) return;
    const entries = Object.values(cart);
    if (!entries.length) {
      wrap.innerHTML = '<div class="bag-empty"><img src="./assets/icons/bag.svg" alt=""><p>' + t("bagEmpty") + '</p><a class="btn btn-secondary btn-sm" href="shop.html">' + t("bagEmptyCta") + "</a></div>";
    } else {
      wrap.innerHTML = entries.map((e) => {
        const key = encodeURIComponent(e.key);
        return '<div class="bag-item">' +
          '<img src="' + e.image + '" alt="' + e.name + '">' +
          '<div><h3>' + e.name + '</h3><div class="bi-meta">' + (e.sizeLabel || "") + "</div>" +
          '<div class="bi-price">' + money(e.price * e.qty) + "</div></div>" +
          '<div class="bi-right"><div class="bag-qty">' +
          '<button type="button" data-bag-qty="' + key + '" data-delta="-1" aria-label="' + t("qtyLabel") + ' -"><img src="./assets/icons/minus.svg" alt=""></button>' +
          "<span>" + e.qty + "</span>" +
          '<button type="button" data-bag-qty="' + key + '" data-delta="1" aria-label="' + t("qtyLabel") + ' +"><img src="./assets/icons/plus.svg" alt=""></button></div>' +
          '<button type="button" class="bag-remove" data-bag-remove="' + key + '" aria-label="' + t("remove") + '"><img src="./assets/icons/trash.svg" alt=""></button>' +
          "</div></div>";
      }).join("");
    }
    const totalEl = $("#bagTotal");
    if (totalEl) totalEl.textContent = money(cartTotal());
  }
  function openBag() {
    const drawer = $("#bagDrawer"), overlay = $("#bagOverlay");
    if (!drawer) return;
    drawer.hidden = false; overlay.hidden = false;
    requestAnimationFrame(() => { drawer.classList.add("open"); overlay.classList.add("open"); });
    document.body.style.overflow = "hidden";
    const close = $("#bagClose"); if (close) close.focus();
  }
  function closeBag() {
    const drawer = $("#bagDrawer"), overlay = $("#bagOverlay");
    if (!drawer) return;
    drawer.classList.remove("open"); overlay.classList.remove("open");
    document.body.style.overflow = "";
    setTimeout(() => { drawer.hidden = true; overlay.hidden = true; }, 260);
  }

  /* ---------------- User account panel (demo, local only) ---------------- */
  function escapeHtml(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  }
  function syncUserButton() {
    const btn = $("#userOpen");
    if (!btn) return;
    const img = btn.querySelector("img");
    const av = $("#userAvatar");
    if (user) {
      if (img) img.hidden = true;
      if (av) {
        av.hidden = false;
        av.textContent = (user.name || user.email || "U").trim().charAt(0).toUpperCase();
      }
    } else {
      if (img) img.hidden = false;
      if (av) av.hidden = true;
    }
    btn.setAttribute("aria-label", t("userAria"));
  }
  function userErrorIcon() {
    return '<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>';
  }
  function loginFormHtml() {
    return '<form class="user-form" id="userLoginForm" novalidate>' +
      '<div class="user-field" data-field="email">' +
        '<label for="userEmail" data-i18n="userEmail">Email</label>' +
        '<input type="email" id="userEmail" name="email" autocomplete="email" placeholder="you@example.com" data-i18n-placeholder="userEmailPh" required>' +
        '<p class="user-error" id="userEmailError" hidden></p>' +
      '</div>' +
      '<div class="user-field" data-field="password">' +
        '<label for="userPassword" data-i18n="userPassword">Password</label>' +
        '<input type="password" id="userPassword" name="password" autocomplete="current-password" placeholder="Enter your password" data-i18n-placeholder="userPasswordPh" required>' +
        '<p class="user-error" id="userPasswordError" hidden></p>' +
      '</div>' +
      '<button type="submit" class="btn btn-primary btn-block user-submit" data-i18n="userLoginBtn">Sign in</button>' +
      '<p class="user-switch"><span data-i18n="userToRegister">No account yet?</span> <button type="button" data-user-switch="register" data-i18n="userRegisterBtn">Create account</button></p>' +
      '<p class="user-note" data-i18n="userFormNote">Demo only: credentials are stored locally in your browser and are never sent to a server.</p>' +
    '</form>';
  }
  function registerFormHtml() {
    return '<form class="user-form" id="userRegisterForm" novalidate>' +
      '<div class="user-field" data-field="name">' +
        '<label for="userName" data-i18n="userName">Full name</label>' +
        '<input type="text" id="userName" name="name" autocomplete="name" placeholder="Your name" data-i18n-placeholder="userNamePh" required>' +
        '<p class="user-error" id="userNameError" hidden></p>' +
      '</div>' +
      '<div class="user-field" data-field="email">' +
        '<label for="userEmail" data-i18n="userEmail">Email</label>' +
        '<input type="email" id="userEmail" name="email" autocomplete="email" placeholder="you@example.com" data-i18n-placeholder="userEmailPh" required>' +
        '<p class="user-error" id="userEmailError" hidden></p>' +
      '</div>' +
      '<div class="user-field" data-field="password">' +
        '<label for="userPassword" data-i18n="userPassword">Password</label>' +
        '<input type="password" id="userPassword" name="password" autocomplete="new-password" placeholder="Enter your password" data-i18n-placeholder="userPasswordPh" required>' +
        '<p class="user-error" id="userPasswordError" hidden></p>' +
      '</div>' +
      '<button type="submit" class="btn btn-primary btn-block user-submit" data-i18n="userRegisterBtn">Create account</button>' +
      '<p class="user-switch"><span data-i18n="userToLogin">Already have an account?</span> <button type="button" data-user-switch="login" data-i18n="userLoginBtn">Sign in</button></p>' +
      '<p class="user-note" data-i18n="userFormNote">Demo only: credentials are stored locally in your browser and are never sent to a server.</p>' +
    '</form>';
  }
  function renderUserPanel() {
    const body = $("#userBody");
    if (!body) return;
    if (user) {
      const initial = (user.name || user.email || "U").trim().charAt(0).toUpperCase();
      body.innerHTML =
        '<div class="user-profile">' +
          '<div class="up-avatar" aria-hidden="true">' + escapeHtml(initial) + '</div>' +
          '<div class="up-info"><div class="up-name">' + escapeHtml(user.name || user.email) + '</div>' +
          '<div class="up-email">' + escapeHtml(user.email) + '</div></div>' +
        '</div>' +
        '<div class="user-menu">' +
          '<button type="button" class="user-menu-btn" data-user-menu="orders"><img src="./assets/icons/bag.svg" alt=""><span data-i18n="userMyOrders">My orders</span><img class="chev" src="./assets/icons/chevron-right.svg" alt=""></button>' +
          '<button type="button" class="user-menu-btn" data-user-menu="favs"><img src="./assets/icons/heart-outline.svg" alt=""><span data-i18n="userFavourites">Favourites</span><img class="chev" src="./assets/icons/chevron-right.svg" alt=""></button>' +
          '<button type="button" class="user-menu-btn" data-user-menu="addresses"><img src="./assets/icons/truck.svg" alt=""><span data-i18n="userAddresses">Addresses</span><img class="chev" src="./assets/icons/chevron-right.svg" alt=""></button>' +
        '</div>' +
        '<button type="button" class="btn btn-secondary btn-block" id="userSignOut" data-i18n="userSignOut">Sign out</button>' +
        '<p class="user-note" data-i18n="userFormNote">Demo only: credentials are stored locally in your browser and are never sent to a server.</p>';
    } else if (userMode === "register") {
      body.innerHTML = registerFormHtml();
    } else {
      body.innerHTML = loginFormHtml();
    }
  }
  function setUserFieldError(fieldName, msgKey) {
    const body = $("#userBody");
    if (!body) return;
    const field = body.querySelector('[data-field="' + fieldName + '"]');
    if (!field) return;
    const err = field.querySelector(".user-error");
    const input = field.querySelector("input");
    if (msgKey) {
      err.hidden = false;
      err.innerHTML = userErrorIcon() + "<span>" + t(msgKey) + "</span>";
      field.classList.add("has-error");
      if (input) input.setAttribute("aria-invalid", "true");
    } else {
      err.hidden = true;
      err.textContent = "";
      field.classList.remove("has-error");
      if (input) input.removeAttribute("aria-invalid");
    }
  }
  function handleUserSubmit(e) {
    e.preventDefault();
    const form = e.target;
    if (!form || !form.querySelector) return;
    const isRegister = form.id === "userRegisterForm";
    const email = (form.querySelector('[name="email"]').value || "").trim();
    const password = form.querySelector('[name="password"]').value || "";
    const nameInput = form.querySelector('[name="name"]');
    const name = nameInput ? nameInput.value.trim() : "";
    ["name", "email", "password"].forEach((f) => setUserFieldError(f, null));
    let ok = true;
    if (isRegister && name.length < 2) { setUserFieldError("name", "userErrNameRequired"); ok = false; }
    if (!email) { setUserFieldError("email", "userErrEmailRequired"); ok = false; }
    else if (!EMAIL_RE.test(email)) { setUserFieldError("email", "userErrEmailFormat"); ok = false; }
    if (!password) { setUserFieldError("password", "userErrPasswordRequired"); ok = false; }
    else if (password.length < 6) { setUserFieldError("password", "userErrPasswordShort"); ok = false; }
    if (!ok) {
      const firstErr = form.querySelector(".has-error input");
      if (firstErr) firstErr.focus();
      return;
    }
    const derivedName = email.split("@")[0].replace(/[._-]+/g, " ").replace(/\b\w/g, (c) => c.toUpperCase());
    if (isRegister) {
      user = { name: name || derivedName, email: email };
      LS.set("darlie_user", user);
      toast(t("userRegisterOk", { name: user.name }));
    } else {
      user = { name: (user && user.name) || derivedName, email: email };
      LS.set("darlie_user", user);
      toast(t("userLoginOk", { name: user.name }));
    }
    syncUserButton();
    renderUserPanel();
    const closeBtn = $("#userClose");
    if (closeBtn) closeBtn.focus();
  }
  function signOutUser() {
    user = null;
    try { localStorage.removeItem("darlie_user"); } catch (e) { /* ignore */ }
    userMode = "login";
    syncUserButton();
    renderUserPanel();
    toast(t("userSignedOut"));
    const email = $("#userEmail");
    if (email) email.focus();
  }
  function initUserPanel() {
    const body = $("#userBody");
    if (!body) return;
    body.addEventListener("submit", handleUserSubmit);
    body.addEventListener("click", (e) => {
      const sw = e.target.closest("[data-user-switch]");
      if (sw) {
        userMode = sw.dataset.userSwitch === "register" ? "register" : "login";
        renderUserPanel();
        const first = body.querySelector("input");
        if (first) first.focus();
        return;
      }
      const menu = e.target.closest("[data-user-menu]");
      if (menu) { toast(t("userDemoToast")); return; }
      const signOut = e.target.closest("#userSignOut");
      if (signOut) signOutUser();
    });
  }
  function openUser() {
    const drawer = $("#userDrawer"), overlay = $("#userOverlay");
    if (!drawer) return;
    if (!user) userMode = "login";
    renderUserPanel();
    drawer.hidden = false;
    overlay.hidden = false;
    requestAnimationFrame(() => { drawer.classList.add("open"); overlay.classList.add("open"); });
    document.body.style.overflow = "hidden";
    const close = $("#userClose");
    if (close) close.focus();
  }
  function closeUser() {
    const drawer = $("#userDrawer"), overlay = $("#userOverlay");
    if (!drawer || drawer.hidden) return;
    drawer.classList.remove("open");
    overlay.classList.remove("open");
    document.body.style.overflow = "";
    setTimeout(() => { drawer.hidden = true; overlay.hidden = true; }, 260);
    const opener = $("#userOpen");
    if (opener) opener.focus();
  }

  /* ---------------- Favorites ---------------- */
  function syncFavButtons(id) {
    $$('[data-fav="' + id + '"]').forEach((btn) => {
      const on = favs.has(id);
      btn.setAttribute("aria-pressed", String(on));
      const img = btn.querySelector("img");
      if (img) img.src = on ? "./assets/icons/heart-filled.svg" : "./assets/icons/heart-outline.svg";
      btn.setAttribute("aria-label", on ? t("favAriaPressed") : t("favAria"));
      const label = btn.querySelector("[data-fav-label]");
      if (label) label.textContent = on ? t("saved") : t("save");
    });
  }
  function toggleFav(id) {
    const p = findProduct(id) || findBundle(id);
    const name = p ? pick(p, "name") : id;
    if (favs.has(id)) { favs.delete(id); toast(t("liveFavRemoved", { name })); announce(t("liveFavRemoved", { name })); }
    else { favs.add(id); toast(t("liveFavAdded", { name })); announce(t("liveFavAdded", { name })); }
    saveFavs();
    syncFavButtons(id);
  }

  /* ---------------- Shared card builders ---------------- */
  function productCard(p, opts) {
    opts = opts || {};
    const savePct = p.compareAt ? Math.round((1 - p.price / p.compareAt) * 100) : 0;
    const tag = p.tagEn ? '<span class="card-tag' + (p.tagEn === "Whitening" ? " tag-red" : "") + '">' + pick(p, "tag") + "</span>" : "";
    const compare = opts.compare ? '<label class="compare-check"><input type="checkbox" data-compare="' + p.id + '" aria-label="' + t("compareAria", { name: pick(p, "name") }) + '"><span>' + t("compare") + "</span></label>" : "";
    return '<article class="product-card reveal" data-id="' + p.id + '">' +
      '<div class="card-media">' +
      '<a class="card-img-link" href="product.html?id=' + p.id + '" aria-label="' + pick(p, "name") + '">' +
      '<img src="' + p.image + '" alt="' + pick(p, "name") + " — " + pick(p, "short") + '" loading="lazy"></a>' +
      tag +
      (savePct ? '<span class="save-badge">-' + savePct + "%</span>" : "") +
      '<button type="button" class="fav-btn" data-fav="' + p.id + '" aria-pressed="false" aria-label="' + t("favAria") + '"><img src="./assets/icons/heart-outline.svg" alt=""></button>' +
      "</div>" +
      '<div class="card-body">' +
      '<h3 class="card-title"><a href="product.html?id=' + p.id + '">' + pick(p, "name") + "</a></h3>" +
      '<p class="card-meta">' + pick(p, "tag") + " · " + p.sizes[0].label + " · " + money(p.price) + "</p>" +
      '<div class="card-rating">' + starsHtml(p.rating) + "<span>" + p.rating.toFixed(1) + '</span><span class="muted">(' + p.reviewCount + ")</span></div>" +
      '<div class="card-price"><strong>' + money(p.price) + "</strong>" + (p.compareAt ? "<s>" + money(p.compareAt) + "</s>" : "") + "</div>" +
      '<div class="card-actions">' +
      '<button type="button" class="btn btn-primary btn-sm add-btn" data-add="' + p.id + '"><span data-add-label>' + t("addToBag") + "</span></button>" +
      '<a class="btn btn-secondary btn-sm" href="product.html?id=' + p.id + '">' + t("details") + "</a>" +
      "</div>" + compare + "</div></article>";
  }
  function bundleCard(b) {
    const savePct = Math.round((1 - b.price / b.compareAt) * 100);
    return '<article class="bundle-card reveal" data-id="' + b.id + '">' +
      '<img src="' + b.image + '" alt="' + pick(b, "name") + " — " + pick(b, "desc") + '" loading="lazy">' +
      '<div class="bundle-body">' +
      '<span class="bundle-badge">' + pick(b, "badge") + "</span>" +
      "<h3>" + pick(b, "name") + "</h3>" +
      "<p>" + pick(b, "desc") + "</p>" +
      '<div class="bundle-price"><strong>' + money(b.price) + "</strong><s>" + money(b.compareAt) + "</s></div>" +
      '<button type="button" class="btn btn-primary btn-sm" data-bundle-add="' + b.id + '">' + t("bundleAdd") + "</button>" +
      "</div></article>";
  }

  /* ---------------- Home page ---------------- */
  function renderHomeChips() {
    const wrap = $("#homeChips");
    if (!wrap) return;
    wrap.innerHTML = NEEDS.map((n) =>
      '<a class="chip" href="shop.html?need=' + n.id + '"><img class="chip-check" src="./assets/icons/check.svg" alt="">' + pick(n, "label") + "</a>"
    ).join("");
  }
  function renderFeatured() {
    const wrap = $("#featuredGrid");
    if (!wrap) return;
    wrap.innerHTML = PRODUCTS.map((p) => productCard(p)).join("");
    observeReveals(wrap);
  }
  function renderBundles(containerId) {
    const wrap = $("#" + containerId);
    if (!wrap) return;
    wrap.innerHTML = BUNDLES.map(bundleCard).join("");
    observeReveals(wrap);
  }
  function renderSuitability() {
    const wrap = $("#suitabilityGrid");
    if (!wrap) return;
    wrap.innerHTML = NEEDS.map((n) =>
      '<div class="suit-card reveal"><h3><img src="./assets/icons/leaf.svg" alt="">' + pick(n, "label") + "</h3>" +
      "<p>" + pick(n, "blurb") + '</p><a class="text-link" href="shop.html?need=' + n.id + '">' + t("viewAll") + " →</a></div>"
    ).join("");
    observeReveals(wrap);
  }

  /* ---------------- Shop page ---------------- */
  const shop = { needs: new Set(), q: "", sort: "featured", visible: 3 };
  function initShopState() {
    const params = new URLSearchParams(location.search);
    if (params.get("need")) {
      const n = needById(params.get("need"));
      if (n) shop.needs.add(n.id);
    }
    shop.q = (params.get("q") || "").trim().toLowerCase();
    const sortSel = $("#sortSelect");
    if (sortSel) { shop.sort = sortSel.value; sortSel.addEventListener("change", () => { shop.sort = sortSel.value; shop.visible = 3; renderShopGrid(); }); }
    const resetBtn = $("#resetFilters");
    if (resetBtn) resetBtn.addEventListener("click", resetShopFilters);
    const moreBtn = $("#loadMore");
    if (moreBtn) moreBtn.addEventListener("click", () => { shop.visible += 3; renderShopGrid(); });
    const cmpBtn = $("#compareBtn");
    if (cmpBtn) cmpBtn.addEventListener("click", openCompareModal);
    const cmpClear = $("#compareClear");
    if (cmpClear) cmpClear.addEventListener("click", clearCompare);
    const cmpClose = $("#compareClose");
    if (cmpClose) cmpClose.addEventListener("click", closeCompareModal);
    const overlay = $("#compareModal");
    if (overlay) overlay.addEventListener("click", (e) => { if (e.target === overlay) closeCompareModal(); });
  }
  function resetShopFilters() {
    shop.needs.clear(); shop.q = ""; shop.sort = "featured"; shop.visible = 3;
    const sortSel = $("#sortSelect"); if (sortSel) sortSel.value = "featured";
    history.replaceState(null, "", location.pathname + location.hash);
    renderShopChips(); renderActiveFilters(); renderShopGrid();
  }
  function filteredProducts() {
    let list = PRODUCTS.slice();
    if (shop.needs.size) list = list.filter((p) => p.needs.some((id) => shop.needs.has(id)));
    if (shop.q) {
      list = list.filter((p) => {
        const hay = [p.nameEn, p.nameZh, p.shortEn, p.shortZh, p.descEn, p.descZh, p.tagEn, p.tagZh].join(" ").toLowerCase();
        return hay.includes(shop.q);
      });
    }
    if (shop.sort === "price-asc") list.sort((a, b) => a.price - b.price);
    else if (shop.sort === "price-desc") list.sort((a, b) => b.price - a.price);
    else if (shop.sort === "rating") list.sort((a, b) => b.rating - a.rating);
    return list;
  }
  function renderShopChips() {
    const wrap = $("#shopChips");
    if (!wrap) return;
    wrap.innerHTML = NEEDS.map((n) => {
      const on = shop.needs.has(n.id);
      return '<button type="button" class="chip' + (on ? " is-active" : "") + '" data-need="' + n.id + '" aria-pressed="' + on + '">' +
        '<img class="chip-check" src="./assets/icons/check.svg" alt="">' + pick(n, "label") + "</button>";
    }).join("");
  }
  function renderActiveFilters() {
    const wrap = $("#activeFilters");
    if (!wrap) return;
    const chips = Array.from(shop.needs).map((id) => {
      const n = needById(id);
      return '<span class="removable-chip">' + pick(n, "label") +
        '<button type="button" data-remove-filter="' + id + '" aria-label="' + t("removeFilter", { label: pick(n, "label") }) + '"><img src="./assets/icons/close.svg" alt=""></button></span>';
    }).join("");
    wrap.hidden = !chips && !shop.q;
    wrap.innerHTML = (chips ? '<span class="af-label">' + t("activeFiltersLabel") + ":</span>" + chips : "") +
      (shop.q ? '<span class="removable-chip">' + shop.q + '<button type="button" data-remove-q aria-label="' + t("removeFilter", { label: shop.q }) + '"><img src="./assets/icons/close.svg" alt=""></button></span>' : "");
  }
  function renderShopGrid() {
    const grid = $("#shopGrid");
    if (!grid) return;
    const list = filteredProducts();
    const count = $("#resultCount");
    if (count) count.textContent = t("resultsCount", { shown: Math.min(shop.visible, list.length), total: list.length });
    if (!list.length) {
      grid.innerHTML = '<p class="muted" style="grid-column:1/-1;text-align:center;padding:40px 0">' + t("noResults") + "</p>";
    } else {
      grid.innerHTML = list.slice(0, shop.visible).map((p) => productCard(p, { compare: true })).join("");
      observeReveals(grid);
    }
    const more = $("#loadMore");
    if (more) more.hidden = list.length <= shop.visible;
    syncCompareCheckboxes();
  }
  function renderShopAll() { renderShopChips(); renderActiveFilters(); renderShopGrid(); renderCompareBar(); }

  /* ---------------- Compare ---------------- */
  let compareIds = [];
  function syncCompareCheckboxes() {
    $$("[data-compare]").forEach((cb) => { cb.checked = compareIds.includes(cb.dataset.compare); });
  }
  function toggleCompare(id, checked) {
    if (checked && compareIds.length >= 3) { toast(t("compareMax")); syncCompareCheckboxes(); return; }
    if (checked) { if (!compareIds.includes(id)) compareIds.push(id); toast(t("compareAdded")); }
    else { compareIds = compareIds.filter((x) => x !== id); toast(t("compareRemoved")); }
    renderCompareBar();
  }
  function renderCompareBar() {
    const bar = $("#compareBar");
    if (!bar) return;
    bar.hidden = compareIds.length === 0;
    const sel = $("#compareSelected");
    if (!sel) return;
    sel.innerHTML = compareIds.map((id) => {
      const p = findProduct(id);
      return '<span class="compare-pill">' + pick(p, "name") +
        '<button type="button" data-compare-remove="' + id + '" aria-label="' + t("remove") + '"><img src="./assets/icons/close.svg" alt=""></button></span>';
    }).join("");
  }
  function clearCompare() { compareIds = []; syncCompareCheckboxes(); renderCompareBar(); }
  function openCompareModal() {
    const modal = $("#compareModal"), body = $("#compareBody");
    if (!modal || !body) return;
    if (!compareIds.length) { body.innerHTML = '<p class="muted">' + t("emptyCompare") + "</p>"; modal.hidden = false; return; }
    const rows = compareIds.map((id) => findProduct(id));
    body.innerHTML = '<div style="overflow-x:auto"><table class="compare-table"><thead><tr>' +
      "<th></th><th>" + t("price") + "</th><th>" + t("rating") + "</th><th>" + t("needs") + "</th><th>" + t("size") + "</th><th>" + t("actions") + "</th>" +
      "</tr></thead><tbody>" + rows.map((p) =>
        "<tr><td class='cmp-img'><img src='" + p.image + "' alt='" + pick(p, "name") + "'></td>" +
        "<td class='cmp-name'>" + pick(p, "name") + "</td>" +
        "<td class='cmp-price'>" + money(p.price) + (p.compareAt ? " <s class='muted'>" + money(p.compareAt) + "</s>" : "") + "</td>" +
        "<td>" + p.rating.toFixed(1) + " (" + p.reviewCount + ")</td>" +
        "<td>" + productNeeds(p).map((n) => pick(n, "label")).join(", ") + "</td>" +
        "<td>" + p.sizes.map((s) => s.label).join(", ") + "</td>" +
        "<td><button class='btn btn-primary btn-sm' data-compare-add='" + p.id + "'>" + t("addToBag") + "</button></td></tr>"
      ).join("") + "</tbody></table></div><p class='muted' style='font-size:13px;margin-top:14px'>" + t("compareTableNote") + "</p>";
    modal.hidden = false;
    const close = $("#compareClose"); if (close) close.focus();
  }
  function closeCompareModal() { const m = $("#compareModal"); if (m) m.hidden = true; }

  /* ---------------- Product page ---------------- */
  const productState = { p: null, sizeId: "120g", qty: 1 };
  function initProductPage() {
    const params = new URLSearchParams(location.search);
    let id = params.get("id");
    let p = findProduct(id);
    if (!p) { p = PRODUCTS[0]; if (id) toast(t("productNotFound")); }
    productState.p = p;
    productState.sizeId = p.sizes[0].id;
    productState.qty = 1;
    renderProduct();
    const qtyInput = $("#qtyInput");
    if (qtyInput) qtyInput.addEventListener("change", () => {
      let v = parseInt(qtyInput.value, 10); if (isNaN(v) || v < 1) v = 1; if (v > 99) v = 99;
      productState.qty = v; qtyInput.value = v; updateStickyPrice();
    });
    const sticky = $("#productStickyBar");
    window.addEventListener("scroll", () => {
      if (!sticky) return;
      sticky.hidden = window.scrollY < 520;
    }, { passive: true });
  }
  function currentSize() { return productState.p.sizes.find((s) => s.id === productState.sizeId) || productState.p.sizes[0]; }
  function renderProduct() {
    const p = productState.p;
    if (!p) return;
    document.title = pick(p, "name") + " — Darlie Botanical Fresh";
    const crumb = $("#crumbName"); if (crumb) crumb.textContent = pick(p, "name");
    const tag = $("#pTag");
    if (tag) { tag.textContent = pick(p, "tag"); tag.className = "card-tag" + (p.tagEn === "Whitening" ? " tag-red" : ""); }
    const name = $("#pName"); if (name) name.textContent = pick(p, "name");
    const rating = $("#pRating");
    if (rating) rating.innerHTML = starsHtml(p.rating) + "<span>" + p.rating.toFixed(1) + "</span><a href='#reviews'>" + t("reviewsCount", { n: p.reviewCount }) + "</a>";
    const short = $("#pShort"); if (short) short.textContent = pick(p, "short");
    const price = $("#pPrice"); if (price) price.textContent = money(currentSize().price);
    const compare = $("#pCompare"); if (compare) compare.textContent = p.compareAt ? money(p.compareAt) : "";
    const save = $("#pSave");
    if (save) { const pct = Math.round((1 - currentSize().price / p.compareAt) * 100); save.textContent = "-" + pct + "%"; save.hidden = !p.compareAt; }
    const bundle = $("#pBundle");
    if (bundle) bundle.innerHTML = "<span>" + t("pBundleLabel") + ": <strong>" + money(p.bundle.price) + "</strong> <s class='muted'>" + money(p.bundle.compareAt) + "</s></span>" +
      '<button type="button" class="btn btn-secondary btn-sm" data-bundle-add="' + p.id + '">' + t("pBundleCta") + "</button>";
    const sizes = $("#sizeOptions");
    if (sizes) sizes.innerHTML = p.sizes.map((s) =>
      '<label class="size-option"><input type="radio" name="size" value="' + s.id + '"' + (s.id === productState.sizeId ? " checked" : "") + '><span>' + s.label + " · " + money(s.price) + "</span></label>"
    ).join("");
    const qtyInput = $("#qtyInput"); if (qtyInput) qtyInput.value = productState.qty;
    const fav = $("#pFav");
    if (fav) { fav.dataset.fav = p.id; syncFavButtons(p.id); }
    const pAdd = $("#pAdd"); if (pAdd) pAdd.dataset.add = p.id;
    const benefits = $("#pBenefits");
    if (benefits) benefits.innerHTML = p.benefits.map((b) =>
      "<li><img src='./assets/icons/" + b.icon + ".svg' alt=''><div><strong>" + pick(b, "t") + "</strong><span>" + pick(b, "d") + "</span></div></li>"
    ).join("");
    const note = $("#pNote");
    if (note) note.querySelector("p").textContent = lang === "zh" ? p.sensitiveNoteZh : p.sensitiveNoteEn;
    renderGallery(p);
    renderReviews(p);
    renderFaqs(p);
    renderRelated(p);
    updateStickyPrice();
  }
  function renderGallery(p) {
    const main = $("#galleryMain");
    const thumbs = $("#galleryThumbs");
    if (!main || !thumbs) return;
    const slides = [
      { src: p.image, alt: pick(p, "name") + " — " + pick(p, "short") },
      { src: "./assets/images/hero-botanical.svg", alt: t("heroEyebrow") + " — botanical illustration" },
      { src: "./assets/images/bundle-family.svg", alt: pick(findBundle("family-pack"), "name") + " — " + pick(findBundle("family-pack"), "desc") },
      { src: "./assets/images/bundle-travel.svg", alt: pick(findBundle("travel-set"), "name") + " — " + pick(findBundle("travel-set"), "desc") }
    ];
    main.src = slides[0].src; main.alt = slides[0].alt;
    thumbs.innerHTML = slides.map((s, i) =>
      '<button type="button" class="gallery-thumb" data-gallery-thumb="' + i + '" aria-selected="' + (i === 0) + '" aria-label="' + t("thumbAria", { n: i + 1 }) + '"><img src="' + s.src + '" alt=""></button>'
    ).join("");
    thumbs._slides = slides;
  }
  function renderReviews(p) {
    const summary = $("#reviewSummary");
    const list = $("#reviewList");
    if (!list) return;
    if (summary) summary.innerHTML = '<span class="big">' + p.rating.toFixed(1) + '</span>' + starsHtml(p.rating) +
      '<span class="muted">' + t("reviewSummary", { n: p.reviewCount }) + "</span>";
    list.innerHTML = p.reviews.map((r) =>
      '<li class="review-item"><div class="review-head"><strong>' + r.name +
      (r.verified ? '<span class="verified"><img src="./assets/icons/check.svg" alt="">' + t("verified") + "</span>" : "") +
      '</strong><span class="stars">' + starsHtml(r.rating) + '</span></div>' +
      '<div class="review-date">' + r.date + "</div><p>" + (lang === "zh" ? r.textZh : r.textEn) + "</p></li>"
    ).join("");
  }
  function renderFaqs(p) {
    const faq = $("#faqAccordion");
    if (faq) faq.innerHTML = p.faqs.map((f) =>
      '<div class="acc-item"><button type="button" class="acc-btn" data-acc-btn aria-expanded="false">' + pick(f, "q") +
      '<img src="./assets/icons/chevron-down.svg" alt=""></button><div class="acc-panel"><div class="acc-panel-inner"><p>' + pick(f, "a") + "</p></div></div></div>"
    ).join("");
    const delivery = $("#deliveryAccordion");
    if (delivery) delivery.innerHTML = [
      ["deliveryFaq1Q", "deliveryFaq1A"], ["deliveryFaq2Q", "deliveryFaq2A"], ["deliveryFaq3Q", "deliveryFaq3A"]
    ].map(([qk, ak]) =>
      '<div class="acc-item"><button type="button" class="acc-btn" data-acc-btn aria-expanded="false">' + t(qk) +
      '<img src="./assets/icons/chevron-down.svg" alt=""></button><div class="acc-panel"><div class="acc-panel-inner"><p>' + t(ak) + "</p></div></div></div>"
    ).join("");
  }
  function renderRelated(p) {
    const wrap = $("#relatedGrid");
    if (!wrap) return;
    const others = PRODUCTS.filter((x) => x.id !== p.id);
    others.sort((a, b) => {
      const sa = a.needs.filter((n) => p.needs.includes(n)).length;
      const sb = b.needs.filter((n) => p.needs.includes(n)).length;
      return sb - sa;
    });
    wrap.innerHTML = others.slice(0, 3).map((x) => productCard(x)).join("");
    observeReveals(wrap);
  }
  function updateStickyPrice() {
    const p = productState.p; if (!p) return;
    const size = currentSize();
    const psbPrice = $("#psbPrice"), psbName = $("#psbName");
    if (psbPrice) psbPrice.textContent = money(size.price);
    if (psbName) psbName.textContent = pick(p, "name") + " · " + size.label;
  }
  function addProductToBag(btn) {
    const p = productState.p;
    const size = currentSize();
    const entry = {
      key: p.id + "__" + size.id, id: p.id, sizeId: size.id,
      name: pick(p, "name"), sizeLabel: size.label, image: p.image,
      price: size.price, qty: productState.qty
    };
    addToCart(entry);
    if (btn) {
      const label = btn.querySelector("[data-add-label]") || btn;
      const original = label.textContent;
      btn.classList.add("is-loading");
      label.textContent = t("adding");
      setTimeout(() => { btn.classList.remove("is-loading"); label.textContent = original; }, 750);
    }
  }

  /* ---------------- Header / menu / carousel / reveal ---------------- */
  function initHeader() {
    const header = $("#siteHeader");
    const onScroll = () => header.classList.toggle("scrolled", window.scrollY > 80);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    const menuBtn = $("#menuToggle"), menu = $("#mobileMenu");
    if (menuBtn && menu) {
      menuBtn.addEventListener("click", () => {
        const open = menu.classList.toggle("open");
        menu.hidden = !open;
        menuBtn.setAttribute("aria-expanded", String(open));
        menuBtn.setAttribute("aria-label", open ? t("closeMenu") : t("openMenu"));
        const img = menuBtn.querySelector("img");
        if (img) img.src = open ? "./assets/icons/close.svg" : "./assets/icons/menu.svg";
      });
      menu.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => {
        menu.classList.remove("open"); menu.hidden = true; menuBtn.setAttribute("aria-expanded", "false");
        const img = menuBtn.querySelector("img"); if (img) img.src = "./assets/icons/menu.svg";
      }));
    }

    $$("#langToggle, #langToggleMobile").forEach((langBtn) => {
      langBtn.addEventListener("click", () => {
        lang = lang === "en" ? "zh" : "en";
        LS.set("dbf_lang_v1", lang);
        applyI18n();
        rerenderPage();
        $$("#langLabel, #langLabelMobile").forEach((l) => { l.textContent = t("langLabel"); });
        langBtn.setAttribute("aria-label", t("langAria"));
      });
    });

    const bagOpen = $("#bagOpen");
    if (bagOpen) bagOpen.addEventListener("click", openBag);
    const bagClose = $("#bagClose");
    if (bagClose) bagClose.addEventListener("click", closeBag);
    const overlay = $("#bagOverlay");
    if (overlay) overlay.addEventListener("click", closeBag);
    const userOpen = $("#userOpen"); if (userOpen) userOpen.addEventListener("click", openUser);
    const userClose = $("#userClose"); if (userClose) userClose.addEventListener("click", closeUser);
    const userOverlay = $("#userOverlay"); if (userOverlay) userOverlay.addEventListener("click", closeUser);
    initUserPanel();
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") { closeBag(); closeCompareModal(); closeUser(); }
    });
    const mbbOpen = $("#mbbOpen"); if (mbbOpen) mbbOpen.addEventListener("click", openBag);
    const mbbCheckout = $("#mbbCheckout"); if (mbbCheckout) mbbCheckout.addEventListener("click", () => toast(t("checkoutDemo")));
    const checkoutBtn = $("#checkoutBtn"); if (checkoutBtn) checkoutBtn.addEventListener("click", () => toast(t("checkoutDemo")));

    ["searchForm", "searchFormMobile"].forEach((id) => {
      const form = $("#" + id);
      if (!form) return;
      form.addEventListener("submit", (e) => {
        e.preventDefault();
        const input = form.querySelector("input[type=search]");
        const q = (input.value || "").trim();
        location.href = "shop.html" + (q ? "?q=" + encodeURIComponent(q) : "");
      });
    });

    const newsletter = $("#newsletterForm");
    if (newsletter) newsletter.addEventListener("submit", (e) => {
      e.preventDefault();
      newsletter.reset();
      toast(t("newsletterOk"));
    });
    const videoPlay = $("#videoPlay");
    if (videoPlay) videoPlay.addEventListener("click", () => toast(t("videoDemo")));
  }

  function initCarousel() {
    const track = $("#carouselTrack");
    if (!track) return;
    const slides = track.children.length;
    let idx = 0;
    const dotsWrap = $("#carDots");
    if (dotsWrap) {
      dotsWrap.innerHTML = Array.from({ length: slides }).map((_, i) =>
        '<button type="button" class="carousel-dot" data-car-dot="' + i + '" aria-selected="' + (i === 0) + '" aria-label="Slide ' + (i + 1) + '"></button>'
      ).join("");
    }
    function go(i) {
      idx = (i + slides) % slides;
      track.style.transform = "translateX(-" + idx * 100 + "%)";
      $$(".carousel-dot", dotsWrap).forEach((d, di) => d.setAttribute("aria-selected", String(di === idx)));
    }
    const prev = $("#carPrev"), next = $("#carNext");
    if (prev) prev.addEventListener("click", () => go(idx - 1));
    if (next) next.addEventListener("click", () => go(idx + 1));
    if (dotsWrap) dotsWrap.addEventListener("click", (e) => {
      const b = e.target.closest("[data-car-dot]"); if (b) go(parseInt(b.dataset.carDot, 10));
    });
  }

  function initReveal() {
    if (!("IntersectionObserver" in window)) {
      $$(".reveal").forEach((el) => el.classList.add("in-view"));
      return;
    }
    const io = new IntersectionObserver((entries) => {
      entries.forEach((en) => { if (en.isIntersecting) { en.target.classList.add("in-view"); io.unobserve(en.target); } });
    }, { threshold: 0.12 });
    $$(".reveal").forEach((el) => io.observe(el));
    window._revealIO = io;
    // Safety net: never leave above-the-fold content hidden if an observer callback is delayed
    setTimeout(() => {
      $$(".reveal:not(.in-view)").forEach((el) => {
        const r = el.getBoundingClientRect();
        if (r.top < window.innerHeight && r.bottom > 0) el.classList.add("in-view");
      });
    }, 1200);
  }
  function observeReveals(scope) {
    if (!window._revealIO) {
      $$(".reveal:not(.in-view)", scope).forEach((el) => el.classList.add("in-view"));
      return;
    }
    $$(".reveal:not(.in-view)", scope).forEach((el) => {
      const r = el.getBoundingClientRect();
      // Dynamic content rendered after boot: reveal immediately when already on screen
      if (r.top < window.innerHeight && r.bottom > 0) el.classList.add("in-view");
      else window._revealIO.observe(el);
    });
  }

  /* ---------------- Global delegated events ---------------- */
  document.addEventListener("click", (e) => {
    const addBtn = e.target.closest("[data-add]");
    if (addBtn) {
      const id = addBtn.dataset.add;
      if (document.body.classList.contains("page-product") && productState.p && (productState.p.id === id || addBtn.id === "pAdd")) {
        addProductToBag(addBtn);
      } else {
        const p = findProduct(id);
        const size = p.sizes[0];
        addToCart({ key: p.id + "__" + size.id, id: p.id, sizeId: size.id, name: pick(p, "name"), sizeLabel: size.label, image: p.image, price: size.price, qty: 1 });
        const label = addBtn.querySelector("[data-add-label]");
        if (label) { const orig = label.textContent; addBtn.classList.add("is-loading"); label.textContent = t("adding"); setTimeout(() => { addBtn.classList.remove("is-loading"); label.textContent = orig; }, 750); }
        toast(t("added"));
      }
      return;
    }
    const bundleBtn = e.target.closest("[data-bundle-add]");
    if (bundleBtn) {
      const id = bundleBtn.dataset.bundleAdd;
      // Product-detail bundle row: add the product's 2-pack size at bundle price
      if (document.body.classList.contains("page-product") && productState.p && id === productState.p.id) {
        productState.sizeId = "2pack";
        const radio = document.querySelector('input[name="size"][value="2pack"]');
        if (radio) radio.checked = true;
        const p = productState.p;
        const size = currentSize();
        const price = $("#pPrice"); if (price) price.textContent = money(size.price);
        const compare = $("#pCompare"); if (compare) compare.textContent = p.compareAt ? money(p.compareAt) : "";
        const save = $("#pSave");
        if (save) { const pct = Math.round((1 - size.price / p.compareAt) * 100); save.textContent = "-" + pct + "%"; save.hidden = !p.compareAt; }
        updateStickyPrice();
        addProductToBag(bundleBtn);
        return;
      }
      const b = findBundle(id);
      if (b) {
        addToCart({ key: "bundle__" + b.id, id: b.id, sizeId: "bundle", name: pick(b, "name"), sizeLabel: t("bundleAdd"), image: b.image, price: b.price, qty: 1 });
        toast(t("bundleSaved"));
      }
      return;
    }
    const favBtn = e.target.closest("[data-fav]");
    if (favBtn) { toggleFav(favBtn.dataset.fav); return; }
    const cmpCb = e.target.closest("[data-compare]");
    if (cmpCb) { toggleCompare(cmpCb.dataset.compare, cmpCb.checked); return; }
    const cmpRemove = e.target.closest("[data-compare-remove]");
    if (cmpRemove) { compareIds = compareIds.filter((x) => x !== cmpRemove.dataset.compareRemove); syncCompareCheckboxes(); renderCompareBar(); return; }
    const cmpAdd = e.target.closest("[data-compare-add]");
    if (cmpAdd) {
      const p = findProduct(cmpAdd.dataset.compareAdd);
      const size = p.sizes[0];
      addToCart({ key: p.id + "__" + size.id, id: p.id, sizeId: size.id, name: pick(p, "name"), sizeLabel: size.label, image: p.image, price: size.price, qty: 1 });
      toast(t("added"));
      return;
    }
    const bagQty = e.target.closest("[data-bag-qty]");
    if (bagQty) { changeCartQty(decodeURIComponent(bagQty.dataset.bagQty), parseInt(bagQty.dataset.delta, 10)); return; }
    const bagRemove = e.target.closest("[data-bag-remove]");
    if (bagRemove) { removeCartEntry(decodeURIComponent(bagRemove.dataset.bagRemove)); return; }
    const remFilter = e.target.closest("[data-remove-filter]");
    if (remFilter) { shop.needs.delete(remFilter.dataset.removeFilter); renderShopChips(); renderActiveFilters(); renderShopGrid(); return; }
    const remQ = e.target.closest("[data-remove-q]");
    if (remQ) { shop.q = ""; renderActiveFilters(); renderShopGrid(); return; }
    const needChip = e.target.closest("[data-need]");
    if (needChip) {
      const id = needChip.dataset.need;
      if (shop.needs.has(id)) shop.needs.delete(id); else shop.needs.add(id);
      shop.visible = 3;
      renderShopChips(); renderActiveFilters(); renderShopGrid();
      return;
    }
    const accBtn = e.target.closest("[data-acc-btn]");
    if (accBtn) {
      const item = accBtn.closest(".acc-item");
      const panel = item.querySelector(".acc-panel");
      const open = item.classList.toggle("open");
      accBtn.setAttribute("aria-expanded", String(open));
      panel.style.maxHeight = open ? panel.scrollHeight + "px" : "0px";
      return;
    }
    const thumb = e.target.closest("[data-gallery-thumb]");
    if (thumb) {
      const slides = $("#galleryThumbs")._slides || [];
      const i = parseInt(thumb.dataset.galleryThumb, 10);
      const main = $("#galleryMain");
      if (main && slides[i]) { main.src = slides[i].src; main.alt = slides[i].alt; }
      $$(".gallery-thumb").forEach((tb, ti) => tb.setAttribute("aria-selected", String(ti === i)));
      return;
    }
    const sizeRadio = e.target.closest('input[name="size"]');
    if (sizeRadio) {
      productState.sizeId = sizeRadio.value;
      const p = productState.p;
      const size = currentSize();
      const price = $("#pPrice"); if (price) price.textContent = money(size.price);
      const compare = $("#pCompare"); if (compare) compare.textContent = p.compareAt ? money(p.compareAt) : "";
      const save = $("#pSave");
      if (save) { const pct = Math.round((1 - size.price / p.compareAt) * 100); save.textContent = "-" + pct + "%"; save.hidden = !p.compareAt; }
      updateStickyPrice();
      return;
    }
    const qtyBtn = e.target.closest("[data-qty-btn]");
    if (qtyBtn) {
      const delta = parseInt(qtyBtn.dataset.qtyBtn, 10);
      productState.qty = Math.min(99, Math.max(1, productState.qty + delta));
      const input = $("#qtyInput"); if (input) input.value = productState.qty;
      updateStickyPrice();
      return;
    }
  });

  /* ---------------- i18n apply & page rerender ---------------- */
  function applyI18n() {
    document.documentElement.lang = lang;
    $$("[data-i18n]").forEach((el) => { el.textContent = t(el.dataset.i18n); });
    $$("[data-i18n-placeholder]").forEach((el) => { el.placeholder = t(el.dataset.i18nPlaceholder); });
    $$("[data-i18n-aria]").forEach((el) => { el.setAttribute("aria-label", t(el.dataset.i18nAria)); });
    const title = $("title[data-i18n-title]");
    if (title) document.title = t(title.dataset.i18nTitle);
    const langLabel = $("#langLabel"); if (langLabel) langLabel.textContent = t("langLabel");
  }
  function rerenderPage() {
    const page = document.body.dataset.page;
    if (page === "home") { renderHomeChips(); renderFeatured(); renderBundles("bundleGrid"); renderSuitability(); }
    if (page === "shop") { renderShopAll(); renderBundles("shopBundleGrid"); renderSuitability(); }
    if (page === "product") { renderProduct(); renderRelated(productState.p); }
    updateBagUI();
  }

  /* ---------------- Boot ---------------- */
  function boot() {
    applyI18n();
    initHeader();
    initCarousel();
    initReveal();
    updateBagUI();
    syncUserButton();
    $$("[data-fav]").forEach((b) => syncFavButtons(b.dataset.fav));

    const page = document.body.dataset.page;
    if (page === "home") {
      renderHomeChips();
      renderFeatured();
      renderBundles("bundleGrid");
      renderSuitability();
    } else if (page === "shop") {
      initShopState();
      renderShopAll();
      renderBundles("shopBundleGrid");
      renderSuitability();
    } else if (page === "product") {
      initProductPage();
      const psbAdd = $("#psbAdd");
      if (psbAdd) psbAdd.addEventListener("click", () => addProductToBag(psbAdd));
    }
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else boot();
})();
