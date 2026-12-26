
// مشاور مسیر برنامه‌نویسی: فقط دکمه و متن‌های آماده (بدون API)
// برای تغییر متن‌ها، بخش TRACKS را ویرایش کن.
const TRACKS = {
  front: { title: "توسعه‌ی وب Front-End", months: 7,
    intro: "Front-End یعنی همان بخشی از سایت که کاربر می‌بیند و با آن کار می‌کند.",
    langs: "HTML (ساختار)، CSS (ظاهر)، JavaScript (رفتار)",
    tools: "VS Code، Git و GitHub، مرورگر",
    steps: ["HTML: ساختار صفحه", "CSS: رنگ، چیدمان و سازگاری با موبایل", "JavaScript: منطق و تعامل", "Git: ذخیره‌ی نسخه‌های کار", "دریافت داده از API (راه ارتباط برنامه‌ها)"],
    optional: "React یا Vue، TypeScript", projects: ["صفحه‌ی معرفی خودت", "فهرست کارهای روزانه", "سایت آب‌وهوا با API"],
    jobs: "طراحی سایت فروشگاهی و شرکتی، توسعه‌دهنده‌ی Front-End", mistake: "رفتن سراغ React پیش از فهمیدن JavaScript",
    links: "developer.mozilla.org ، javascript.info ، freecodecamp.org" },
  back: { title: "توسعه‌ی وب Back-End", months: 8,
    intro: "Back-End بخش پشت صحنه است: ذخیره‌ی اطلاعات، ورود کاربر و منطق سایت روی سرور.",
    langs: "Python، SQL (زبان کار با پایگاه داده)",
    tools: "VS Code، Git، ترمینال، PostgreSQL یا SQLite",
    steps: ["Python: مبانی و برنامه‌نویسی شیءگرا", "HTTP: شیوه‌ی ارتباط مرورگر و سرور", "SQL و طراحی پایگاه داده", "یک فریم‌ورک: Django یا FastAPI", "امنیت پایه و انتشار روی سرور"],
    optional: "Docker، Redis", projects: ["دفترچه‌ی مخاطبین", "API مدیریت کارها", "فروشگاه با ورود کاربر"],
    jobs: "توسعه‌دهنده‌ی Back-End، ساخت API و ربات", mistake: "نادیده‌گرفتن پایگاه داده و امنیت",
    links: "docs.python.org ، docs.djangoproject.com ، fastapi.tiangolo.com" },
  full: { title: "توسعه‌ی وب Full-Stack", months: 13,
    intro: "Full-Stack یعنی ساختن هر دو بخش سایت: ظاهر و پشت صحنه.",
    langs: "HTML، CSS، JavaScript، Python، SQL", tools: "VS Code، Git و GitHub، ترمینال",
    steps: ["HTML و CSS", "JavaScript", "Python", "SQL و پایگاه داده", "Django یا FastAPI و اتصال دو بخش"],
    optional: "React، Docker", projects: ["سایت شخصی", "سیستم مدیریت کاربران", "فروشگاه اینترنتی کامل"],
    jobs: "توسعه‌دهنده‌ی Full-Stack، اجرای پروژه‌های مستقل", mistake: "یادگرفتن همه‌چیز هم‌زمان",
    links: "developer.mozilla.org ، docs.python.org ، roadmap.sh/full-stack" },
  ml: { title: "یادگیری ماشین", months: 12,
    intro: "یادگیری ماشین یعنی ساخت برنامه‌هایی که الگو را از داده یاد می‌گیرند.",
    langs: "Python", tools: "VS Code، Jupyter Notebook، Git",
    steps: ["Python", "ریاضی پایه: آمار، احتمال، جبر خطی", "NumPy و Pandas برای کار با داده", "scikit-learn: ساخت و سنجش مدل", "مقدمه‌ی یادگیری عمیق"],
    optional: "PyTorch، پردازش زبان، بینایی ماشین", projects: ["تحلیل یک مجموعه‌داده", "پیش‌بینی قیمت", "تشخیص تصویر ساده"],
    jobs: "دستیار داده، مهندس یادگیری ماشین (معمولاً بعد از تجربه)", mistake: "استفاده از مدل بدون فهم داده",
    links: "kaggle.com/learn ، scikit-learn.org ، docs.python.org" },
  aitool: { title: "ساخت دستیارها و ابزارهای هوشمند", months: 7,
    intro: "ساخت برنامه‌هایی که از مدل‌های آماده‌ی هوش مصنوعی استفاده می‌کنند.",
    langs: "Python (و کمی JavaScript)", tools: "VS Code، Git، یک سرویس هوش مصنوعی",
    steps: ["Python", "کار با API و JSON", "نوشتن درخواست دقیق برای مدل (Prompt)", "ساخت ربات یا وب‌سرویس با FastAPI", "امنیت کلیدها و بررسی خطای مدل"],
    optional: "RAG (پاسخ از روی اسناد خودت)، پایگاه داده‌ی برداری", projects: ["ربات پرسش و پاسخ", "خلاصه‌ساز متن", "دستیار اسناد"],
    jobs: "توسعه‌دهنده‌ی ابزارهای هوشمند و ربات", mistake: "اعتماد کامل به جواب مدل",
    links: "docs.python.org ، fastapi.tiangolo.com ، roadmap.sh/ai-engineer" },
  android: { title: "توسعه‌ی اندروید", months: 9,
    intro: "ساخت برنامه برای گوشی‌های اندرویدی.", langs: "Kotlin", tools: "Android Studio، Git",
    steps: ["Kotlin", "Jetpack Compose: ساخت ظاهر برنامه", "مدیریت صفحه‌ها و داده", "اتصال به API و ذخیره‌سازی", "انتشار برنامه"],
    optional: "Firebase", projects: ["ماشین‌حساب", "یادداشت‌برداری", "برنامه‌ی آب‌وهوا"],
    jobs: "توسعه‌دهنده‌ی اندروید", mistake: "کپی‌کردن کد بدون فهمیدن آن", links: "developer.android.com ، kotlinlang.org" },
  ios: { title: "توسعه‌ی iOS", months: 9,
    intro: "ساخت برنامه برای iPhone و iPad.", langs: "Swift", tools: "Xcode (روی Mac)، Git",
    steps: ["Swift", "SwiftUI: ساخت ظاهر برنامه", "مدیریت داده", "اتصال به API", "آزمایش و انتشار"],
    optional: "UIKit", projects: ["ماشین‌حساب", "فهرست کارها", "برنامه‌ی آب‌وهوا"],
    jobs: "توسعه‌دهنده‌ی iOS", mistake: "شروع بدون دسترسی به ابزار لازم", links: "developer.apple.com ، swift.org" },
  cross: { title: "موبایل چندسکویی", months: 8,
    intro: "یک کد برای اندروید و iOS.", langs: "Dart", tools: "Flutter، Android Studio یا VS Code، Git",
    steps: ["Dart", "Flutter: ویجت‌ها و چیدمان", "مدیریت وضعیت (State)", "API و ذخیره‌سازی", "انتشار"],
    optional: "Firebase", projects: ["ماشین‌حساب", "دفترچه‌ی هزینه‌ها", "فروشگاه کوچک"],
    jobs: "توسعه‌دهنده‌ی موبایل", mistake: "نادیده‌گرفتن تفاوت گوشی‌ها", links: "docs.flutter.dev ، dart.dev" },
  game2d: { title: "بازی‌سازی دوبعدی", months: 8,
    intro: "ساخت بازی‌های دوبعدی، مثل بازی‌های سکویی و معمایی.", langs: "GDScript", tools: "Godot، Git",
    steps: ["مبانی برنامه‌نویسی", "Godot: صحنه و اجزا", "حرکت و برخورد", "طراحی مرحله و صدا", "ساخت و انتشار یک بازی کوچک"],
    optional: "C#، طراحی پیکسلی", projects: ["پینگ‌پنگ", "بازی سکویی", "بازی معمایی"],
    jobs: "بازی‌ساز مستقل، برنامه‌نویس بازی", mistake: "شروع با یک بازی خیلی بزرگ", links: "docs.godotengine.org" },
  game3d: { title: "بازی‌سازی سه‌بعدی", months: 12,
    intro: "ساخت بازی در فضای سه‌بعدی.", langs: "C#", tools: "Unity، Git",
    steps: ["C#", "Unity: صحنه و اجزا", "فیزیک، دوربین و کنترل", "ریاضی بازی: بردار و چرخش", "بهینه‌سازی و انتشار"],
    optional: "Unreal و C++، Blender", projects: ["غلتاندن توپ", "مسابقه‌ی ساده", "یک مرحله‌ی اکشن"],
    jobs: "برنامه‌نویس بازی", mistake: "وقت‌گذاشتن روی گرافیک پیش از سرگرم‌کننده‌شدن بازی", links: "learn.unity.com" },
  security: { title: "امنیت سایبری", months: 14,
    intro: "محافظت از سیستم‌ها و شبکه‌ها. تمرین فقط روی آزمایشگاه یا سیستمی که اجازه داری.",
    langs: "Python، Bash", tools: "Linux، ماشین مجازی، Wireshark",
    steps: ["مبانی کامپیوتر و Linux", "شبکه", "Python و اسکریپت‌نویسی", "امنیت وب (OWASP)", "تمرین در آزمایشگاه قانونی"],
    optional: "مدارک امنیتی", projects: ["امن‌کردن یک Linux", "ابزار بررسی رمز قوی", "گزارش تمرین آزمایشگاه"],
    jobs: "کارشناس امنیت، تحلیلگر مرکز عملیات امنیت", mistake: "استفاده از ابزار بدون دانش شبکه", links: "tryhackme.com ، owasp.org" },
  desktop: { title: "نرم‌افزار دسکتاپ", months: 7,
    intro: "ساخت برنامه برای ویندوز و سیستم‌های رومیزی.", langs: "Python", tools: "VS Code، PyQt، Git",
    steps: ["Python و OOP", "کار با فایل و مدیریت خطا", "PyQt: پنجره و دکمه", "SQLite", "ساخت فایل اجرایی"],
    optional: "C# و .NET", projects: ["ماشین‌حساب", "دفترچه‌ی مخاطبین", "سیستم مدیریت اطلاعات"],
    jobs: "توسعه‌ی نرم‌افزار اداری و فروشگاهی", mistake: "آمیختن ظاهر و منطق برنامه", links: "docs.python.org ، doc.qt.io" },
  data: { title: "علم داده و تحلیل اطلاعات", months: 9,
    intro: "پیداکردن معنا در داده و کمک به تصمیم‌گیری.", langs: "Python، SQL", tools: "Excel، Jupyter، Power BI",
    steps: ["Excel و آمار پایه", "SQL", "Python و Pandas", "رسم نمودار", "گزارش‌نویسی از داده"],
    optional: "یادگیری ماشین", projects: ["تحلیل فروش", "داشبورد ساده", "گزارش یک داده‌ی عمومی"],
    jobs: "تحلیلگر داده", mistake: "نمودار زیبا بدون سؤال روشن", links: "kaggle.com/learn ، pandas.pydata.org" },
  iot: { title: "اینترنت اشیا", months: 9,
    intro: "وصل‌کردن وسایل و حسگرها به برنامه و اینترنت.", langs: "C/C++، Python", tools: "Arduino IDE، ESP32، شبیه‌ساز Wokwi",
    steps: ["الکترونیک پایه", "C++ روی Arduino", "حسگر و موتور", "Wi-Fi و MQTT (پیام‌رسانی سبک)", "داشبورد و امنیت دستگاه"],
    optional: "Raspberry Pi", projects: ["چراغ چشمک‌زن", "دماسنج", "کنترل چراغ از گوشی"],
    jobs: "توسعه‌دهنده‌ی سیستم‌های هوشمند", mistake: "خرید قطعه‌ی زیاد پیش از تمرین", links: "docs.arduino.cc ، wokwi.com" },
};
 
