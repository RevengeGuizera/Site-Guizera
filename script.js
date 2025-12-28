/* Theme (light/dark) with persistence */
const themeKey = "bio_site_theme";

function getSystemTheme() {
  return window.matchMedia &&
    window.matchMedia("(prefers-color-scheme: light)").matches
    ? "light"
    : "dark";
}

function applyTheme(theme) {
  document.documentElement.setAttribute("data-theme", theme);
  const label = document.querySelector("[data-theme-label]");
  if (label) label.textContent = theme === "light" ? "Claro" : "Escuro";
}

function initTheme() {
  const stored = localStorage.getItem(themeKey);
  const theme = stored || getSystemTheme();
  applyTheme(theme);
}

function toggleTheme() {
  const current = document.documentElement.getAttribute("data-theme") || "dark";
  const next = current === "light" ? "dark" : "light";
  localStorage.setItem(themeKey, next);
  applyTheme(next);
}

/* Header elevation on scroll */
function initHeaderElevation() {
  const header = document.querySelector("[data-elevate]");
  if (!header) return;

  const onScroll = () => {
    header.classList.toggle("is-elevated", window.scrollY > 4);
  };
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });
}

/* Mobile menu */
function initMobileMenu() {
  const btn = document.querySelector("[data-nav-toggle]");
  const menu = document.querySelector("[data-nav-menu]");
  if (!btn || !menu) return;

  const close = () => {
    menu.classList.remove("is-open");
    btn.setAttribute("aria-expanded", "false");
  };

  const toggle = () => {
    const isOpen = menu.classList.toggle("is-open");
    btn.setAttribute("aria-expanded", String(isOpen));
  };

  btn.addEventListener("click", toggle);

  // Close when clicking a link
  menu.addEventListener("click", (e) => {
    const target = e.target;
    if (target instanceof HTMLAnchorElement) close();
  });

  // Close when clicking outside
  document.addEventListener("click", (e) => {
    const target = e.target;
    if (!(target instanceof Node)) return;
    if (btn.contains(target) || menu.contains(target)) return;
    close();
  });

  // Close on Escape
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") close();
  });
}

/* Contact form: generates a mailto link (no backend) */
function initContactForm() {
  const form = document.getElementById("form-contato");
  if (!(form instanceof HTMLFormElement)) return;

  const hint = document.getElementById("form-hint");
  const destinationEmail = "henryhomem@outlook.com";

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const data = new FormData(form);
    const nome = String(data.get("nome") || "").trim();
    const email = String(data.get("email") || "").trim();
    const mensagem = String(data.get("mensagem") || "").trim();

    const subject = `Contato pelo site — ${nome || "Sem nome"}`;
    const body = [
      `Nome: ${nome}`,
      `E-mail: ${email}`,
      "",
      mensagem,
      "",
      "—",
      "Mensagem gerada automaticamente pelo site.",
    ].join("\n");

    const mailto = `mailto:${encodeURIComponent(destinationEmail)}?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(body)}`;

    window.location.href = mailto;
    if (hint) hint.textContent = "Abrindo seu aplicativo de e-mail…";
  });
}

/* Footer year + "updated" date + CV download link */
function initDatesAndLinks() {
  const yearEl = document.getElementById("ano");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  const updatedEl = document.getElementById("data-atualizacao");
  if (updatedEl) {
    const now = new Date();
    updatedEl.textContent = now.toLocaleDateString("pt-BR", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  }

  const cv = document.getElementById("baixar-cv");
  if (cv instanceof HTMLAnchorElement) {
    cv.href = "cv.pdf";
  }
}

/* Wire up */
initTheme();
initHeaderElevation();
initMobileMenu();
initContactForm();
initDatesAndLinks();

document.querySelector("[data-theme-toggle]")?.addEventListener("click", toggleTheme);


