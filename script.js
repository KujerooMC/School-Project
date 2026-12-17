const data = {
  levels: [
    { code: "AI", name: "الذكاء الاصطناعي", info: "أي نظام بيعمل مهمة محتاجة ذكاء.", example: "لعبة شطرنج بتلعب ضدك بقواعد مبرمجة." },
    { code: "ML", name: "تعلم الآلة", info: "جزء من AI، النظام فيه بيتعلم من البيانات بدل ما نكتب له كل قاعدة.", example: "فلتر الرسائل المزعجة في الإيميل." },
    { code: "DL", name: "التعلم العميق", info: "جزء من ML، بيستخدم شبكات عصبية فيها طبقات كتير.", example: "التعرف على الوجوه في الصور." },
    { code: "GenAI", name: "ا// MARK: - Data

const data = {
  levels: [
    {
      code: "AI",
      name: "الذكاء الاصطناعي",
      info: "أي نظام بيعمل مهمة محتاجة ذكاء.",
      example: "لعبة شطرنج بتلعب ضدك بقواعد مبرمجة.",
    },
    {
      code: "ML",
      name: "تعلم الآلة",
      info: "جزء من AI، النظام فيه بيتعلم من البيانات بدل ما نكتب له كل قاعدة.",
      example: "فلتر الرسائل المزعجة في الإيميل.",
    },
    {
      code: "DL",
      name: "التعلم العميق",
      info: "جزء من ML، بيستخدم شبكات عصبية فيها طبقات كتير.",
      example: "التعرف على الوجوه في الصور.",
    },
    {
      code: "GenAI",
      name: "الذكاء التوليدي",
      info: "تطبيقات من التعلم العميق بتنتج محتوى جديد: نص أو صورة أو صوت.",
      example: "مساعد بيكتب لك رد أو يرسم صورة.",
    },
  ],
};

const timelineItems = [
  ["1950", "آلان تورينج طرح سؤال: هل الآلة تقدر تفكر؟"],
  ["1956", "اسم «الذكاء الاصطناعي» اتعرف رسمياً في مؤتمر دارتموث."],
  ["1959", "آرثر صامويل استخدم مصطلح «تعلم الآلة»."],
  ["2012", "التعلم العميق حقق قفزة كبيرة في التعرف على الصور."],
  ["2014", "ظهرت شبكات GAN اللي بتولد صور جديدة."],
  ["2022", "ChatGPT خلّى الذكاء التوليدي في إيد الناس العادية."],
];

const compareRows = [
  ["AI", "قواعد مكتوبة أو تعلم من البيانات", "حسب النظام", "قرار أو تصرف"],
  [
    "ML",
    "من أمثلة، وغالباً بنختار له الصفات المهمة",
    "متوسطة",
    "توقع أو تصنيف",
  ],
  ["DL", "بيستخرج الصفات بنفسه", "كتير", "تمييز صور وصوت ونصوص"],
  ["GenAI", "بيتعلم أنماط البيانات", "ضخمة جداً", "محتوى جديد"],
];

const uses = [
  ["الموبايل", "فتح القفل بالوش، وتحسين الصور بعد ما تصورها."],
  ["الخرائط", "توقع الزحمة واقتراح أسرع طريق."],
  ["الفيديوهات", "ترشيح فيديوهات على حسب اللي بتتفرج عليه."],
  ["الدراسة", "تلخيص درس طويل أو شرح نقطة صعبة."],
  ["الطب", "مساعدة الدكتور في قراءة صور الأشعة."],
  ["الترجمة", "ترجمة جملة كاملة من لغة للغة في ثواني."],
];

const terms = [
  ["خوارزمية", "خطوات مترتبة لحل مشكلة."],
  ["نموذج", "الحاجة اللي بتطلع بعد التدريب وبنستخدمها في التوقع."],
  ["بيانات التدريب", "الأمثلة اللي النموذج بيتعلم منها."],
  ["شبكة عصبية", "طبقات من وحدات حسابية متوصلة ببعض."],
  ["أمر (Prompt)", "الكلام اللي بتكتبه للأداة علشان تنفذه."],
  ["هلوسة", "لما الأداة تألف معلومة وتقولها كأنها حقيقة."],
  ["تحيز", "نتايج ظالمة سببها بيانات ناقصة أو مش متوازنة."],
];

const sources = [
  [
    "1950",
    'Turing, A. M. (1950). "Computing Machinery and Intelligence." Mind, 59(236), 433-460.',
  ],
  [
    "1956",
    'McCarthy, Minsky, Rochester & Shannon (1955). "A Proposal for the Dartmouth Summer Research Project on Artificial Intelligence."',
  ],
  [
    "1959",
    'Samuel, A. L. (1959). "Some Studies in Machine Learning Using the Game of Checkers." IBM Journal of Research and Development, 3(3), 210-229.',
  ],
  [
    "2012",
    'Krizhevsky, Sutskever & Hinton (2012). "ImageNet Classification with Deep Convolutional Neural Networks." NIPS 25.',
  ],
  ["2014", 'Goodfellow et al. (2014). "Generative Adversarial Nets." NIPS 27.'],
  [
    "2022",
    'OpenAI (2022). "Introducing ChatGPT." OpenAI blog, November 30, 2022.',
  ],
];

// MARK: - Helpers

function make(tag, text, className) {
  const el = document.createElement(tag);
  el.textContent = text || "";
  if (className) el.className = className;
  return el;
}

// Lowercase + strip Arabic diacritics and unify letter variants for search
function normalize(str) {
  return str
    .toLowerCase()
    .replace(/[\u064B-\u065F\u0670\u0640]/g, "")
    .replace(/[أإآ]/g, "ا")
    .replace(/ى/g, "ي")
    .replace(/ة/g, "ه");
}

// MARK: - Levels

function showLevels(levels) {
  const row = document.getElementById("hexRow");
  const rings = document.getElementById("rings");
  const box = document.getElementById("details");
  const hexes = [];
  const ringEls = [];

  // Shared selection keeps the hexagons and the nested circles in sync
  function select(i) {
    const level = levels[i];
    [hexes, ringEls].forEach((group) =>
      group.forEach((el, j) => {
        el.classList.toggle("active", j === i);
        el.setAttribute("aria-pressed", String(j === i));
      }),
    );
    box.replaceChildren(
      make("h3", level.name),
      make("p", level.info),
      make("p", "مثال: " + level.example),
    );
  }

  levels.forEach((level, i) => {
    const btn = make("button", level.code, "hex");
    btn.setAttribute("aria-pressed", "false");
    btn.onclick = () => select(i);
    row.appendChild(btn);
    hexes.push(btn);

    // Outer circle is the widest; each level is 25% smaller in diameter
    const ring = make("button", level.code, "ring");
    ring.dataset.i = i;
    ring.style.setProperty("--size", 100 - i * 25 + "%");
    ring.setAttribute("aria-pressed", "false");
    ring.setAttribute("aria-label", level.name);
    ring.onclick = () => select(i);
    rings.appendChild(ring);
    ringEls.push(ring);
  });

  select(0);
}

// MARK: - Static Sections

function renderStaticSections() {
  timelineItems.forEach(([year, text]) => {
    const li = document.createElement("li");
    li.append(make("strong", year), make("span", text));
    document.getElementById("timeline").appendChild(li);
  });

  const headings = [...document.querySelectorAll("#compare th")].map(
    (th) => th.textContent,
  );
  compareRows.forEach((row) => {
    const tr = document.createElement("tr");
    row.forEach((cell, i) => {
      const td = make("td", cell);
      td.dataset.label = headings[i];
      tr.appendChild(td);
    });
    document.getElementById("compareBody").appendChild(tr);
  });

  uses.forEach(([title, text]) => {
    const box = make("div", "", "use");
    box.append(make("h3", title), make("p", text));
    document.getElementById("usesGrid").appendChild(box);
  });

  terms.forEach(([word, meaning]) => {
    const d = document.createElement("details");
    d.append(make("summary", word), make("p", meaning));
    document.getElementById("termList").appendChild(d);
  });

  sources.forEach(([year, citation]) => {
    const li = document.createElement("li");
    li.append(make("strong", year), make("span", citation));
    document.getElementById("sourceList").appendChild(li);
  });
}

// MARK: - Reveal On Scroll

function setupReveal() {
  const watcher = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.remove("hidden");
        watcher.unobserve(entry.target);
      });
    },
    { threshold: 0.15 },
  );

  document
    .querySelectorAll(
      "section h2, .timeline li, .table-wrap, .tips li, .member, .steps li",
    )
    .forEach((el) => {
      el.classList.add("reveal", "hidden");
      watcher.observe(el);
    });
}