const o = (label, value = label, next) => ({ label, value, next });
const SUB = {
  web: ["کدام بخش وب؟", [o("ظاهر سایت (Front-End)", "front"), o("سمت سرور (Back-End)", "back"), o("هر دو (Full-Stack)", "full"), o("مطمئن نیستم", "front")]],
  ai: ["کدام مورد برایت جذاب‌تر است؟", [o("آموزش‌دادن مدل از داده", "ml"), o("ساخت دستیار و ابزار هوشمند", "aitool"), o("هنوز نمی‌دانم", "aitool")]],
  mobile: ["برای کدام گوشی؟", [o("اندروید", "android"), o("iOS", "ios"), o("هر دو", "cross")]],
  game: ["چه نوع بازی؟", [o("دوبعدی (شروع ساده‌تر)", "game2d"), o("سه‌بعدی", "game3d")]],
};
 
const QUESTIONS = {
  interest: ["به کدام حوزه علاقه داری؟", [o("توسعه‌ی وب", "web"), o("هوش مصنوعی", "ai"), o("اپ موبایل", "mobile"), o("بازی‌سازی", "game"), o("امنیت سایبری", "security"), o("نرم‌افزار دسکتاپ", "desktop"), o("علم داده", "data"), o("اینترنت اشیا", "iot"), o("هنوز نمی‌دانم 🤔", "unsure")]],
  guess: ["اشکالی ندارد. کدام کار را بیشتر دوست داری؟", [o("ساختن چیزی که دیده شود", "web"), o("حل معما و کشف الگو در اعداد", "data"), o("ساختن بازی و داستان", "game"), o("سر درآوردن از شبکه و محافظت", "security"), o("ور رفتن با قطعه و دستگاه", "iot"), o("ساختن ربات و دستیار", "ai")]],
  level: ["الان در چه سطحی هستی؟", [o("کاملاً مبتدی", 0), o("آشنایی مقدماتی", 1), o("تجربه‌ی عملی دارم", 2), o("برنامه‌نویس باتجربه‌ام", 3)]],
  time: ["روزی چقدر وقت می‌گذاری؟", [o("کمتر از ۱ ساعت", 2), o("۱ تا ۲ ساعت", 1), o("۲ تا ۴ ساعت", 0.65), o("بیشتر از ۴ ساعت", 0.5)]],
  goal: ["هدفت چیست؟", [o("ورود به بازار کار / استخدام"), o("درآمد از پروژه‌های مستقل"), o("ساخت محصول یا کسب‌وکار"), o("یادگیری علمی"), o("علاقه‌ی شخصی")]],
  device: ["چه امکاناتی داری؟", [o("فقط موبایل", "phone"), o("لپ‌تاپ یا کامپیوتر", "pc"), o("اینترنت محدود", "slow"), o("امکانات مناسب", "good")]],
};
 
