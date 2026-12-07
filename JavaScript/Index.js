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

function setCookie(cname, cvalue, exdays) {
    const d = new Date();
    d.setTime(d.getTime() + (exdays * 24 * 60 * 60 * 1000));
    document.cookie = encodeURIComponent(cname) + "=" + encodeURIComponent(cvalue) + "; expires=" + d.toUTCString() + "; path=/";
}

function getCookie(cname) {
    const name = encodeURIComponent(cname) + "=";
    const ca = document.cookie.split(';');
    for (let i = 0; i < ca.length; i++) {
        const c = ca[i].trim();
        if (c.indexOf(name) === 0) {
            return decodeURIComponent(c.substring(name.length));
        }
    }
    return "";
}


function deleteCookie(cname) {
document.cookie = encodeURIComponent(cname) + "=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;";
}

const cookieDialog = document.getElementById("cookie-dialog");
const cookieForm = document.getElementById("cookie-form");
const cookieName = document.getElementById("cookie-name");
const cookieSkip = document.getElementById("cookie-skip");

cookieForm.addEventListener("submit", function(event) {
    event.preventDefault();
    const user = cookieName.value.trim();
    if (!user) {
        cookieName.value = "";
        cookieName.reportValidity();
        return;
    }

    setCookie("username", user, 365);
    console.log("User accepted cookies and entered name: " + user);
    cookieDialog.close();
});

cookieSkip.addEventListener("click", function() {
    console.log("User skipped saving their name.");
    cookieDialog.close();
});

if (!getCookie("username")) {
    cookieDialog.showModal();
}
const image = document.querySelector(".hero-image");
image.addEventListener("mouseenter", function() {
    console.log("Hovering over the image!");
});

const audio = document.querySelector("audio");
audio.addEventListener("playing", function() {
    console.log("Playing audio!");
});

function myFunction() {
  var x = document.getElementById("myLinks");
  if (x.style.display === "block") {
    x.style.display = "none";
  } else {
    x.style.display = "block";
  }
}

function greeting() {
    const heading = document.querySelector(".header-title");
    const hour = new Date().getHours();
    let message;

    if (hour < 12) {
        message = "Good morning!";
    } else if (hour < 18) {
        message = "Good afternoon!";
    } else {
        message = "Good night!";
    }

    heading.textContent = message;
}
greeting();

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
let targetDate = new Date("Dec 18, 2026 12:00:00").getTime();

function formatCountdown(seconds) {
const days = Math.floor(seconds / 86400);
const hours = Math.floor((seconds % 86400) / 3600);
const minutes = Math.floor((seconds % 3600) / 60);
const remainingSeconds = seconds % 60;

return `${days}d ${hours}h ${minutes}m ${remainingSeconds}s`;
}

function startCountdown(elementId, targetDate) {
  let element = document.getElementById(elementId);

  const updateCountdown = function() {
    let seconds = Math.floor((targetDate - new Date().getTime()) / 1000);
    element.textContent = formatCountdown(seconds);
  };

  updateCountdown();
  setInterval(updateCountdown, 1000);
}

startCountdown("countdown-timer", targetDate);