// MARK: - Glossary Search

function setupSearch() {
  const input = document.getElementById("search");
  const noResults = document.getElementById("noResults");

  input.addEventListener("input", () => {
    const value = normalize(input.value.trim());
    let shown = 0;
    document.querySelectorAll("#termList details").forEach((d) => {
      const match = normalize(d.textContent).includes(value);
      d.hidden = !match;
      if (match) shown++;
    });
    noResults.hidden = shown !== 0;
  });
}

// MARK: - Pros / Cons Tabs

function setupTabs() {
  document.querySelectorAll(".tab").forEach((tab) => {
    tab.onclick = () => {
      document
        .querySelectorAll(".tab")
        .forEach((t) => t.classList.toggle("active", t === tab));
      ["good", "bad"].forEach(
        (id) => (document.getElementById(id).hidden = id !== tab.dataset.list),
      );
    };
  });
}

// MARK: - Scroll UI (progress bar, back-to-top, active nav link)

function setupScrollUI() {
  const progress = document.getElementById("progress");
  const toTop = document.getElementById("toTop");
  const nav = document.querySelector("nav");

  // Keep --nav-h in sync with the real nav height (font load, rotation, resize)
  new ResizeObserver(() => {
    document.documentElement.style.setProperty(
      "--nav-h",
      nav.offsetHeight + "px",
    );
  }).observe(nav);

  const navLinks = [...document.querySelectorAll("nav a")];
  const navTargets = navLinks.map((a) => a.getAttribute("href").slice(1));

  // Only track sections that actually have a nav link (e.g. skip #care)
  const tracked = [...document.querySelectorAll("section[id]")].filter((s) =>
    navTargets.includes(s.id),
  );
  let activeId = null;

  function updateNav() {
    let current = "home";
    const line = nav.offsetHeight + window.innerHeight * 0.15;
    tracked.forEach((s) => {
      if (s.getBoundingClientRect().top < line) current = s.id;
    });

    // At the very bottom, short last sections can never reach the top
    const atBottom =
      window.innerHeight + window.scrollY >=
      document.documentElement.scrollHeight - 2;
    if (atBottom) current = navTargets[navTargets.length - 1];

    if (current === activeId) return;
    activeId = current;

    navLinks.forEach((a) => {
      const on = a.getAttribute("href") === "#" + current;
      a.classList.toggle("on", on);
      // Keep the active link visible inside the horizontally scrollable nav
      if (on) a.scrollIntoView({ inline: "center", block: "nearest" });
    });
  }

  window.addEventListener(
    "scroll",
    () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      progress.style.width = (max > 0 ? (window.scrollY / max) * 100 : 0) + "%";
      toTop.classList.toggle("show", window.scrollY > 500);
      updateNav();
    },
    { passive: true },
  );

  updateNav();
}

