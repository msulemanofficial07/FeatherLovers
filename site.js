const menuButton = document.getElementById("menuButton");
const navLinks = document.getElementById("navLinks");
const navOverlay = document.getElementById("navOverlay");
const articleMenuButton = document.getElementById("articleMenuButton");
const articleSubmenu = document.getElementById("articleSubmenu");

if (menuButton && navLinks) {
  const closeMenu = () => {
    menuButton.setAttribute("aria-expanded", "false");
    navLinks.classList.remove("open");
    if (navOverlay) navOverlay.hidden = true;
    document.body.classList.remove("nav-open");
    if (articleMenuButton && articleSubmenu) {
      articleMenuButton.setAttribute("aria-expanded", "false");
      articleMenuButton.closest(".nav-article-group").classList.remove("expanded");
      articleSubmenu.hidden = true;
    }
  };

  menuButton.addEventListener("click", () => {
    const isExpanded = menuButton.getAttribute("aria-expanded") === "true";
    if (isExpanded) {
      closeMenu();
    } else {
      menuButton.setAttribute("aria-expanded", "true");
      navLinks.classList.add("open");
      if (navOverlay) navOverlay.hidden = false;
      document.body.classList.add("nav-open");
    }
  });

  if (navOverlay) navOverlay.addEventListener("click", closeMenu);
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") closeMenu();
  });

  navLinks.addEventListener("click", (event) => {
    if (event.target.closest("a")) closeMenu();
  });
}

if (articleMenuButton && articleSubmenu) {
  articleMenuButton.addEventListener("click", () => {
    const isExpanded = articleMenuButton.getAttribute("aria-expanded") === "true";
    articleMenuButton.setAttribute("aria-expanded", String(!isExpanded));
    articleMenuButton.closest(".nav-article-group").classList.toggle("expanded", !isExpanded);
    articleSubmenu.hidden = isExpanded;
  });
}