const GOAL_TIPS = {
  "ورود به بازار کار / استخدام": "۳ نمونه‌کار تمیز در GitHub بساز و آگهی‌های شغلی را بخوان.",
  "درآمد از پروژه‌های مستقل": "با پروژه‌های کوچک برای آشنایان شروع کن. درآمد تضمینی نیست.",
  "ساخت محصول یا کسب‌وکار": "اول با چند کاربر واقعی درباره‌ی مشکل‌شان حرف بزن.",
  "یادگیری علمی": "کنار مسیر، دوره‌ی CS50x و ساختمان داده را بگذران.",
  "علاقه‌ی شخصی": "پروژه‌ای بساز که خودت از آن استفاده کنی.",
};
 
const $ = (s) => document.querySelector(s);
const chat = $(".tg-body"), mainKeys = $(".tg-keys");
const keys = Object.assign(document.createElement("div"), { className: "tg-keys adv-keys", hidden: true });
mainKeys.after(keys);
document.head.append(Object.assign(document.createElement("style"), { textContent: ".tg-keys[hidden] { display: none; } .adv-keys { max-height: 45%; overflow-y: auto; }" }));
 
let answers = [];
const save = () => { try { localStorage.setItem("advisor", JSON.stringify(answers)); } catch {} };
try { answers = JSON.parse(localStorage.getItem("advisor")) || []; } catch {}
 