// MARK: - Init

showLevels(data.levels);
renderStaticSections();
setupReveal();
setupSearch();
setupTabs();
setupScrollUI();
لذكاء التوليدي", info: "تطبيقات من التعلم العميق بتنتج محتوى جديد: نص أو صورة أو صوت.", example: "مساعد بيكتب لك رد أو يرسم صورة." }
  ],
  questions: [
    { q: "يعني إيه ذكاء اصطناعي؟", a: "هو المجال الأوسع، وهدفه إن الآلة تنفذ مهام بتحتاج تفكير أو فهم." },
    { q: "تعلم الآلة بيختلف إزاي عن البرمجة العادية؟", a: "في البرمجة العادية بنكتب القواعد، وهنا النظام بيستنتجها من أمثلة." },
    { q: "ليه اسمه تعلم عميق؟", a: "علشان الشبكة العصبية فيها طبقات كتير ورا بعض." },
    { q: "الذكاء التوليدي بيعمل إيه؟", a: "بيتعلم أنماط من بيانات ضخمة ويطلع منها محتوى جديد." },
    { q: "إيه العلاقة بين الأربعة؟", a: "دواير جوه بعض: AI ثم ML ثم DL، ومعظم GenAI جوه DL." }
  ],
  quiz: [
    { text: "برنامج بيتعلم يتوقع سعر شقة من أسعار قديمة", answer: 1 },
    { text: "أداة بتكتب قصة جديدة من جملة واحدة", answer: 3 },
    { text: "شبكة عصبية متعددة الطبقات بتتعرف على الصوت", answer: 2 }
  ]
};

