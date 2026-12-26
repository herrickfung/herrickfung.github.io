// Loaded in the head, so a dark page never flashes light.
// Light by default; dark only if the visitor chose it with the switch.
const root = document.documentElement;
root.dataset.theme = localStorage.getItem("theme") === "dark" ? "dark" : "light";

const toggleTheme = () => {
  const theme = root.dataset.theme === "dark" ? "light" : "dark";
  localStorage.setItem("theme", theme);
  root.classList.add("transition"); // fades the colors (_sass/_themes.scss)
  setTimeout(() => root.classList.remove("transition"), 500);
  root.dataset.theme = theme;
};