const get = (id) => answers.find((a) => a.id === id);
 
function nextId() {
  const interest = get("interest");
  if (!interest) return "interest";
  if (interest.value === "unsure" && !get("guess")) return "guess";
  const area = get("guess")?.value ?? interest.value;
  if (SUB[area] && !get("sub")) return "sub";
  return ["level", "time", "goal", "device"].find((id) => !get(id));
}
const question = (id) => (id === "sub" ? SUB[get("guess")?.value ?? get("interest").value] : QUESTIONS[id]);
 
function say(who, text) {
  const box = Object.assign(document.createElement("div"), { className: `tg-msg tg-${who}` });
  box.append(Object.assign(document.createElement("p"), { textContent: text }));
  chat.append(box);
  chat.scrollTop = chat.scrollHeight;
  return box;
}
 
function button(label, action) {
  const b = Object.assign(document.createElement("button"), { type: "button", textContent: label });
  b.addEventListener("click", action);
  keys.append(b);
}
 
function report() {
  const id = get("sub")?.value ?? get("guess")?.value ?? get("interest").value;
  const t = TRACKS[id];
  const level = get("level").value, device = get("device").value;
  const months = Math.max(2, Math.round(t.months * get("time").value * [1, 0.85, 0.65, 0.5][level]));
  const list = (items) => items.map((x, i) => `${i + 1}. ${x}`).join("\n");
  const notes = [];
  if (device === "phone") notes.push("با موبایل می‌توانی مبانی را تمرین کنی، اما برای این مسیر خیلی زود به کامپیوتر نیاز داری.");
  if (id === "ios" && device !== "good") notes.push("ساخت و انتشار اپ iOS به Mac نیاز دارد. اگر نداری، «موبایل چندسکویی» را هم بررسی کن.");
  if (device === "slow") notes.push("مستندات و ویدیوها را وقتی اینترنت داری ذخیره کن.");
  if (get("time").value === 2) notes.push("وقتت کم است؛ مهم‌تر از مقدار، تمرین هر روزه است.");
 
  return [
    `🎯 مسیر پیشنهادی: ${t.title}\n${t.intro}`,
    `❓ چرا این مسیر؟\nبه‌خاطر علاقه‌ات، سطح «${get("level").label}»، وقت «${get("time").label}» و هدف «${get("goal").label}».`,
    `💻 زبان‌ها: ${t.langs}\n🧰 ابزارها: ${t.tools}`,
    `🗺 مرحله‌ها (هرکدام پیش‌نیاز بعدی است):\n${level === 0 ? "۰. مبانی: الگوریتم، متغیر، شرط، حلقه و تابع\n" : ""}${list(t.steps)}${level >= 2 ? "\nمرحله‌هایی را که بلدی مرور کن و رد شو." : ""}\nاختیاری برای بعد: ${t.optional}`,
    `🛠 پروژه‌های تمرینی:\n${list(t.projects)}`,
    `✅ در پایان باید بتوانی: پروژه‌ی سوم را خودت بسازی، خطایابی کنی، کدت را در Git نگه داری و مستندات بخوانی.`,
    `⏳ زمان تقریبی: حدود ${months.toLocaleString("fa-IR")} تا ${Math.round(months * 1.5).toLocaleString("fa-IR")} ماه. این فقط تخمین است و تضمین استخدام نیست.`,
    `💼 کاربرد و شغل: ${t.jobs}\n${GOAL_TIPS[get("goal").value]}`,
    `⚠️ اشتباه رایج: ${t.mistake}`,
    ...(notes.length ? [`📌 نکته برای شرایط تو:\n${notes.join("\n")}`] : []),
    `🚀 اولین قدم امروز: درس اول «${t.steps[0]}» را ببین و یک مثال خودت بنویس.`,
    `📚 منابع: ${t.links}`,
  ].join("\n\n");
}
 
