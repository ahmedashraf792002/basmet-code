(function () {
  const $ = (s, r = document) => r.querySelector(s);
  const el = (tag, cls, html) => {
    const n = document.createElement(tag);
    if (cls) n.className = cls;
    if (html != null) n.innerHTML = html;
    return n;
  };
  const ytUrl = (id) => `https://www.youtube.com/watch?v=${id}`;
  const esc = (s) => String(s == null ? "" : s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

  const ICON_PLAY = '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M8 5.5v13l11-6.5-11-6.5Z"/></svg>';
  const ICON_DL = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 4v11M7.5 11.5 12 16l4.5-4.5M5 19h14"/></svg>';
  const ICON_DOC = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8l-5-5Z"/><path d="M14 3v5h5M9 13h6M9 17h4"/></svg>';
  const ICON_CLOCK = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>';

  // channel links
  ["yt-top", "yt-hero", "yt-foot", "yt-cta"].forEach((id) => {
    const a = document.getElementById(id);
    if (a && SITE.channelUrl) a.href = SITE.channelUrl;
  });

  const fb = document.getElementById("fb-foot");
  if (fb && SITE.facebookUrl) fb.href = SITE.facebookUrl;

  // intro video (self-hosted) replaces the code card when present
  if (SITE.introVideo) {
    const card = document.getElementById("intro-card");
    const code = document.getElementById("hero-code");
    if (card) card.hidden = false;
    if (code) code.style.display = "none";
    const v = document.getElementById("intro-video");
    if (v) v.poster = SITE.introPoster || "";
    const pb = document.getElementById("intro-play");
    if (v && pb) {
      pb.addEventListener("click", () => { v.play(); pb.classList.add("hidden"); });
      v.addEventListener("play", () => pb.classList.add("hidden"));
      v.addEventListener("ended", () => pb.classList.remove("hidden"));
    }
  }


  const ICON_EYE = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12Z"/><circle cx="12" cy="12" r="3"/></svg>';
  function deckButtons(item, wrap, short) {
    if (!item.deck) return;
    if (item.slides) {
      const v = el("button", "pill", ICON_EYE + "<span>عرض</span>");
      v.type = "button";
      v.addEventListener("click", () => openDeck(item));
      wrap.appendChild(v);
    }
    const d = el("a", "pill", ICON_DL + "<span>تنزيل</span>");
    d.href = item.deck;
    d.setAttribute("download", item.title + " - بصمة كود.pptx");
    wrap.appendChild(d);
  }

  // ---- in-page presentation viewer ----
  const deckDlg = document.getElementById("deck-modal");
  let deckState = { item: null, i: 1 };
  const pad = (n) => String(n).padStart(2, "0");
  function showSlide() {
    const it = deckState.item, n = it.slideCount;
    deckState.i = Math.max(1, Math.min(n, deckState.i));
    document.getElementById("dk-img").src = it.slides + "/s-" + pad(deckState.i) + ".jpg";
    document.getElementById("dk-count").textContent = deckState.i + " / " + n;
    const nx = deckState.i < n ? it.slides + "/s-" + pad(deckState.i + 1) + ".jpg" : null;
    if (nx) { const pre = new Image(); pre.src = nx; }
  }
  function openDeck(item) {
    deckState = { item: item, i: 1 };
    document.getElementById("dk-title").textContent = item.title;
    const dl = document.getElementById("dk-dl");
    dl.href = item.deck;
    dl.setAttribute("download", item.title + " - بصمة كود.pptx");
    showSlide();
    if (!deckDlg.open) deckDlg.showModal();
  }
  if (deckDlg) {
    document.getElementById("dk-prev").addEventListener("click", () => { deckState.i += 1; showSlide(); });
    document.getElementById("dk-next").addEventListener("click", () => { deckState.i -= 1; showSlide(); });
    document.getElementById("dk-close").addEventListener("click", () => deckDlg.close());
    deckDlg.addEventListener("click", (e) => { if (e.target === deckDlg) deckDlg.close(); });
    deckDlg.addEventListener("keydown", (e) => {
      if (e.key === "ArrowLeft") { deckState.i += 1; showSlide(); }
      if (e.key === "ArrowRight") { deckState.i -= 1; showSlide(); }
    });
    let tx = null;
    const img = document.getElementById("dk-img");
    img.addEventListener("touchstart", (e) => { tx = e.touches[0].clientX; }, { passive: true });
    img.addEventListener("touchend", (e) => {
      if (tx == null) return;
      const dx = e.changedTouches[0].clientX - tx; tx = null;
      if (Math.abs(dx) > 40) { deckState.i += dx < 0 ? 1 : -1; showSlide(); }
    });
  }

  // ---- folders ----
  function makeFolder(o) {
    const f = el("section", "folder reveal " + (o.accent || "acc-teal"));
    if (o.id) f.id = o.id;
    const head = el("button", "folder-head");
    head.type = "button";
    head.setAttribute("aria-expanded", "false");
    head.innerHTML = `<span class="folder-ico">${o.icon || ""}</span>
      <span class="folder-txt"><span class="folder-kicker">${esc(o.kicker || "")}</span>
      <span class="folder-title">${esc(o.title)}</span>
      <span class="folder-lede">${esc(o.lede || "")}</span></span>
      <span class="folder-meta">${esc(o.meta || "")}</span>
      <span class="folder-chev" aria-hidden="true"></span>`;
    const body = el("div", "folder-body");
    body.hidden = true;
    const toggle = (open) => {
      const want = open == null ? body.hidden : open;
      body.hidden = !want;
      f.classList.toggle("open", want);
      head.setAttribute("aria-expanded", String(want));
    };
    head.addEventListener("click", () => toggle());
    f.appendChild(head);
    f.appendChild(body);
    f.open = () => toggle(true);
    return { root: f, body: body, open: () => toggle(true), toggle: toggle };
  }
  const FOLDER_ICON = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 7a2 2 0 0 1 2-2h4l2 2.5h8a2 2 0 0 1 2 2V17a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7Z"/></svg>';
  const AI_ICON = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="5" y="7" width="14" height="11" rx="3"/><path d="M12 7V4M9 12h.01M15 12h.01M9.5 15.5h5"/></svg>';
  const folders = {};

  window.LESSONS = window.LESSONS || [];
  const main = $("#main");
  let lessonCount = 0;
  let unitCount = 0;

  function cardActions(item) {
    const wrap = el("div", "card-actions");
    if (item.status === "live" && item.videoId) {
      const a = el("a", "pill solid" + (item.kind === "exam" ? " solid" : ""), ICON_PLAY + "<span>اتفرج على يوتيوب</span>");
      a.href = ytUrl(item.videoId);
      a.target = "_blank";
      a.rel = "noopener";
      wrap.appendChild(a);
    } else {
      wrap.appendChild(el("span", "pill soon", item.videoId ? "قريبًا على القناة" : "قريبًا"));
    }
    deckButtons(item, wrap, true);
    const more = el("button", "pill", ICON_DOC + "<span>الشرح والترانسكريبت</span>");
    more.type = "button";
    more.addEventListener("click", () => openModal(item));
    wrap.appendChild(more);
    return wrap;
  }

  function makeCard(item, ctxLabel) {
    const card = el("article", "card reveal" + (item.kind === "exam" ? " exam" : ""));
    const art = el("div", "card-art");
    art.innerHTML = `<span class="tag">${esc(item.tag || ctxLabel)}</span><span class="num">${esc(item.n)}</span>`;
    card.appendChild(art);

    const body = el("div", "card-body");
    body.appendChild(el("h3", "card-title", esc(item.title)));
    const desc = (item.summary || "").length > 150 ? item.summary.slice(0, 148).replace(/\s+\S*$/, "") + "…" : item.summary || "";
    body.appendChild(el("p", "card-desc", esc(desc)));

    const meta = el("div", "card-meta");
    if (item.duration) meta.innerHTML += `<span>${ICON_CLOCK} ${esc(item.duration)}</span>`;
    if (item.count) meta.innerHTML += `<span class="dot-sep"></span><span>${esc(item.count)}</span>`;
    if (item.status === "live") meta.innerHTML += `<span class="dot-sep"></span><span style="color:var(--teal)">متاح الآن</span>`;
    body.appendChild(meta);
    body.appendChild(cardActions(item));
    card.appendChild(body);
    return card;
  }

  const ACCENTS = ["acc-teal", "acc-violet", "acc-rose", "acc-amber"];
  let sectionNo = 0;
  let unitNo = 0;

  SITE.grades.forEach((grade) => {
    sectionNo += 1;
    const nLessons = grade.units.reduce((t, u) => t + u.lessons.length + (u.exam ? 1 : 0), 0);
    const F = makeFolder({ id: grade.id, icon: FOLDER_ICON, kicker: grade.kicker, title: grade.title, lede: grade.lede,
      meta: grade.units.length + " وحدات · " + nLessons + " حلقات", accent: ACCENTS[(sectionNo - 1) % 3] });
    folders[grade.id] = F;
    const sec = F.body;
    if (grade.playlistUrl) {
      const pl = el("div", "card-actions");
      pl.style.margin = "0 0 14px";
      const pa = el("a", "pill solid", ICON_PLAY + "<span>قائمة التشغيل كاملة على يوتيوب</span>");
      pa.href = grade.playlistUrl; pa.target = "_blank"; pa.rel = "noopener";
      pl.appendChild(pa);
      sec.appendChild(pl);
    }

    grade.units.forEach((unit, ui) => {
      unitCount++;
      unitNo += 1;
      const u = el("div", "unit reveal " + ACCENTS[(unitNo - 1) % 3]);
      const uh = el("div", "unit-head");
      const total = unit.lessons.length + (unit.exam ? 1 : 0);
      uh.innerHTML = `<div class="unit-badge">${esc(unit.n)}</div>
        <div><div class="unit-title">${esc(unit.title)}</div><div class="unit-sub">${esc(unit.sub || "")}</div></div>
        <div class="unit-meta">${total} ${total > 2 ? "حلقات" : "حلقات"}</div>`;
      u.appendChild(uh);
      uh.classList.add("unit-toggle");
      uh.setAttribute("role", "button"); uh.tabIndex = 0;
      if (unit.quiz && window.startQuiz) {
        const qb = el("button", "quiz-cta", "★<span>اختبر نفسك</span>");
        qb.type = "button";
        qb.addEventListener("click", () => window.startQuiz(unit.quiz));
        uh.appendChild(qb);
      }

      const grid = el("div", "grid");
      const reg = (item) => {
        window.__lessonItems = window.__lessonItems || {};
        window.__lessonItems[grade.id + "-" + item.n] = item;
        item._key = grade.id + "-" + item.n;
        item._grade = grade.kicker;
        item._unit = unit.title;
        item.transcript = item.transcript || (window.TRANSCRIPTS || {})[item.title] || "";
        window.LESSONS.push({
          key: item._key, title: item.title, grade: grade.kicker, unit: unit.title,
          kind: item.kind, n: item.n, summary: item.summary, topics: item.topics,
          transcript: item.transcript, video: item.video || null, status: item.status
        });
        grid.appendChild(makeCard(item, grade.kicker));
      };
      unit.lessons.forEach((l) => {
        lessonCount++;
        reg(l);
      });
      if (unit.exam) {
        lessonCount++;
        reg(unit.exam);
      }
      grid.hidden = true;
      u.appendChild(grid);
      const tgl = () => { grid.hidden = !grid.hidden; u.classList.toggle("open", !grid.hidden); };
      uh.addEventListener("click", (e) => { if (e.target.closest(".quiz-cta")) return; tgl(); });
      uh.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); tgl(); } });
      u.openUnit = () => { grid.hidden = false; u.classList.add("open"); };
      (F.units = F.units || []).push(u);
      sec.appendChild(u);
    });
    main.appendChild(F.root);
  });


  // offers
  const ART = {"lessons": "<svg viewBox=\"0 0 220 150\" class=\"art\"><rect x=\"30\" y=\"22\" width=\"160\" height=\"100\" rx=\"12\" class=\"a-fill\"/><rect x=\"42\" y=\"34\" width=\"136\" height=\"64\" rx=\"6\" class=\"a-line\"/><circle cx=\"110\" cy=\"66\" r=\"16\" class=\"a-pulse\"/><path d=\"M105 58v16l14-8z\" fill=\"#0b1220\"/><rect x=\"42\" y=\"106\" width=\"90\" height=\"6\" rx=\"3\" class=\"a-bar\"/></svg>", "ai": "<svg viewBox=\"0 0 220 150\" class=\"art\"><g class=\"a-line\"><path d=\"M40 110 90 50l40 40 50-60\" fill=\"none\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/></g><circle cx=\"40\" cy=\"110\" r=\"8\" class=\"a-pulse\"/><circle cx=\"90\" cy=\"50\" r=\"8\" class=\"a-pulse d1\"/><circle cx=\"130\" cy=\"90\" r=\"8\" class=\"a-pulse d2\"/><circle cx=\"180\" cy=\"30\" r=\"8\" class=\"a-pulse d3\"/></svg>", "freelance": "<svg viewBox=\"0 0 220 150\" class=\"art\"><rect x=\"38\" y=\"30\" width=\"144\" height=\"84\" rx=\"10\" class=\"a-fill\"/><path d=\"M80 62 60 72l20 10M140 62l20 10-20 10M118 56l-16 32\" class=\"a-line\" fill=\"none\" stroke-width=\"4\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><rect x=\"70\" y=\"118\" width=\"80\" height=\"8\" rx=\"4\" class=\"a-bar\"/></svg>", "chat": "<svg viewBox=\"0 0 220 150\" class=\"art\"><rect x=\"34\" y=\"26\" width=\"110\" height=\"52\" rx=\"14\" class=\"a-fill\"/><rect x=\"82\" y=\"64\" width=\"104\" height=\"52\" rx=\"14\" class=\"a-line2\"/><circle cx=\"64\" cy=\"52\" r=\"5\" class=\"a-dot\"/><circle cx=\"84\" cy=\"52\" r=\"5\" class=\"a-dot d1\"/><circle cx=\"104\" cy=\"52\" r=\"5\" class=\"a-dot d2\"/><path d=\"M110 90h60M110 102h40\" class=\"a-line\" stroke-width=\"4\" stroke-linecap=\"round\"/></svg>"};
  const og = document.getElementById("offers-grid");
  if (og && SITE.offers) {
    SITE.offers.forEach((o, i) => {
      const c = el("article", "offer-card reveal acc-" + ["teal", "violet", "amber", "rose"][i % 4]);
      c.innerHTML = `<div class="offer-art">${ART[o.art] || ""}</div>
        <div class="offer-body"><h3>${esc(o.title)}</h3><p>${esc(o.desc)}</p>
        <a class="btn btn-primary offer-cta" href="${esc(o.link)}">${esc(o.cta)}</a></div>`;
      if (o.chat) c.querySelector(".offer-cta").addEventListener("click", (e) => { e.preventDefault(); const f = document.getElementById("chat-fab"); if (f) f.click(); });
      og.appendChild(c);
    });
  }

  // courses: one folder group, each course its own folder
  const cGroup = makeFolder({ id: "courses", icon: AI_ICON, kicker: "كورسات الذكاء الاصطناعي",
    title: "كورسات عملية بالعربي",
    lede: "كل كورس في مجلد لوحده: افتحه وشوف تفاصيله وفيديوهاته.",
    meta: SITE.courses.length + " كورسات", accent: "acc-amber" });
  folders.courses = cGroup;
  SITE.courses.forEach((c, ci) => {
    const cf = makeFolder({ id: "course-" + (ci + 1), icon: AI_ICON, kicker: c.tag || "كورس", title: c.title,
      lede: "", meta: c.status === "live" ? "متاح الآن" : "قريبًا", accent: ACCENTS[ci % 4] });
    cf.root.classList.add("sub");
    const card = el("div", "course-card");
    card.innerHTML = `
      <div><h3>${esc(c.title)}</h3><p>${esc(c.desc)}</p></div>
      <div class="course-side">
        <span class="count-chip">${esc(c.tag)}${c.duration ? " · " + esc(c.duration) : ""}</span>
        ${c.status === "live" && c.videoId
          ? `<a class="pill solid" href="${ytUrl(c.videoId)}" target="_blank" rel="noopener">${ICON_PLAY}<span>اتفرج على يوتيوب</span></a>`
          : `<span class="pill soon">قريبًا</span>`}
      </div>`;
    cf.body.appendChild(card);
    cGroup.body.appendChild(cf.root);
  });
  main.appendChild(cGroup.root);

  // open the right folder for #hash links
  function openHash() {
    const id = (location.hash || "").slice(1);
    const F = folders[id];
    if (!F) return;
    F.open();
    if (F.units && F.units[0]) F.units[0].openUnit();
    setTimeout(() => F.root.scrollIntoView({ behavior: "smooth", block: "start" }), 60);
  }
  window.addEventListener("hashchange", openHash);
  document.querySelectorAll('a[href^="#"]').forEach((a) => a.addEventListener("click", () => setTimeout(openHash, 0)));
  setTimeout(openHash, 0);

  // stats
  $("#stat-lessons").textContent = String(lessonCount);
  $("#stat-units").textContent = String(unitCount);
  $("#year").textContent = String(new Date().getFullYear());

  // modal
  const dlg = $("#lesson-modal");
  function openModal(item) {
    $("#m-badge").textContent = item.n;
    $("#m-title").textContent = item.title;
    $("#m-sub").textContent = [item.tag, item.duration].filter(Boolean).join(" · ");
    $("#m-summary").textContent = item.summary || "";
    const ul = $("#m-topics");
    ul.innerHTML = "";
    (item.topics || []).forEach((t) => ul.appendChild(el("li", null, esc(t))));
    $("#m-topics-block").hidden = !(item.topics && item.topics.length);
    const vBlock = $("#m-video-block");
    const vEl = $("#m-video");
    if (item.video) {
      vBlock.hidden = false;
      if (vEl.getAttribute("src") !== item.video) {
        vEl.setAttribute("src", item.video);
        vEl.setAttribute("poster", item.poster || "");
        vEl.load();
      }
    } else {
      vBlock.hidden = true;
      if (vEl.hasAttribute("src")) { vEl.pause(); vEl.removeAttribute("src"); vEl.load(); }
    }
    const tr = $("#m-transcript");
    const trText = item.transcript || (window.TRANSCRIPTS || {})[item.title] || "";
    $("#m-transcript-block").hidden = !trText.trim();
    tr.innerHTML = "";
    if (trText.trim()) {
      trText.split("\n").forEach((line) => {
        const m = line.match(/^\s*S\d+\s*\((T|S)\)\s*:?\s*(.+)$/);
        if (!m) {
          if (line.trim()) tr.appendChild(el("p", "tr-line", esc(line.trim())));
          return;
        }
        const row = el("div", "tr-line " + (m[1] === "T" ? "t" : "s"));
        row.innerHTML = `<span class="tr-who">${m[1] === "T" ? "المعلم" : "الطالب"}</span><p>${esc(m[2])}</p>`;
        tr.appendChild(row);
      });
      tr.scrollTop = 0;
    }
    const foot = $("#m-foot");
    foot.innerHTML = "";
    if (item.status === "live" && item.videoId) {
      const a = el("a", "pill solid", ICON_PLAY + "<span>اتفرج على يوتيوب</span>");
      a.href = ytUrl(item.videoId); a.target = "_blank"; a.rel = "noopener";
      foot.appendChild(a);
    }
    deckButtons(item, foot, false);
    dlg.showModal();
  }
  window.openLesson = (key) => {
    const it = document.querySelectorAll("#main .card");
    const found = window.__lessonItems && window.__lessonItems[key];
    if (found) openModal(found);
  };
  $("#m-close").addEventListener("click", () => dlg.close());
  dlg.addEventListener("click", (e) => { if (e.target === dlg) dlg.close(); });

  // reveal on scroll
  const io = new IntersectionObserver((entries) => {
    entries.forEach((en) => { if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); } });
  }, { rootMargin: "0px 0px -8% 0px", threshold: 0.05 });
  document.querySelectorAll(".reveal").forEach((n) => io.observe(n));
  // safety net: never leave content hidden
  setTimeout(() => document.querySelectorAll(".reveal:not(.in)").forEach((n) => n.classList.add("in")), 2500);

  // mobile nav
  const burger = $("#burger");
  const nav = $(".nav");
  burger.addEventListener("click", () => {
    const open = nav.classList.toggle("open");
    burger.setAttribute("aria-expanded", String(open));
  });
  nav.addEventListener("click", (e) => {
    if (e.target.tagName === "A") { nav.classList.remove("open"); burger.setAttribute("aria-expanded", "false"); }
  });
})();
