const menuButton = document.getElementById("menuButton");
const navLinks = document.getElementById("navLinks");
const navOverlay = document.getElementById("navOverlay");
const articleMenuButton = document.getElementById("articleMenuButton");
const articleSubmenu = document.getElementById("articleSubmenu");
const articleMenuGroup = articleMenuButton && articleMenuButton.closest(".nav-article-group");

const setArticleMenuExpanded = (expanded) => {
  if (!articleMenuButton || !articleSubmenu || !articleMenuGroup) return;
  articleMenuButton.setAttribute("aria-expanded", String(expanded));
  articleMenuGroup.classList.toggle("expanded", expanded);
  articleSubmenu.hidden = !expanded;
};

if (menuButton && navLinks) {
  const closeMenu = () => {
    menuButton.setAttribute("aria-expanded", "false");
    navLinks.classList.remove("open");
    if (navOverlay) navOverlay.hidden = true;
    document.body.classList.remove("nav-open");
    setArticleMenuExpanded(false);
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
    setArticleMenuExpanded(!isExpanded);
  });

  articleMenuGroup.addEventListener("pointerleave", () => {
    if (window.matchMedia("(min-width: 651px)").matches) {
      if (articleMenuGroup.contains(document.activeElement)) articleMenuButton.blur();
      setArticleMenuExpanded(false);
    }
  });
}
