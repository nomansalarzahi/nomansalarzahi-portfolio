import "./robot.js";
import "./advisor.js";
import "./i18n.js";
import { projects, contacts } from "../data/site.js";
import {
  faInstagram,
  faTelegram,
  faLinkedinIn,
} from "@fortawesome/free-brands-svg-icons";
import { faEnvelope } from "@fortawesome/free-solid-svg-icons";

const $ = (selector) => document.querySelector(selector);
const el = (tag, text = "") =>
  Object.assign(document.createElement(tag), { textContent: text });

// ---------- Views: هر گزینه فقط بخش خودش را نشان می‌دهد ----------
const views = {
  home: ["#home"],
  about: ["#about", ".focus", ".vision"],
  journey: ["#journey"],
  projects: ["#projects"],
  thoughts: ["#thoughts"],
  contact: ["#contact"],
  section:["#thoughts"]

};
const sections = document.querySelectorAll("main > section");

function showView(moveFocus) {
  const name = location.hash.slice(1) || "home";
  if (!views[name]) return;
  const active = views[name].map($);

  sections.forEach((s) => (s.style.display = active.includes(s) ? "" : "none"));
  $(".footer").style.display = name === "home" ? "none" : "";
  document.body.classList.toggle("inner", name !== "home");

  document.querySelectorAll(".topbar nav a").forEach((a) => {
    if (a.hash === `#${name}`) a.setAttribute("aria-current", "page");
    else a.removeAttribute("aria-current");
  });

  window.scrollTo({ top: 0, behavior: "instant" });
  if (moveFocus) {
    active[0].tabIndex = -1;
    active[0].focus({ preventScroll: true });
  }
}
window.addEventListener("hashchange", () => showView(true));
showView(false);

// ---------- Projects ----------
if (projects.length) {
  $("#project-list").replaceChildren(
    ...projects.map(({ title, text, url }) => {
      const item = el("article");
      item.className = "project";
      item.append(el("h3", title), el("p", text));
      if (url)
        item.append(Object.assign(el("a", "مشاهده‌ی پروژه"), { href: url }));
      return item;
    }),
  );
}

// ---------- Contacts ----------
const icons = {
  email: faEnvelope,
  instagram: faInstagram,
  telegram: faTelegram,
  linkedin: faLinkedinIn,
};

function makeIcon(name) {
  const [width, height, , , path] = icons[name].icon;
  const ns = "http://www.w3.org/2000/svg";
  const svg = document.createElementNS(ns, "svg");
  svg.setAttribute("viewBox", `0 0 ${width} ${height}`);
  svg.setAttribute("aria-hidden", "true");
  const shape = document.createElementNS(ns, "path");
  shape.setAttribute("d", path);
  svg.append(shape);
  return svg;
}

$("#contact-list").replaceChildren(
  ...contacts.map(({ label, icon, handle, url }) => {
    const row = el(url ? "a" : "div");
    row.className = "contact__link";
    const value = el("span", handle || "به‌زودی");
    value.dir = "auto";
    row.append(makeIcon(icon), el("strong", label), value);
    if (url) {
      row.href = url;
      if (url.startsWith("http"))
        Object.assign(row, { target: "_blank", rel: "noopener" });
    }
    const item = el("li");
    item.append(row);
    return item;
  }),
);

// ---------- Parallax: فقط با موس ----------
const hero = $("#home");
const bg = $("#hero-bg");
const allowMotion = matchMedia(
  "(pointer: fine) and (prefers-reduced-motion: no-preference)",
);

hero.addEventListener("pointermove", (e) => {
  if (!allowMotion.matches) return;
  bg.style.setProperty("--mx", `${(0.5 - e.clientX / innerWidth) * 24}px`);
  bg.style.setProperty("--my", `${(0.5 - e.clientY / innerHeight) * 16}px`);
});
// ---------- Mobile menu ----------
const topbar = $(".topbar");
const menu = Object.assign(el("button"), { type: "button", className: "menu-btn" });
menu.setAttribute("aria-label", "منوی اصلی");
menu.setAttribute("aria-expanded", "false");
menu.append(el("span"));
$(".topbar nav").before(menu);

function setMenu(open) {
  topbar.classList.toggle("open", open);
  menu.setAttribute("aria-expanded", open);
}
menu.addEventListener("click", () => setMenu(!topbar.classList.contains("open")));
$(".topbar nav").addEventListener("click", () => setMenu(false));
window.addEventListener("hashchange", () => setMenu(false));
window.addEventListener("keydown", (e) => e.key === "Escape" && setMenu(false));