function ask() {
  keys.replaceChildren();
  const id = nextId();
  if (!id) {
    const box = say("bot", report());
    chat.scrollTop = box.offsetTop - 8;
  } else {
    const [text, options] = question(id);
    say("bot", text);
    for (const option of options) {
      button(option.label, () => {
        answers.push({ id, value: option.value, label: option.label });
        save();
        say("user", option.label);
        ask();
      });
    }
  }
  if (answers.length) {
    button("↩️ مرحله‌ی قبل", () => { answers.pop(); save(); ask(); });
    button("🔄 از اول", () => { answers = []; save(); ask(); });
  }
  button("✖️ خروج از مشاوره", close);
}
 
function open() { mainKeys.hidden = true; keys.hidden = false; ask(); }
function close() { keys.hidden = true; mainKeys.hidden = false; say("bot", "هر وقت خواستی ادامه می‌دهیم."); }
 
// دکمه‌ی سوم ربات (از کجا شروع کنم؟) مشاوره را باز می‌کند
mainKeys.addEventListener("click", (e) => {
  if (e.target !== mainKeys.children[2]) return;
  e.stopPropagation();
  say("user", e.target.textContent);
  open();
}, true);
$("#tg-new").addEventListener("click", () => { keys.hidden = true; mainKeys.hidden = false; });