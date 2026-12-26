document.querySelector("#light-toggle").addEventListener("click", toggleTheme);

// Phone menu: the button opens and closes it, and choosing a section closes it
const menu = document.querySelector("#navbarNav");
const menuButton = document.querySelector(".navbar-toggler");
const setMenu = (open) => {
  menu.classList.toggle("show", open);
  menuButton.classList.toggle("collapsed", !open);
  menuButton.setAttribute("aria-expanded", open);
};
menuButton.addEventListener("click", () => setMenu(!menu.classList.contains("show")));
menu.addEventListener("click", (event) => event.target.closest("a") && setMenu(false));

// "and N more authors": a click types out the names, another click puts the short text back
document.querySelectorAll(".more-authors").forEach((element) => {
  const short = element.textContent;
  let open = false;
  let timer;
  element.addEventListener("click", () => {
    open = !open;
    element.title = "";
    const text = open ? element.dataset.names : short;
    let length = 0;
    clearInterval(timer);
    timer = setInterval(() => {
      element.textContent = text.slice(0, ++length);
      if (length >= text.length) clearInterval(timer);
    }, 10);
  });
});
