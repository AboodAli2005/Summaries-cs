// بيانات التلخيصات
const summaries = [
  { title: "تلخيص شابتر 1", description: "بروتوكولات الشبكات", subject: "شبكات الحاسوب", file:"/files1/شبكات/__تلخيص_شابتر_رقم_1_مساق_شبكات_الحاسوب__ (1).pdf" },
  { title: "تلخيص شابتر 2", description: "الشبكات المحلية", subject: "شبكات الحاسوب", file: "/files1/شبكات/تلخيص_شابتر_2_مساق_شبكات_الحاسوب_ (1).pdf"},
  { title: "تلخيص محاضرة11", description: "الشبكات ", subject: "شبكات الحاسوب", file: "/ files1 / شبكات / تلخيص_محاضرة_رقم_11_مساق_شبكات_الحاسوب_.pdf" },
  { title: "تلخيص محاضرة12", description: "الشبكات ", subject: "شبكات الحاسوب", file: "/files1/شبكات/تلخيص_محاضرة_رقم_12_شبكات_الحاسوب_ (1).pdf " },
  { title: "تلخيص انظمة التشغيل شابتر 1 ", description: "انظمة التشغيل ", subject: "انظمة", file: "/files1/انظمة التشغيل/Os Review Summary ch1 (1).pdf" },
  { title: "تلخيص انظمة التشغيل شابتر 3", description: "انظمة التشغيل ", subject: "انظمة", file: "/files1/انظمة التشغيل/OS review summary ch3 (1) (1).pdf" },
  { title: "تلخيص نظرية الاتمتة ", description: "نطرية الاتمتة", subject: "اتمتة", file: "/files1/اتمتة/__تلخيص  أتمتة _.pdf" },
  { title: "تلخيص تراكيب منفصلة 1 ", description: "تراكيب منفصلة", subject: "ترايب منفصلة", file: "/files1/تراكيب منفصلة/___تلخيص تراكيب منفصلة First Chapter_.pdf" },
  { title: "تصميم المنطق الرقمي شابتر 1 ", description: "تصميم المنطق الرقمي", subject: "تصميم", file: "/files1/تصميم منطق/Compressed __منطق رقمي _شابتر 1_.pdf" },
  { title: "تصميم المنطق الرقمي شابتر 2", description: "تصميم المنطق الرقمي", subject: "تصميم", file: "/files1/تصميم منطق/Compressed __منطق رقمي شابتر ـ2ـ_.pdf" },
  { title: "برمجة حاسوب2 شبابتر 1", description: "OOP", subject: "جافا", file: "/files1/جافا/Compressed __جافا 2 'شابتر 1'_.pdf" },
  { title: "برمجة حاسوب2 شبابتر 2", description: "OOP", subject: "جافا", file: "/files1/جافا/__جافا 2 شابتر 10,11_.pdf" },
  { title: "مقدمة في هندسة البرمجيات شابتر 1", description: "مقدمة في هندسة ابرمجيات", subject: "برجيات", file: "/files1/مقدمة في هندسة/__مقدمة في هندسة البرمجيات CH1_.pdf" },
  { title: "مقدمة في هندسة البرمجيات شابتر 2", description: "مقدمة في هندسة ابرمجيات", subject: "برجيات", file: "/files1/مقدمة في هندسة/مقدمة في هندسة البرمجيات شابتر 2.pdf" },
  { title: "تراكيب البيانات شابتر 1,2,3", description: "تراكيب البيانات", subject: "ترايب البيانات", file: "/files1/تراكيب البيانات/__تلخيص تراكيب بيانات 1,2,3_.pdf" },
  { title: "تراكيب البيانات شابتر 4", description: "تراكيب البيانات", subject: "ترايب البيانات", file: "/files1/تراكيب البيانات/__تلخيص تراكيب بيانات Chapter 4_.pdf" },
  { title: "تراكيب البيانات شابتر 5", description: "تراكيب البيانات", subject: "ترايب البيانات", file: "/files1/تراكيب البيانات/__تلخيص تراكيب بيانات Chapter 5_.pdf" }, 
];

const summariesList = document.getElementById("summariesList");
const searchInput = document.getElementById("searchInput");
const filterSelect = document.getElementById("filterSelect");
const clearSearch = document.getElementById("clearSearch");

// دالة عرض الكروت
function displaySummaries() {
  const query = searchInput.value.toLowerCase();
  const filter = filterSelect.value;

  summariesList.innerHTML = "";

  const filtered = summaries
    .filter((s) => filter === "all" || s.subject === filter)
    .filter(
      (s) =>
        s.title.toLowerCase().includes(query) ||
        s.description.toLowerCase().includes(query)
    );

  if (filtered.length === 0) {
    summariesList.innerHTML = `<p style="grid-column: 1/-1; text-align: center; padding: 20px;">لا توجد نتائج مطابقة لبحثك.</p>`;
    return;
  }

  filtered.forEach((s) => {
    const card = document.createElement("div");
    card.className = "card";

    card.innerHTML = `
      <div class="card-info">
        <div class="card-thumb">${s.subject.slice(0, 2).toUpperCase()}</div>
        <div class="card-meta">
          <h3>${s.title}</h3>
          <p>${s.description} <br> <span class="tag">${s.subject}</span></p>
        </div>
      </div>
      <a class="download-btn" href="${s.file}" target="_blank">
        <i class="fa-solid fa-download"></i> تحميل التلخيص
      </a>
    `;
    summariesList.appendChild(card);
  });
}

// الأحداث
searchInput.addEventListener("input", () => {
  clearSearch.style.display = searchInput.value ? "block" : "none";
  displaySummaries();
});

clearSearch.addEventListener("click", () => {
  searchInput.value = "";
  clearSearch.style.display = "none";
  displaySummaries();
});

filterSelect.addEventListener("change", displaySummaries);

// إدارة الوضع الداكن (Dark Mode)
const themeToggle = document.getElementById("themeToggle");
const themeIcon = document.getElementById("themeIcon");
const themeText = document.getElementById("themeText");

function applyTheme(theme) {
  document.documentElement.setAttribute("data-theme", theme);
  themeIcon.className =
    theme === "dark" ? "fa-solid fa-sun" : "fa-solid fa-moon";
  themeText.textContent = theme === "dark" ? "وضع فاتح" : "وضع داكن";
}

const savedTheme =
  localStorage.getItem("theme") ||
  (window.matchMedia("(prefers-color-scheme: dark)").matches
    ? "dark"
    : "light");

applyTheme(savedTheme);

themeToggle.addEventListener("click", () => {
  const current = document.documentElement.getAttribute("data-theme");
  const next = current === "dark" ? "light" : "dark";
  applyTheme(next);
  localStorage.setItem("theme", next);
});

// التشغيل الأولي
displaySummaries();
