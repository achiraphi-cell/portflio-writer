const themeToggleButton = document.getElementById("theme-toggle");
const rootElement = document.documentElement;

// แก้ไขข้อความบนปุ่มสลับโหมดสว่าง/มืดได้ที่นี่
const LIGHT_LABEL = "โหมดมืด";
const DARK_LABEL = "โหมดสว่าง";

function updateThemeButton(currentTheme) {
  if (!themeToggleButton) return;
  const isDark = currentTheme === "dark";
  themeToggleButton.textContent = isDark ? DARK_LABEL : LIGHT_LABEL;
  themeToggleButton.setAttribute("aria-pressed", String(isDark));
}

if (themeToggleButton) {
  updateThemeButton(rootElement.getAttribute("data-bs-theme") || "light");

  themeToggleButton.addEventListener("click", () => {
    const currentTheme = rootElement.getAttribute("data-bs-theme");
    const nextTheme = currentTheme === "dark" ? "light" : "dark";
    rootElement.setAttribute("data-bs-theme", nextTheme);
    updateThemeButton(nextTheme);
  });
}
