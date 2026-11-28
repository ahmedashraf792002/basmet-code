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
    if (item.deck) {
      const d = el("a", "pill", ICON_DL + "<span>تحميل العرض</span>");
      d.href = item.deck;
      d.setAttribute("download", item.title + " - بصمة كود.pptx");
      wrap.appendChild(d);
    }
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
    const sec = el("section", "section");
    sec.id = grade.id;
    sectionNo += 1;

    const head = el("div", "section-head reveal");
    head.dataset.ghost = "0" + sectionNo;
    head.innerHTML = `<div>
        <span class="kicker">${esc(grade.kicker)}</span>
        <h2>${esc(grade.title)}</h2>
        <p class="lede">${esc(grade.lede)}</p>
      </div>`;
    sec.appendChild(head);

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
      u.appendChild(grid);
      sec.appendChild(u);
    });
    main.appendChild(sec);
  });

  // courses
  const cSec = el("section", "section");
  cSec.id = "courses";
  const cHead = el("div", "section-head reveal");
  cHead.dataset.ghost = "0" + (sectionNo + 1);
  cHead.innerHTML = `<div>
      <span class="kicker">الكورسات</span>
      <h2>كورسات عملية بالعربي</h2>
      <p class="lede">كورسات الذكاء الاصطناعي والفريلانس: كل كورس بفصوله، والعملي جنب النظري.</p>
    </div><span class="count-chip">${SITE.courses.length} كورسات</span>`;
  cSec.appendChild(cHead);
  const cWrap = el("div", "grid");
  cWrap.style.gridTemplateColumns = "1fr";
  SITE.courses.forEach((c) => {
    const card = el("div", "course-card reveal");
    card.innerHTML = `
      <div class="course-ico"><svg viewBox="0 0 24 24" fill="none" stroke="#2DD4BF" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v15H6.5A2.5 2.5 0 0 0 4 20.5V5.5Z"/><path d="M4 20.5A2.5 2.5 0 0 1 6.5 18H20"/></svg></div>
      <div><h3>${esc(c.title)}</h3><p>${esc(c.desc)}</p></div>
      <div class="course-side">
        <span class="count-chip">${esc(c.tag)}${c.duration ? " · " + esc(c.duration) : ""}</span>
        ${c.status === "live" && c.videoId
          ? `<a class="pill solid" href="${ytUrl(c.videoId)}" target="_blank" rel="noopener">${ICON_PLAY}<span>اتفرج</span></a>`
          : `<span class="pill soon">قريبًا</span>`}
      </div>`;
    cWrap.appendChild(card);
  });
  cSec.appendChild(cWrap);
  main.appendChild(cSec);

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
    if (item.deck) {
      const d = el("a", "pill", ICON_DL + "<span>تحميل العرض التقديمي</span>");
      d.href = item.deck; d.setAttribute("download", item.title + " - بصمة كود.pptx");
      foot.appendChild(d);
    }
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