function make(tag, text, className) {
  const el = document.createElement(tag);
  el.textContent = text || "";
  if (className) el.className = className;
  return el;
}

function showLevels(levels) {
  const row = document.getElementById("hexRow");
  const box = document.getElementById("details");

  levels.forEach((level, i) => {
    const btn = make("button", level.code, "hex");
    btn.onclick = () => {
      row.querySelectorAll(".hex").forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      box.replaceChildren(
        make("h3", level.name),
        make("p", level.info),
        make("p", "مثال: " + level.example)
      );
    };
    row.appendChild(btn);
    if (i === 0) btn.click();
  });
}

function showQuestions(questions) {
  const list = document.getElementById("questionList");
  questions.forEach(item => {
    const d = document.createElement("details");
    d.append(make("summary", item.q), make("p", item.a));
    list.appendChild(d);
  });
}

function startQuiz(levels, quiz) {
  const text = document.getElementById("quizText");
  const buttons = document.getElementById("quizButtons");
  const result = document.getElementById("quizResult");
  let current = 0;
  let score = 0;

  function next() {
    if (current === quiz.length) {
      text.textContent = "خلصت! نتيجتك " + score + " من " + quiz.length;
      const again = make("button", "حاول تاني");
      again.onclick = () => { current = 0; score = 0; result.textContent = ""; next(); };
      buttons.replaceChildren(again);
      return;
    }
    text.textContent = quiz[current].text + "... ده أدق وصف ليه إيه؟";
    buttons.replaceChildren(...levels.map((level, i) => {
      const b = make("button", level.code);
      b.onclick = () => check(i);
      return b;
    }));
  }

  function check(choice) {
    const right = quiz[current].answer;
    if (choice === right) score++;
    result.textContent = choice === right ? "إجابة صح" : "الإجابة الصح: " + levels[right].code;
    current++;
    next();
  }

  next();
}

showLevels(data.levels);
showQuestions(data.questions);
startQuiz(data.levels, data.quiz);

const timelineItems = [
  ["1950", "آلان تورينج طرح سؤال: هل الآلة تقدر تفكر؟"],
  ["1956", "اسم «الذكاء الاصطناعي» اتعرف رسمياً في مؤتمر دارتموث."],
  ["1959", "آرثر صامويل استخدم مصطلح «تعلم الآلة»."],
  ["2012", "التعلم العميق حقق قفزة كبيرة في التعرف على الصور."],
  ["2014", "ظهرت شبكات GAN اللي بتولد صور جديدة."],
  ["2022", "ChatGPT خلّى الذكاء التوليدي في إيد الناس العادية."]
];

