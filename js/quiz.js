/* بصمة كود — محرك الاختبارات (اختياري، بتوقيت، وتصحيح تلقائي). */
(function () {
  if (!window.QUIZZES) return;
  var dlg = document.getElementById("quiz-modal");
  if (!dlg) return;

  var body = document.getElementById("qz-body");
  var foot = document.getElementById("qz-foot");
  var timerEl = document.getElementById("qz-timer");
  var titleEl = document.getElementById("qz-title");
  var subEl = document.getElementById("qz-sub");

  var state = null;   // {quiz, items, left, tick, done}

  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"]/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c];
    });
  }
  function norm(s) {
    return String(s || "").toLowerCase()
      .replace(/[\u064B-\u0652\u0670\u0640]/g, "")
      .replace(/[\u0623\u0625\u0622\u0671]/g, "\u0627")
      .replace(/\u0649/g, "\u064A").replace(/\u0629/g, "\u0647")
      .replace(/\u0624/g, "\u0648").replace(/\u0626/g, "\u064A")
      .replace(/[^\p{L}\p{N}\s]/gu, " ").replace(/\s+/g, " ").trim();
  }
  function shuffle(a) {
    a = a.slice();
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var t = a[i]; a[i] = a[j]; a[j] = t;
    }
    return a;
  }

  function fmt(s) {
    var m = Math.floor(s / 60), r = s % 60;
    return (m < 10 ? "0" : "") + m + ":" + (r < 10 ? "0" : "") + r;
  }

  function start(quizId) {
    var q = window.QUIZZES[quizId];
    if (!q) return;
    var items = shuffle(q.questions).slice(0, Math.min(q.pick || 10, q.questions.length));
    state = { quiz: q, items: items, left: (q.minutes || 8) * 60, done: false };
    titleEl.textContent = q.title;
    subEl.textContent = q.sub || "";
    timerEl.textContent = fmt(state.left);
    timerEl.classList.remove("low");
    foot.innerHTML = "";
    var b = document.createElement("button");
    b.className = "btn btn-primary";
    b.type = "button";
    b.textContent = "صحّح إجابتي";
    b.addEventListener("click", submit);
    foot.appendChild(b);

    body.innerHTML = "";
    var intro = document.createElement("p");
    intro.className = "qz-intro";
    intro.textContent = items.length + " أسئلة · اختيار من متعدد وصح/غلط وأكمل الفراغ · الوقت " + (q.minutes || 8) + " دقائق";
    body.appendChild(intro);

    items.forEach(function (it, i) {
      var card = document.createElement("div");
      card.className = "qz-q";
      card.dataset.i = String(i);
      var h = document.createElement("div");
      h.className = "qz-qhead";
      h.innerHTML = '<span class="qz-n">' + (i + 1) + '</span><p>' + esc(it.q) + '</p>';
      card.appendChild(h);

      if (it.t === "mcq") {
        var wrap = document.createElement("div");
        wrap.className = "qz-opts";
        it.options.forEach(function (op, k) {
          var lab = document.createElement("label");
          lab.className = "qz-opt";
          lab.innerHTML = '<input type="radio" name="q' + i + '" value="' + k + '"><span>' + esc(op) + '</span>';
          wrap.appendChild(lab);
        });
        card.appendChild(wrap);
      } else if (it.t === "tf") {
        var w2 = document.createElement("div");
        w2.className = "qz-opts tf";
        ["صح", "غلط"].forEach(function (op, k) {
          var lab2 = document.createElement("label");
          lab2.className = "qz-opt";
          lab2.innerHTML = '<input type="radio" name="q' + i + '" value="' + (k === 0 ? "true" : "false") + '"><span>' + op + '</span>';
          w2.appendChild(lab2);
        });
        card.appendChild(w2);
      } else {
        var inp = document.createElement("input");
        inp.type = "text";
        inp.className = "qz-fill";
        inp.placeholder = "اكتب إجابتك…";
        inp.setAttribute("data-i", String(i));
        card.appendChild(inp);
      }
      body.appendChild(card);
    });

    body.scrollTop = 0;
    if (dlg.showModal) dlg.showModal(); else dlg.setAttribute("open", "");

    clearInterval(state.tick);
    state.tick = setInterval(function () {
      if (!state || state.done) return;
      state.left -= 1;
      timerEl.textContent = fmt(Math.max(0, state.left));
      if (state.left <= 60) timerEl.classList.add("low");
      if (state.left <= 0) submit();
    }, 1000);
  }

  function readAnswer(it, i) {
    if (it.t === "fill") {
      var f = body.querySelector('.qz-fill[data-i="' + i + '"]');
      return f ? f.value : "";
    }
    var r = body.querySelector('input[name="q' + i + '"]:checked');
    return r ? r.value : null;
  }

  function isRight(it, val) {
    if (it.t === "mcq") return val !== null && Number(val) === it.answer;
    if (it.t === "tf") return val !== null && (val === "true") === !!it.answer;
    var v = norm(val);
    if (!v) return false;
    return (it.accept || []).some(function (a) { return norm(a) === v; });
  }

  function correctText(it) {
    if (it.t === "mcq") return it.options[it.answer];
    if (it.t === "tf") return it.answer ? "صح" : "غلط";
    return (it.accept && it.accept[0]) || "";
  }

  function submit() {
    if (!state || state.done) return;
    state.done = true;
    clearInterval(state.tick);
    var score = 0;
    state.items.forEach(function (it, i) {
      var val = readAnswer(it, i);
      var ok = isRight(it, val);
      if (ok) score++;
      var card = body.querySelector('.qz-q[data-i="' + i + '"]');
      if (!card) return;
      card.classList.add(ok ? "ok" : "bad");
      card.querySelectorAll(".qz-opt").forEach(function (lab) {
        var inp = lab.querySelector("input");
        if (!inp) return;
        inp.disabled = true;
        if (it.t === "mcq" && Number(inp.value) === it.answer) lab.classList.add("right");
        if (it.t === "tf" && (inp.value === "true") === !!it.answer) lab.classList.add("right");
        if (inp.checked && !ok) lab.classList.add("wrong");
      });
      var fill = card.querySelector(".qz-fill");
      if (fill) fill.disabled = true;
      var note = document.createElement("div");
      note.className = "qz-note";
      note.innerHTML = (ok ? "إجابة صح" : "الصح: " + esc(correctText(it))) + (it.why ? ' · <span>' + esc(it.why) + "</span>" : "");
      card.appendChild(note);
    });

    var total = state.items.length;
    var pct = Math.round((score / total) * 100);
    var res = document.createElement("div");
    res.className = "qz-result";
    res.innerHTML =
      '<div class="qz-score"><b>' + score + "/" + total + '</b><span>' + pct + '%</span></div>' +
      '<p>' + (pct >= 80 ? "ممتاز! إنت فاهم الوحدة كويس." : pct >= 50 ? "كويس، راجع الأسئلة اللي غلطت فيها وشوف الشرح." : "محتاج ترجع للحلقة تاني، وخصوصًا الأجزاء اللي غلطت فيها.") + '</p>';
    body.insertBefore(res, body.firstChild);
    body.scrollTop = 0;

    foot.innerHTML = "";
    var again = document.createElement("button");
    again.className = "btn btn-ghost";
    again.type = "button";
    again.textContent = "أعد المحاولة";
    again.addEventListener("click", function () { start(currentId); });
    var close = document.createElement("button");
    close.className = "btn btn-primary";
    close.type = "button";
    close.textContent = "خلصت";
    close.addEventListener("click", function () { dlg.close(); });
    foot.appendChild(again);
    foot.appendChild(close);
    timerEl.textContent = fmt(Math.max(0, state.left));
  }

  var currentId = null;
  window.startQuiz = function (id) { currentId = id; start(id); };

  document.getElementById("qz-close").addEventListener("click", function () { clearInterval(state && state.tick); dlg.close(); });
  dlg.addEventListener("close", function () { clearInterval(state && state.tick); });
  dlg.addEventListener("click", function (e) { if (e.target === dlg) { clearInterval(state && state.tick); dlg.close(); } });
})();
