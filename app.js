// Data & helpers
const proteinItems = [
  { label: "370 גרם חזה/פילה עוף/פסטרמה 3%", protein: 100, img: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?q=80&w=1200&auto=format&fit=crop", },
  { label: "260 גרם בשר שמן (קציצות/סינטה/פילה בקר/פרגית)", protein: 75, img: "https://images.unsplash.com/photo-1553163147-622ab57be1c7?q=80&w=1200&auto=format&fit=crop", },
  { label: "370 גרם צפתית/בולגרית/פטה 5% (16 חלבון ל-100ג׳)", protein: 59, img: "https://images.unsplash.com/photo-1546549039-49f4f6dfa6de?q=80&w=1200&auto=format&fit=crop", },
  { label: "520 גרם קוטג׳ 5%", protein: 60, img: "https://images.unsplash.com/photo-1604908177079-909e25f54d04?q=80&w=1200&auto=format&fit=crop", },
  { label: "610 גרם קוטג׳ 3%", protein: 60, img: "https://images.unsplash.com/photo-1528669826296-6d9d5e16b117?q=80&w=1200&auto=format&fit=crop", },
  { label: "350 גרם טופו (16 חלבון ל-100ג׳)", protein: 56, img: "https://images.unsplash.com/photo-1604908554049-1e4e6e8a8741?q=80&w=1200&auto=format&fit=crop", },
  { label: "9 פרוסות גבינת עמק 9%", protein: 54, img: "https://images.unsplash.com/photo-1604908553539-5cd4e965221f?q=80&w=1200&auto=format&fit=crop", },
  { label: "9 ביצים (חצי צהובים)", protein: 63, img: "https://images.unsplash.com/photo-1515543237350-b3eea1ec8082?q=80&w=1200&auto=format&fit=crop", },
  { label: "450 גרם סייטן ללא רוטב", protein: 90, img: "https://images.unsplash.com/photo-1603133877120-9ed6d9b9b88e?q=80&w=1200&auto=format&fit=crop", },
];

const dinnerCarbs = [
  { label: "פיתה", carbs: 50 },
  { label: "100 גרם לחם לבן", carbs: 50 },
  { label: "200 גרם אורז לבן (לא בסמטי)", carbs: 56 },
  { label: "150 גרם פתיתים", carbs: 45 },
  { label: "100 גרם פסטה + מעט רוטב עגבניות", carbs: 30 },
  { label: "220 גרם קוסקוס", carbs: 44 },
  { label: "300 גרם תפו״א אפוי", carbs: 60 },
];

const postWorkoutProtein = [
  { label: "400 גרם בשר רזה", protein: 108 },
  { label: "470 גרם סייטן", protein: 94 },
  { label: "370 גרם טופו", protein: 59 },
  { label: "9 פרוסות גבנ\"צ 9%", protein: 54 },
];

const postWorkoutCarb = [
  { label: "5 פיתות", carbs: 250 },
  { label: "500 גרם לחם לבן", carbs: 250 },
  { label: "1 קילו אורז לבן (לא בסמטי)", carbs: 280 },
  { label: "1.5 ק\"ג תפו\"א אפוי", carbs: 300 },
  { label: "5 משולשי פיצה בינוניים", carbs: 180 },
  { label: "דאבל מק-רויאל + 2 פוטטוס ענק", carbs: 170 },
];

// Exercises list with realistic image + video link
const exercises = [
  { group: "חזה", name: "לחיצת חזה במכונה", sets: [10,10,10,10], 
    img: "https://images.unsplash.com/photo-1580261450046-d0a30080dc9b?q=80&w=1200&auto=format&fit=crop",
    video: "https://www.youtube.com/results?search_query=machine+chest+press+proper+form" },
  { group: "גב", name: "פולי עליון – אחיזה צרה (משולש)", sets: [10,10,10,10], 
    img: "https://images.unsplash.com/photo-1517832606299-7ae9b720a186?q=80&w=1200&auto=format&fit=crop",
    video: "https://www.youtube.com/results?search_query=close+grip+lat+pulldown+form" },
  { group: "רגליים", name: "לחיצת רגליים במכונה", sets: [8,8,8], 
    img: "https://images.unsplash.com/photo-1583454110551-21f2fa2f3b40?q=80&w=1200&auto=format&fit=crop",
    video: "https://www.youtube.com/results?search_query=leg+press+proper+form" },
  { group: "כתפיים", name: "הרחקת כתפיים בישיבה עם משקולות", sets: [10,10,10], 
    img: "https://images.unsplash.com/photo-1599058917212-d750089bc07e?q=80&w=1200&auto=format&fit=crop",
    video: "https://www.youtube.com/results?search_query=seated+lateral+raise+form" },
  { group: "יד קדמית", name: "כפיפת מרפקים בישיבה עם משקולות", sets: [8,8,8], 
    img: "https://images.unsplash.com/photo-1571731956672-c37283853a57?q=80&w=1200&auto=format&fit=crop",
    video: "https://www.youtube.com/results?search_query=seated+dumbbell+biceps+curls+form" },
  { group: "יד אחורית", name: "פשיטת מרפקים בפולי עליון עם מוט ישר", sets: [10,10,10], 
    img: "https://images.unsplash.com/photo-1534367610401-9f1e27129f5b?q=80&w=1200&auto=format&fit=crop",
    video: "https://www.youtube.com/results?search_query=cable+triceps+pushdown+straight+bar+form" },
];

// --- State ---
const state = {
  freeCalories: Number(localStorage.getItem("freeCalories") || 0),
  lunchProtein: null,
  lunchVeg: false,
  dinnerProtein: null,
  dinnerCarb: null,
  dinnerVeg: false,
  pwProtein: null,
  pwCarb: null,
  mode: localStorage.getItem("mode") || "starter",
  workout: {}, // per exercise: {doneSets:[...]}
};

// Utils
function el(html) {
  const t = document.createElement("template");
  t.innerHTML = html.trim();
  return t.content.firstElementChild;
}
function ytLink(query) {
  return `https://www.youtube.com/results?search_query=${encodeURIComponent(query)}`;
}
function saveState() { localStorage.setItem("rubiApp", JSON.stringify(state)); }
function loadState() {
  const raw = localStorage.getItem("rubiApp");
  if (raw) Object.assign(state, JSON.parse(raw));
}

// --- Theme toggle ---
const themeToggle = () => {
  const isLight = document.documentElement.classList.toggle("light");
  localStorage.setItem("theme", isLight ? "light" : "dark");
};
document.addEventListener("DOMContentLoaded", () => {
  if (localStorage.getItem("theme") === "light") document.documentElement.classList.add("light");
  document.getElementById("themeToggle").addEventListener("click", themeToggle);
});

// --- Tabs ---
document.querySelectorAll(".tab-btn").forEach(btn => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".tab-btn").forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    document.querySelectorAll(".tab-section").forEach(s => s.classList.add("hidden"));
    document.getElementById(btn.dataset.tab).classList.remove("hidden");
  });
});