const compareRows = [
  ["AI", "قواعد مكتوبة أو تعلم من البيانات", "حسب النظام", "قرار أو تصرف"],
  ["ML", "من أمثلة، وغالباً بنختار له الصفات المهمة", "متوسطة", "توقع أو تصنيف"],
  ["DL", "بيستخرج الصفات بنفسه", "كتير", "تمييز صور وصوت ونصوص"],
  ["GenAI", "بيتعلم أنماط البيانات", "ضخمة جداً", "محتوى جديد"]
];

const uses = [
  ["الموبايل", "فتح القفل بالوش، وتحسين الصور بعد ما تصورها."],
  ["الخرائط", "توقع الزحمة واقتراح أسرع طريق."],
  ["الفيديوهات", "ترشيح فيديوهات على حسب اللي بتتفرج عليه."],
  ["الدراسة", "تلخيص درس طويل أو شرح نقطة صعبة."],
  ["الطب", "مساعدة الدكتور في قراءة صور الأشعة."],
  ["الترجمة", "ترجمة جملة كاملة من لغة للغة في ثواني."]
];

timelineItems.forEach(([year, text]) => {
  const li = document.createElement("li");
  li.append(make("strong", year), make("span", text));
  document.getElementById("timeline").appendChild(li);
});

compareRows.forEach(row => {
  const tr = document.createElement("tr");
  row.forEach(cell => tr.appendChild(make("td", cell)));
  document.getElementById("compareBody").appendChild(tr);
});

uses.forEach(([title, text]) => {
  const box = make("div", "", "use");
  box.append(make("h3", title), make("p", text));
  document.getElementById("usesGrid").appendChild(box);
});

const watcher = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    entry.target.classList.remove("hidden");
    watcher.unobserve(entry.target);
  });
}, { threshold: 0.15 });

document.querySelectorAll("section h2, .timeline li, .table-wrap, .tips li, .member").forEach(el => {
  el.classList.add("reveal", "hidden");
  watcher.observe(el);
});

// القاموس
const terms = [
  ["خوارزمية", "خطوات مترتبة لحل مشكلة."],
  ["نموذج", "الحاجة اللي بتطلع بعد التدريب وبنستخدمها في التوقع."],
  ["بيانات التدريب", "الأمثلة اللي النموذج بيتعلم منها."],
  ["شبكة عصبية", "طبقات من وحدات حسابية متوصلة ببعض."],
  ["أمر (Prompt)", "الكلام اللي بتكتبه للأداة علشان تنفذه."],
  ["هلوسة", "لما الأداة تألف معلومة وتقولها كأنها حقيقة."],
  ["تحيز", "نتايج ظالمة سببها بيانات ناقصة أو مش متوازنة."]
];

terms.forEach(([word, meaning]) => {
  const d = document.createElement("details");
  d.append(make("summary", word), make("p", meaning));
  document.getElementById("termList").appendChild(d);
});

document.getElementById("search").oninput = e => {
  const value = e.target.value.trim();
  document.querySelectorAll("#termList details").forEach(d => {
    d.hidden = !d.textContent.includes(value);
  });
};

// زراير المميزات والعيوب
document.querySelectorAll(".tab").forEach(tab => {
  tab.onclick = () => {
    document.querySelectorAll(".tab").forEach(t => t.classList.toggle("active", t === tab));
    ["good", "bad"].forEach(id => document.getElementById(id).hidden = id !== tab.dataset.list);
  };
});

// الشريط اللي فوق وزرار الطلوع
window.addEventListener("scroll", () => {
  const max = document.documentElement.scrollHeight - window.innerHeight;
  document.getElementById("progress").style.width = (window.scrollY / max) * 100 + "%";
  document.getElementById("toTop").classList.toggle("show", window.scrollY > 500);

  let current = "home";
  document.querySelectorAll("section[id]").forEach(s => {
    if (s.getBoundingClientRect().top < 200) current = s.id;
  });
  document.querySelectorAll("nav a").forEach(a => {
    a.classList.toggle("on", a.getAttribute("href") === "#" + current);
  });
});

document.querySelectorAll(".steps li").forEach(el => {
  el.classList.add("reveal", "hidden");
  watcher.observe(el);
});
