document.addEventListener("DOMContentLoaded", () => {
  const navToggle = document.getElementById("nav-toggle");
  const siteNav = document.getElementById("site-nav");

  navToggle.addEventListener("click", () => {
    siteNav.classList.toggle("active");
    navToggle.classList.toggle("active");

    const expanded = navToggle.getAttribute("aria-expanded") === "true";
    navToggle.setAttribute("aria-expanded", !expanded);
  });

  // Close nav if clicking outside
  document.addEventListener("click", (event) => {
    if (
      siteNav.classList.contains("active") &&
      !siteNav.contains(event.target) &&
      !navToggle.contains(event.target)
    ) {
      siteNav.classList.remove("active");
      navToggle.classList.remove("active");
      navToggle.setAttribute("aria-expanded", false);
    }
  });

  // Close nav on Escape key
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && siteNav.classList.contains("active")) {
      siteNav.classList.remove("active");
      navToggle.classList.remove("active");
      navToggle.setAttribute("aria-expanded", false);
      navToggle.focus();
    }
  });
});