// --- Nutrition rendering ---
function renderChoices(containerId, items, key) {
  const box = document.getElementById(containerId);
  box.innerHTML = "";
  items.forEach((it, idx) => {
    const ch = el(`
      <div class="choice">
        <div>
          <div class="font-semibold">${it.label}</div>
          <div class="meta">${it.protein ? `${it.protein}g חלבון` : `${it.carbs}g פחמימה`}</div>
        </div>
        <img alt="preview" src="${it.img || 'https://images.unsplash.com/photo-1514517220036-0332b8f8e943?q=80&w=1200&auto=format&fit=crop'}"/>
        <button class="btn-sm">בחרתי</button>
      </div>
    `);
    ch.querySelector("button").addEventListener("click", () => {
      state[key] = idx;
      saveState();
      summarize();
      [...box.children].forEach(c => c.style.outline = "none");
      ch.style.outline = "2px solid #4f46e5";
    });
    box.appendChild(ch);
  });
  if (state[key] != null && box.children[state[key]]) {
    box.children[state[key]].style.outline = "2px solid #4f46e5";
  }
}

function summarize() {
  let protein = 0, carbs = 0, meals = 0;
  if (state.lunchProtein != null) { protein += proteinItems[state.lunchProtein].protein; meals++; }
  if (state.dinnerProtein != null) { protein += proteinItems[state.dinnerProtein].protein; }
  if (state.dinnerCarb != null) { carbs += dinnerCarbs[state.dinnerCarb].carbs; }
  if (state.dinnerProtein != null || state.dinnerCarb != null) meals++;
  if (state.pwProtein != null && state.pwCarb != null) { protein += postWorkoutProtein[state.pwProtein].protein; carbs += postWorkoutCarb[state.pwCarb].carbs; meals++; }
  document.getElementById("sumProtein").textContent = protein;
  document.getElementById("sumCarb").textContent = carbs;
  document.getElementById("sumMeals").textContent = `${meals}/3`;
  document.getElementById("sumStatus").textContent = meals >= 2 ? "יפה מאוד" : "בדיוק מתחילים";
  document.getElementById("freeCal").textContent = state.freeCalories;
}

