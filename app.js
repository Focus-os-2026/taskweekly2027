const pages = {
  weekly: {
    title: "Task Weekly",
    eyebrow: "WORKSPACE",
    panelEyebrow: "WEEKLY OVERVIEW",
    panelTitle: "Weekly task board",
    emptyTitle: "ยังไม่มีข้อมูลงาน",
    emptyCopy: "พื้นที่นี้เว้นว่างไว้สำหรับเชื่อมต่อ Google Sheets ในขั้นตอนถัดไป",
    greeting: "เริ่มต้นสัปดาห์อย่างสบายใจ"
  },
  "my-tasks": {
    title: "My Tasks",
    eyebrow: "WORKSPACE",
    panelEyebrow: "PERSONAL OVERVIEW",
    panelTitle: "My tasks",
    emptyTitle: "ยังไม่มีข้อมูลงานส่วนตัว",
    emptyCopy: "เมื่อเชื่อมต่อข้อมูลแล้ว รายการงานของคุณจะแสดงที่นี่",
    greeting: "พื้นที่งานของคุณ"
  },
  projects: {
    title: "Projects",
    eyebrow: "WORKSPACE",
    panelEyebrow: "PROJECT OVERVIEW",
    panelTitle: "Projects",
    emptyTitle: "ยังไม่มีข้อมูลโปรเจกต์",
    emptyCopy: "รายการโปรเจกต์จะแสดงที่นี่หลังจากเชื่อมต่อ Google Sheets",
    greeting: "ภาพรวมโปรเจกต์"
  },
  timeline: {
    title: "Master Timeline",
    eyebrow: "OVERVIEW",
    panelEyebrow: "MASTER TIMELINE",
    panelTitle: "Timeline",
    emptyTitle: "ยังไม่มีข้อมูล Timeline",
    emptyCopy: "ไทม์ไลน์จะพร้อมใช้งานหลังจากเชื่อมต่อข้อมูล",
    greeting: "มองเห็นภาพรวมได้ในที่เดียว"
  },
  calendar: {
    title: "Master Calendar",
    eyebrow: "OVERVIEW",
    panelEyebrow: "MASTER CALENDAR",
    panelTitle: "Calendar",
    emptyTitle: "ยังไม่มีข้อมูลปฏิทิน",
    emptyCopy: "กำหนดการจะปรากฏที่นี่เมื่อมีการเชื่อมต่อข้อมูล",
    greeting: "จัดการเวลาอย่างเป็นระบบ"
  },
  "time-off": {
    title: "วันลา/วันหยุด",
    eyebrow: "OVERVIEW",
    panelEyebrow: "TIME OFF",
    panelTitle: "วันลาและวันหยุด",
    emptyTitle: "ยังไม่มีข้อมูลวันลา",
    emptyCopy: "ปฏิทินวันลาและวันหยุดจะแสดงที่นี่หลังเชื่อมต่อข้อมูล",
    greeting: "วางแผนวันพักผ่อน"
  },
  settings: {
    title: "Settings",
    eyebrow: "MANAGE",
    panelEyebrow: "PREFERENCES",
    panelTitle: "Settings",
    emptyTitle: "ยังไม่มีการตั้งค่า",
    emptyCopy: "นี่เป็นเพียงหน้าตัวอย่าง ยังไม่มีการเชื่อมต่อหรือบันทึกข้อมูลใด ๆ",
    greeting: "ตั้งค่าพื้นที่ทำงานของคุณ"
  }
};

const appFrame = document.getElementById("appFrame");
const navToggle = document.getElementById("navToggle");
const weeklyTabs = document.getElementById("weeklyTabs");

function showPage(viewName) {
  const page = pages[viewName];
  if (!page) return;

  document.querySelectorAll("[data-view]").forEach((button) => {
    const active = button.dataset.view === viewName;
    button.classList.toggle("active", active);
    if (active) button.setAttribute("aria-current", "page");
    else button.removeAttribute("aria-current");
  });

  document.getElementById("pageTitle").textContent = page.title;
  document.getElementById("sectionTitle").textContent = page.title;
  document.getElementById("sectionEyebrow").textContent = page.eyebrow;
  document.getElementById("panelEyebrow").textContent = page.panelEyebrow;
  document.getElementById("panelTitle").textContent = page.panelTitle;
  document.getElementById("emptyTitle").textContent = page.emptyTitle;
  document.getElementById("emptyCopy").textContent = page.emptyCopy;
  document.getElementById("greetingTitle").textContent = page.greeting;
  document.title = `FocusOS · ${page.title}`;
  weeklyTabs.hidden = viewName !== "weekly";
  if (viewName === "weekly") showWeeklyTab("overview");
}

function showWeeklyTab(tabName) {
  document.querySelectorAll("[data-week-tab]").forEach((button) => {
    const active = button.dataset.weekTab === tabName;
    button.classList.toggle("active", active);
    button.setAttribute("aria-pressed", String(active));
  });

  const kanban = tabName === "kanban";
  document.getElementById("panelEyebrow").textContent = kanban ? "WEEKLY KANBAN" : "WEEKLY OVERVIEW";
  document.getElementById("panelTitle").textContent = kanban ? "Weekly Kanban" : "Weekly task board";
  document.getElementById("emptyTitle").textContent = kanban ? "ยังไม่มีข้อมูลงานใน Kanban" : "ยังไม่มีข้อมูลงาน";
}

document.querySelectorAll("[data-view]").forEach((button) => {
  button.addEventListener("click", () => showPage(button.dataset.view));
});

document.querySelectorAll("[data-week-tab]").forEach((button) => {
  button.addEventListener("click", () => showWeeklyTab(button.dataset.weekTab));
});

navToggle.addEventListener("click", () => {
  const collapsed = appFrame.classList.toggle("nav-collapsed");
  navToggle.setAttribute("aria-expanded", String(!collapsed));
  navToggle.setAttribute("aria-label", collapsed ? "ขยายเมนู" : "ย่อเมนู");
  navToggle.title = collapsed ? "ขยายเมนู" : "ย่อเมนู";
});

const wallpaperSelect = document.getElementById("wallpaperSelect");
const wallpapers = new Map([
  ["soft", "assets/focusos-soft-blue.png"],
  ["sky", "assets/backgrounds/sky.webp"],
  ["bright", "assets/backgrounds/bright.webp"],
  ["dark", "assets/backgrounds/dark.webp"],
  ["cloud", "assets/backgrounds/cloud.webp"],
  ["white", "assets/backgrounds/white.webp"]
]);
const wallpaperStorageKey = "taskweekly2027-wallpaper";

function applyWallpaper(choice) {
  const selected = wallpapers.has(choice) ? choice : "soft";
  const url = new URL(wallpapers.get(selected), document.baseURI);
  document.documentElement.style.setProperty("--wallpaper", `url("${url.href}")`);
  wallpaperSelect.value = selected;
}

let savedWallpaper;
try {
  savedWallpaper = localStorage.getItem(wallpaperStorageKey);
} catch {
  // Wallpaper selection still works without browser storage.
}
applyWallpaper(savedWallpaper);
wallpaperSelect.addEventListener("change", () => {
  applyWallpaper(wallpaperSelect.value);
  try {
    localStorage.setItem(wallpaperStorageKey, wallpaperSelect.value);
  } catch {
    // Keep the selected wallpaper for this page.
  }
});
