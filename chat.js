/* بصمة كود — مساعد الموقع.
   بيشتغل كله جوه المتصفح: بيدوّر في ملخصات الدروس والترانسكريبت ويرجّع
   أقرب جزء من الشرح نفسه. مفيش سيرفر، مفيش مفتاح، ومفيش إجابات من بره المحتوى. */
(function () {
  if (!window.LESSONS || !window.LESSONS.length) return;

  var STOP = ("من في علي على عن الي إلى الى ايه إيه يعني هو هي هل ما ماذا ليه لماذا ازاي إزاي ازاى كيف امتى متى ده دي دا دة اللي التي الذي و او أو ثم كل بس مع عند بين ممكن قولي قول اشرح اشرحلي احكي حكيللي عايز عاوز اريد أريد ممكن شرح درس حلقات حلقه حلقة").split(" ");

  function norm(s) {
    return String(s == null ? "" : s).toLowerCase()
      .replace(/[\u064B-\u0652\u0670\u0640]/g, "")
      .replace(/[\u0623\u0625\u0622\u0671]/g, "\u0627")
      .replace(/\u0649/g, "\u064A")
      .replace(/\u0629/g, "\u0647")
      .replace(/\u0624/g, "\u0648")
      .replace(/\u0626/g, "\u064A")
      .replace(/[^\p{L}\p{N}\s]/gu, " ")
      .replace(/\s+/g, " ").trim();
  }
  var PRE = ["وال", "بال", "كال", "فال", "ال", "لل", "ب", "ي", "ت", "ن", "م", "و", "ف", "ك", "ل"];
  var SUF = ["يات", "ات", "ون", "ين", "ها", "هم", "ه", "ي"];
  function stem(t) {
    var changed = true, guard = 0;
    while (changed && guard++ < 4) {
      changed = false;
      for (var i = 0; i < PRE.length; i++) {
        if (t.indexOf(PRE[i]) === 0 && t.length - PRE[i].length >= 3) { t = t.slice(PRE[i].length); changed = true; break; }
      }
    }
    for (var j = 0; j < SUF.length; j++) {
      if (t.length - SUF[j].length >= 3 && t.slice(-SUF[j].length) === SUF[j]) { t = t.slice(0, -SUF[j].length); break; }
    }
    return t;
  }
  function tokens(s) {
    return norm(s).split(" ")
      .filter(function (t) { return t.length > 1 && STOP.indexOf(t) === -1; })
      .map(stem)
      .filter(function (t) { return t.length > 1; });
  }


  // ---------- معلومات عامة عن القناة والمنصات ----------
  var CH = (window.SITE && window.SITE.channelUrl) || "https://www.youtube.com/@ahmedashrafahmed4624";
  var FB = (window.SITE && window.SITE.facebookUrl) || "https://www.facebook.com/profile.php?id=61596985106686";
  var FACTS = [
    {
      keys: ["يوتيوب", "يوتيوب القناه", "قناه", "القناه", "اشترك", "subscribe", "channel"],
      a: "قناة بصمة كود على يوتيوب: " + CH + " — بنشرح منهج الثانوي (أولى وتانية) وكورسات الذكاء الاصطناعي بالعربي، وكل حلقة معاها العرض التقديمي والشرح المكتوب هنا على الموقع."
    },
    {
      keys: ["فيسبوك", "فيس", "facebook", "صفحه", "reels", "ريلز"],
      a: "صفحة بصمة كود على فيسبوك: " + FB + " — بننشر عليها الريلز والبوستات القصيرة جنب الحلقات."
    },
    {
      keys: ["مين", "احنا", "عن القناه", "مين انت", "من انتم", "about", "هدف", "هدفنا", "بصمه كود"],
      a: "بصمة كود منصة تعليمية مستقلة: بنشرح البرمجة وتكنولوجيا المعلومات والذكاء الاصطناعي بالعربي — منهج أولى وتانية ثانوي بالكامل، وكورسات AI عملية من الفكرة للتطبيق. الهدف إن كل حاجة تتعلمها تسيب بصمة، وكل المحتوى مجاني."
    },
    {
      keys: ["كورس", "كورسات", "llm", "langchain", "agents", "rag", "fine", "فاين", "دورات"],
      a: "الكورسات على الموقع: كورس LLM بالعربي (الجزء الأول متاح)، وكورسات LangChain وAI Agents وRAG وFine-tuning (قريبًا). كل كورس بفصوله، والعملي جنب النظري."
    },
    {
      keys: ["مجاني", "بفلوس", "سعر", "اشتراك مدفوع", "price", "free"],
      a: "كل المحتوى على الموقع مجاني: الحلقات، العروض التقديمية، الترانسكريبت، والاختبارات. مفيش أي اشتراك مدفوع."
    },
    {
      keys: ["ابدا", "ابدأ", "ازاي اذاكر", "منين ابدا", "start", "خطه", "خطة"],
      a: "أحسن بداية: ادخل على قسم «أولى ثانوي»، خد الحلقة الأولى المعلومات والوسائط، حمّل العرض، وبعدها اختبر نفسك في الوحدة. لو إنت تانية ثانوي ابدأ من «تطور تكنولوجيا المعلومات»."
    },
    {
      keys: ["امتحان", "اختبار", "كويز", "quiz", "اسئله", "أسئلة"],
      a: "في اختبار اختياري لكل وحدة: اضغط «اختبر نفسك» جنب عنوان الوحدة. الاختبار بيتوقّت (8 دقايق)، فيه اختيار من متعدد وصح/غلط وأكمل الفراغ، وبيتصحح لوحده ويوريك النتيجة زي 8/10 مع سبب كل إجابة."
    },
    {
      keys: ["تواصل", "كلمني", "ايميل", "contact", "شكوى", "اقتراح"],
      a: "تقدر تتواصل معانا من كومنتات القناة على يوتيوب أو رسايل صفحة الفيسبوك — بنرد على الأسئلة اللي بتتكرر ونضيفها للشرح."
    }
  ];

  function factMatch(q) {
    var nq = " " + norm(q) + " ";
    var best = null, bestScore = 0;
    FACTS.forEach(function (f) {
      var score = 0;
      f.keys.forEach(function (k) { if (nq.indexOf(" " + norm(k) + " ") !== -1) score += 1; });
      if (score > bestScore) { bestScore = score; best = f; }
    });
    return bestScore >= 1 ? best : null;
  }

  // ---------- index ----------
  var chunks = [];   // {lessonKey, kind, text, toks}
  var byKey = {};

  window.LESSONS.forEach(function (L) {
    byKey[L.key] = L;
    if (L.summary) chunks.push({ k: L.key, kind: "summary", text: L.summary });
    if (L.transcript) {
      L.lines = L.transcript.split("\n").filter(function (x) { return x.trim(); }).map(function (line) {
        var m = line.match(/^\s*S\d+\s*\((T|S)\)\s*:?\s*(.+)$/);
        return { who: m ? m[1] : "", text: m ? m[2].trim() : line.trim() };
      });
      L.lines.forEach(function (ln, i) { chunks.push({ k: L.key, kind: "line", i: i, text: ln.text }); });
    }
  });

  var df = {};
  chunks.forEach(function (c) {
    c.toks = tokens(c.text);
    var seen = {};
    c.toks.forEach(function (t) { if (!seen[t]) { seen[t] = 1; df[t] = (df[t] || 0) + 1; } });
  });
  var N = chunks.length || 1;
  function idf(t) { return Math.log(1 + N / (1 + (df[t] || 0))); }

  function search(q) {
    var qs = tokens(q);
    if (!qs.length) return [];
    var phrase = qs.join(" ");
    var scored = chunks.map(function (c) {
      var tf = {};
      c.toks.forEach(function (t) { tf[t] = (tf[t] || 0) + 1; });
      var s = 0, hit = 0;
      qs.forEach(function (t) {
        if (tf[t]) { s += idf(t) * (1 + Math.log(tf[t])); hit++; }
      });
      if (!hit) return null;
      s *= Math.pow(hit / qs.length, 1.6);                  // cover more of the query
      if (c.kind === "line") s *= 1.06;
      if (c.toks.length < 5) s *= 0.72;
      if (phrase.length > 4 && norm(c.text).indexOf(phrase) !== -1) s += 4;   // exact phrase
      s /= Math.sqrt(1 + c.toks.length / 40);                // long chunks don't win by length
      return { c: c, s: s };
    }).filter(Boolean);
    scored.sort(function (a, b) { return b.s - a.s; });
    return scored;
  }

  // ---------- ui ----------
  var fab = document.getElementById("chat-fab");
  var panel = document.getElementById("chat-panel");
  var body = document.getElementById("chat-body");
  var form = document.getElementById("chat-form");
  var input = document.getElementById("chat-input");
  var closeBtn = document.getElementById("chat-close");
  if (!fab || !panel) return;

  function elx(tag, cls, html) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (html != null) n.innerHTML = html;
    return n;
  }
  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"]/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c];
    });
  }

  function scrollDown() { body.scrollTop = body.scrollHeight; }

  function addUser(text) {
    var m = elx("div", "msg user");
    m.appendChild(elx("p", null, esc(text)));
    body.appendChild(m);
    scrollDown();
  }

  function addBot(nodes) {
    var m = elx("div", "msg bot");
    nodes.forEach(function (n) { m.appendChild(n); });
    body.appendChild(m);
    scrollDown();
  }

  function lessonChips(L) {
    var row = elx("div", "msg-actions");
    var open = elx("button", "mini-btn solid", "افتح الحلقة");
    open.type = "button";
    open.addEventListener("click", function () {
      if (window.openLesson) window.openLesson(L.key);
      panel.classList.remove("open");
    });
    row.appendChild(open);
    if (L.video) {
      var w = elx("button", "mini-btn", "اتفرج على الفيديو");
      w.type = "button";
      w.addEventListener("click", function () {
        if (window.openLesson) window.openLesson(L.key);
        panel.classList.remove("open");
      });
      row.appendChild(w);
    }
    return row;
  }

  function answer(q) {
    var fact = factMatch(q);
    var res = search(q);
    var top = res[0];
    if (fact && (!top || top.s < 3.2)) {
      addBot([elx("p", "bot-text", esc(fact.a))]);
      return;
    }
    // prefer the teacher's own line when it's close to the summary score
    if (top && top.c.kind !== "line") {
      for (var r = 0; r < res.length && r < 6; r++) {
        if (res[r].c.kind === "line" && res[r].s >= top.s * 0.85) { top = res[r]; break; }
      }
    }
    if (!top || top.s < 1.15) {
      addBot([
        elx("p", "bot-lead", "مش لاقي الحتة دي في الشرح. جرّب تسأل عن مفهوم أو درس بالتحديد، زي:"),
        suggestionRow(["إيه الفرق بين البيانات والمعلومات؟", "إيه هي البيانات الحساسة؟", "يعني إيه هلوسة الـ AI؟", "إيه هي حقوق الملكية الفكرية؟"])
      ]);
      return;
    }
    var L = byKey[top.c.k];
    if (!L) return;

    if (top.c.kind === "line" && L.lines) {
      var i = top.c.i;
      var from = Math.max(0, i - 1), to = Math.min(L.lines.length - 1, i + 1);
      var quote = elx("div", "bot-quote");
      for (var j = from; j <= to; j++) {
        var ln = L.lines[j];
        var row = elx("div", "q-line" + (ln.who === "S" ? " s" : ""));
        row.appendChild(elx("span", "q-who", ln.who === "S" ? "الطالب" : "المعلم"));
        row.appendChild(elx("p", null, esc(ln.text)));
        quote.appendChild(row);
      }
      addBot([
        elx("p", "bot-lead", "من شرح حلقة «" + esc(L.title) + "»:"),
        quote,
        elx("p", "bot-src", esc(L.grade) + " · " + esc(L.unit || "")),
        lessonChips(L)
      ]);
      return;
    }

    var nodes = [elx("p", "bot-lead", "من حلقة «" + esc(L.title) + "»:")];
    var txt = top.c.text;
    if (txt.length > 420) txt = txt.slice(0, 416).replace(/\s+\S*$/, "") + "…";
    nodes.push(elx("p", "bot-text", esc(txt)));
    if (L.topics && L.topics.length > 1) {
      var ul = elx("ul", "bot-list");
      L.topics.slice(0, 4).forEach(function (t) { ul.appendChild(elx("li", null, esc(t))); });
      nodes.push(ul);
    }
    nodes.push(elx("p", "bot-src", esc(L.grade) + " · " + esc(L.unit || "")));
    nodes.push(lessonChips(L));
    addBot(nodes);
  }

  function suggestionRow(list) {
    var wrap = elx("div", "chat-suggest");
    list.forEach(function (q) {
      var b = elx("button", "chip-q", esc(q));
      b.type = "button";
      b.addEventListener("click", function () { ask(q); });
      wrap.appendChild(b);
    });
    return wrap;
  }

  function ask(q) {
    q = String(q || "").trim();
    if (!q) return;
    addUser(q);
    input.value = "";
    aiAnswer(q);
  }

  // ---------- real AI (free, no key) with local fallback ----------
  var AI_URL = "https://text.pollinations.ai/openai";
  var history = [];
  var busy = false;
  function buildContext(q) {
    var res = search(q).slice(0, 6), out = [], keys = {};
    res.forEach(function (r) {
      var L = byKey[r.c.k]; if (!L) return;
      keys[L.key] = L;
      var t = r.c.text;
      if (r.c.kind === "line" && L.lines) {
        t = L.lines.slice(Math.max(0, r.c.i - 1), r.c.i + 2).map(function (x) { return x.text; }).join(" ");
      }
      out.push("[" + L.title + " - " + (L.grade || "") + "] " + t.slice(0, 500));
    });
    return { text: out.join("\n"), top: res[0] ? byKey[res[0].c.k] : null, score: res[0] ? res[0].s : 0 };
  }
  function aiAnswer(q) {
    if (busy) return;
    busy = true;
    var ctx = buildContext(q);
    var facts = FACTS.map(function (f) { return f.a; }).join("\n");
    var sys = "انت مساعد منصة «بصمة كود» التعليمية (قناة يوتيوب بتشرح منهج أولى وتانية ثانوي في المعلومات والاتصالات والبرمجة والذكاء الاصطناعي، وكورسات AI بالعربي). " +
      "رد بالعامية المصرية البسيطة وباختصار (٢ إلى ٦ جمل)، وبشكل ودود للطلاب. " +
      "اعتمد أولاً على مقاطع الشرح المرفقة، ولو السؤال خارجها جاوب من معلوماتك العامة بس لو السؤال تعليمي أو عن التقنية، وقول إن ده مش من الشرح. " +
      "ممنوع تخترع روابط أو معلومات عن القناة غير المكتوبة هنا. لو السؤال عن القناة أو الحسابات استخدم المعلومات دي بس:\n" + facts +
      "\n\nمقاطع من الشرح:\n" + (ctx.text || "(مفيش مقطع مطابق)");
    var msgs = [{ role: "system", content: sys }].concat(history.slice(-6), [{ role: "user", content: q }]);
    var typing = elx("div", "msg bot");
    typing.appendChild(elx("p", "bot-text", "بفكر…"));
    body.appendChild(typing); scrollDown();
    var ctrl = new AbortController();
    var timer = setTimeout(function () { ctrl.abort(); }, 25000);
    fetch(AI_URL, {
      method: "POST", headers: { "Content-Type": "application/json" }, signal: ctrl.signal,
      body: JSON.stringify({ model: "openai", messages: msgs })
    }).then(function (r) { if (!r.ok) throw new Error("http " + r.status); return r.json(); })
      .then(function (j) {
        var t = j && j.choices && j.choices[0] && j.choices[0].message && j.choices[0].message.content;
        if (!t || t.length < 2) throw new Error("empty");
        clearTimeout(timer);
        history.push({ role: "user", content: q }, { role: "assistant", content: t });
        typing.remove();
        var nodes = [];
        t.split(/\n+/).forEach(function (p) { if (p.trim()) nodes.push(elx("p", "bot-text", esc(p.trim()).replace(/\*\*(.+?)\*\*/g, "<b>$1</b>"))); });
        nodes.push(elx("p", "bot-src", "إجابة بالذكاء الاصطناعي، راجع الشرح للتأكد"));
        if (ctx.top && ctx.score >= 2.5) nodes.push(lessonChips(ctx.top));
        addBot(nodes);
      })
      .catch(function () {
        clearTimeout(timer);
        typing.remove();
        answer(q);
      })
      .then(function () { busy = false; });
  }

  // welcome
  addBot([
    elx("p", "bot-lead", "أهلاً 👋 أنا مساعد بصمة كود. اسألني عن أي حاجة في الدروس وأنا مساعد بالذكاء الاصطناعي وبجاوبك من شرح الحلقات نفسه."),
    suggestionRow(["إيه الفرق بين البيانات والمعلومات؟", "إيه هي أخلاقيات المعلومات؟", "إيه هي البيانات الحساسة؟", "إزاي بيشتغل الذكاء الاصطناعي؟"])
  ]);

  fab.addEventListener("click", function () {
    panel.classList.toggle("open");
    if (panel.classList.contains("open")) setTimeout(function () { input.focus(); }, 120);
  });
  if (closeBtn) closeBtn.addEventListener("click", function () { panel.classList.remove("open"); });
  form.addEventListener("submit", function (e) { e.preventDefault(); ask(input.value); });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && panel.classList.contains("open")) panel.classList.remove("open");
  });
})();