function initNutrition() {
  renderChoices("lunchProtein", proteinItems, "lunchProtein");
  renderChoices("dinnerProtein", proteinItems, "dinnerProtein");
  renderChoices("dinnerCarb", dinnerCarbs, "dinnerCarb");
  renderChoices("pwProtein", postWorkoutProtein, "pwProtein");
  renderChoices("pwCarb", postWorkoutCarb, "pwCarb");

  document.getElementById("lunchVeg").checked = !!state.lunchVeg;
  document.getElementById("lunchVeg").addEventListener("change", e => { state.lunchVeg = e.target.checked; saveState(); });

  document.getElementById("dinnerVeg").checked = !!state.dinnerVeg;
  document.getElementById("dinnerVeg").addEventListener("change", e => { state.dinnerVeg = e.target.checked; saveState(); });

  document.getElementById("add150").addEventListener("click", () => {
    state.freeCalories += 150; saveState(); summarize();
  });
  document.getElementById("resetFree").addEventListener("click", () => {
    state.freeCalories = 0; saveState(); summarize();
  });

  document.getElementById("saveDay").addEventListener("click", () => {
    alert("היום נשמר! המשיכי מחר עם צבירת קלוריות חופשיות אם תרצי.");
  });
  document.getElementById("resetDay").addEventListener("click", () => {
    Object.assign(state, {
      ...state, lunchProtein:null, lunchVeg:false, dinnerProtein:null, dinnerCarb:null, dinnerVeg:false, pwProtein:null, pwCarb:null
    });
    saveState();
    initNutrition();
    summarize();
  });

  summarize();
}

// --- Workout rendering ---
function renderExercises() {
  const wrap = document.getElementById("exercises");
  wrap.innerHTML = "";
  const starter = document.getElementById("mode").value === "starter";
  exercises.forEach((ex, i) => {
    const sets = starter ? ex.sets.map((v, idx) => idx % 2 === 0 ? Math.ceil(v/2) : Math.floor(v/2)) : ex.sets;
    const id = `ex-${i}`;
    const vidQuery = ex.name + " technique form";
    const card = el(`
      <div class="exercise">
        <div class="grid grid-cols-3 gap-3 items-center">
          <img class="rounded-lg border border-slate-700 col-span-1" src="${ex.img}" alt="${ex.name}"/>
          <div class="col-span-2">
            <div class="flex items-center justify-between gap-2">
              <h4>${ex.group} • ${ex.name}</h4>
              <div class="chips">
                ${sets.map(s => `<span>${s} חזרות</span>`).join("")}
              </div>
            </div>
            <div class="mt-2 flex gap-2">
              <a href="${ex.video}" target="_blank" class="text-indigo-400">סרטון הסבר</a>
              <a href="${ytLink(vidQuery)}" target="_blank" class="text-indigo-400">עוד סרטונים</a>
            </div>
            <div class="mt-3 flex flex-wrap gap-2" id="${id}-sets"></div>
          </div>
        </div>
      </div>
    `);
    const setWrap = card.querySelector(`#${id}-sets`);
    sets.forEach((reps, si) => {
      const b = el(`<button class="btn-sm" aria-pressed="false">סט ${si+1} ✔︎</button>`);
      b.addEventListener("click", () => {
        const pressed = b.getAttribute("aria-pressed") === "true";
        b.setAttribute("aria-pressed", String(!pressed));
        b.style.background = pressed ? "transparent" : "rgba(99,102,241,.2)";
        state.workout[i] = state.workout[i] || {doneSets:Array(sets.length).fill(false)};
        state.workout[i].doneSets[si] = !pressed;
        saveState();
      });
      if (state.workout[i]?.doneSets?.[si]) {
        b.setAttribute("aria-pressed","true");
        b.style.background = "rgba(99,102,241,.2)";
      }
      setWrap.appendChild(b);
    });
    wrap.appendChild(card);
  });
}

function initWorkout() {
  const modeSel = document.getElementById("mode");
  modeSel.value = state.mode;
  modeSel.addEventListener("change", () => {
    state.mode = modeSel.value; localStorage.setItem("mode", state.mode); renderExercises();
  });
  renderExercises();

  document.querySelectorAll("[data-timer]").forEach(btn => {
    btn.addEventListener("click", () => startTimer(Number(btn.dataset.timer)));
  });
  document.getElementById("saveWorkout").addEventListener("click", () => {
    alert("האימון נשמר! כל הכבוד 💪");
  });
  document.getElementById("resetWorkout").addEventListener("click", () => {
    state.workout = {}; saveState(); renderExercises();
  });
}

// --- Rest timer ---
let timerId=null, remaining=0;
function startTimer(sec) {
  remaining = sec;
  updateTimer();
  if (timerId) clearInterval(timerId);
  timerId = setInterval(() => {
    remaining--;
    updateTimer();
    if (remaining<=0) {
      clearInterval(timerId);
      document.getElementById("timer").classList.add("timer-blink");
      setTimeout(()=>document.getElementById("timer").classList.remove("timer-blink"), 5000);
    }
  }, 1000);
}
function updateTimer() {
  const m = String(Math.floor(remaining/60)).padStart(2,'0');
  const s = String(remaining%60).padStart(2,'0');
  document.getElementById("timer").textContent = `${m}:${s}`;
}

// --- Init ---
loadState();
document.addEventListener("DOMContentLoaded", () => {
  initNutrition();
  initWorkout();
});
