function darkMode() {
  var element = document.body;
  element.classList.toggle("darkmode");
  document.body.classList.toggle("dark-mode");
  const isDark = document.body.classList.contains("dark-mode");
  localStorage.setItem("theme", isDark ? "dark" : "light");
}

const savedTheme = localStorage.getItem("theme");
if (savedTheme === "dark") {
  document.body.classList.add("darkmode");
}

const menuToggle = document.querySelector(".menu-toggle");
const siteNavigation = document.getElementById("site-navigation");

if (menuToggle && siteNavigation) {
  const closeMenu = function() {
    menuToggle.classList.remove("is-open");
    siteNavigation.classList.remove("is-open");
  };

  menuToggle.addEventListener("click", function() {
    const isOpen = menuToggle.classList.toggle("is-open");
    siteNavigation.classList.toggle("is-open", isOpen);
  });

  siteNavigation.addEventListener("click", function(event) {
    if (event.target.closest("a")) {
      closeMenu();
    }
  });

  document.addEventListener("keydown", function(event) {
    if (event.key === "Escape" && menuToggle.classList.contains("is-open")) {
      closeMenu();
      menuToggle.focus();
    }
  });
}