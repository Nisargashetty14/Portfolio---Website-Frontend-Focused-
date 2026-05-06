const body = document.body;
const navToggle = document.querySelector(".nav-toggle");
const navLinks = document.querySelector("[data-nav-links]");
const navItems = document.querySelectorAll(".nav-links a");
const themeToggle = document.querySelector(".theme-toggle");
const swatches = document.querySelectorAll(".swatch");
const fontSizeControl = document.querySelector("[data-font-size]");
const compactControl = document.querySelector("[data-compact-mode]");
const sections = document.querySelectorAll("[data-route]");
const form = document.querySelector(".contact-form");
const year = document.querySelector("[data-year]");
const articleDialog = document.querySelector("[data-article-dialog]");
const articleButtons = document.querySelectorAll("[data-article]");
const closeArticleButton = document.querySelector("[data-close-article]");

const savedTheme = localStorage.getItem("portfolio-theme");
const savedAccent = localStorage.getItem("portfolio-accent");
const savedFontSize = localStorage.getItem("portfolio-font-size");
const savedCompactMode = localStorage.getItem("portfolio-compact");

const articles = {
  responsive: {
    category: "Frontend",
    title: "How I built my responsive portfolio",
    content: `
      <p>This portfolio uses a single HTML page with section links, CSS grid, Flexbox, and media queries. The goal is to keep the code simple while still showing recruiter-friendly polish.</p>
      <ul>
        <li>CSS variables control colors, spacing, and dark mode.</li>
        <li>Media queries switch multi-column layouts into mobile-friendly single columns.</li>
        <li>Intersection Observer powers scroll reveal animations and active menu states.</li>
      </ul>
    `
  },
  spring: {
    category: "Java",
    title: "Getting started with Spring MVC",
    content: `
      <p>Spring MVC separates an application into controller, model, and view layers. This makes Java web projects easier to maintain as they grow.</p>
      <ul>
        <li>Controllers handle routes and form submissions.</li>
        <li>Models represent the data used by the application.</li>
        <li>Views display the final page to the user.</li>
      </ul>
    `
  },
  internship: {
    category: "Career",
    title: "Preparing projects for internships",
    content: `
      <p>A strong internship project should be easy to open, easy to understand, and easy to evaluate. Clear screenshots, working links, and short explanations matter.</p>
      <ul>
        <li>Keep the README updated with stack, features, and run steps.</li>
        <li>Use meaningful project names and concise descriptions.</li>
        <li>Replace placeholders with real GitHub, demo, and contact links before submission.</li>
      </ul>
    `
  }
};

if (savedTheme === "dark") {
  body.classList.add("dark");
}

if (savedAccent) {
  document.documentElement.style.setProperty("--accent", savedAccent);
  document.documentElement.style.setProperty("--accent-strong", savedAccent);
  swatches.forEach((swatch) => {
    swatch.classList.toggle("active", swatch.dataset.accent === savedAccent);
  });
}

if (savedFontSize) {
  document.documentElement.style.setProperty("--base-font-size", `${savedFontSize}px`);
  fontSizeControl.value = savedFontSize;
}

if (savedCompactMode === "true") {
  body.classList.add("compact");
  compactControl.checked = true;
}

year.textContent = new Date().getFullYear();

navToggle.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");
  navToggle.setAttribute("aria-expanded", String(isOpen));
});

navItems.forEach((item) => {
  item.addEventListener("click", () => {
    navLinks.classList.remove("open");
    navToggle.setAttribute("aria-expanded", "false");
  });
});

themeToggle.addEventListener("click", () => {
  body.classList.toggle("dark");
  localStorage.setItem("portfolio-theme", body.classList.contains("dark") ? "dark" : "light");
});

swatches.forEach((swatch) => {
  swatch.addEventListener("click", () => {
    const accent = swatch.dataset.accent;
    document.documentElement.style.setProperty("--accent", accent);
    document.documentElement.style.setProperty("--accent-strong", accent);
    localStorage.setItem("portfolio-accent", accent);
    swatches.forEach((button) => button.classList.remove("active"));
    swatch.classList.add("active");
  });
});

fontSizeControl.addEventListener("input", () => {
  document.documentElement.style.setProperty("--base-font-size", `${fontSizeControl.value}px`);
  localStorage.setItem("portfolio-font-size", fontSizeControl.value);
});

compactControl.addEventListener("change", () => {
  body.classList.toggle("compact", compactControl.checked);
  localStorage.setItem("portfolio-compact", String(compactControl.checked));
});

articleButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const article = articles[button.dataset.article];
    articleDialog.querySelector("[data-article-category]").textContent = article.category;
    articleDialog.querySelector("[data-article-title]").textContent = article.title;
    articleDialog.querySelector("[data-article-content]").innerHTML = article.content;
    articleDialog.showModal();
  });
});

closeArticleButton.addEventListener("click", () => {
  articleDialog.close();
});

const routeObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;

      navItems.forEach((item) => {
        item.classList.toggle("active", item.getAttribute("href") === `#${entry.target.id}`);
      });
    });
  },
  { rootMargin: "-35% 0px -55% 0px" }
);

sections.forEach((section) => routeObserver.observe(section));

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.15 }
);

document.querySelectorAll(".reveal").forEach((element) => revealObserver.observe(element));

function setError(field, message) {
  const wrapper = field.closest("label");
  const error = wrapper.querySelector(".error-message");
  error.textContent = message;
  field.setAttribute("aria-invalid", message ? "true" : "false");
}

function validateForm() {
  const name = form.elements.name;
  const email = form.elements.email;
  const subject = form.elements.subject;
  const message = form.elements.message;
  let isValid = true;

  if (!/^[a-zA-Z ]{2,40}$/.test(name.value.trim())) {
    setError(name, "Use 2-40 letters only.");
    isValid = false;
  } else {
    setError(name, "");
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value.trim())) {
    setError(email, "Please enter a valid email address.");
    isValid = false;
  } else {
    setError(email, "");
  }

  if (!subject.value) {
    setError(subject, "Please choose a subject.");
    isValid = false;
  } else {
    setError(subject, "");
  }

  if (message.value.trim().length < 20) {
    setError(message, "Please write at least 20 characters.");
    isValid = false;
  } else if (message.value.trim().length > 500) {
    setError(message, "Please keep the message under 500 characters.");
    isValid = false;
  } else {
    setError(message, "");
  }

  return isValid;
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const status = form.querySelector(".form-status");

  if (!validateForm()) {
    status.textContent = "";
    return;
  }

  status.textContent = "Thanks! Your message is ready to be sent.";
  form.reset();
  compactControl.checked = body.classList.contains("compact");
});

form.querySelectorAll("input, select, textarea").forEach((field) => {
  field.addEventListener("input", () => {
    validateForm();
    form.querySelector(".form-status").textContent = "";
  });
});
