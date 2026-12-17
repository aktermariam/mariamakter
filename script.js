/* =========================================================
   1. YOUR LINKS: paste your real details between the quotes
   ========================================================= */
const LINKS = {
  email: "",      // e.g. "name@example.com"
  facebook: "",   // full URL starting with https://
  linkedin: "",
  instagram: "",
  freelancer: ""
};

/* =========================================================
   2. YOUR PROJECTS: add a block to add a gallery item.
   Put the image file next to index.html and write its name
   in "image". Leave it "" to show a placeholder.
   ========================================================= */
const PROJECTS = [
  { title: "Fashion Sale Post", text: "Demo concept for a seasonal offer announcement.", tag: "Promotion", image: "" },
  { title: "Café Menu Launch", text: "Demo concept for introducing a new menu item.", tag: "Food & drink", image: "" },
  { title: "Skincare Spotlight", text: "Demo concept for a clean product highlight.", tag: "Product", image: "" },
  { title: "Course Admission", text: "Demo concept for an enrolment campaign.", tag: "Education", image: "" },
  { title: "Festival Greeting", text: "Demo concept for a brand's holiday message.", tag: "Greeting", image: "" },
  { title: "Agency Services", text: "Demo concept for presenting a service list.", tag: "Business", image: "" }
];

/* Placeholder gradient colour pairs */
const COLORS = [["#FF4FA3", "#4A1435"], ["#7A2E5D", "#15151D"], ["#FF8CC2", "#8B2C63"],
                ["#3B2350", "#C43C80"], ["#B8306F", "#1F1020"], ["#2A2A3A", "#FF4FA3"]];

document.documentElement.classList.add("js");
const $ = (selector) => document.querySelector(selector);
const $$ = (selector) => document.querySelectorAll(selector);

/* ----- Social and contact links ----- */
const NAMES = { email: "Email", facebook: "Facebook", linkedin: "LinkedIn", instagram: "Instagram", freelancer: "Freelancer Profile" };

function setLink(anchor, key) {
  const value = LINKS[key];
  if (!value) { anchor.title = NAMES[key] + " (link coming soon)"; return; }
  anchor.href = key === "email" ? "mailto:" + value : value;
  if (key !== "email") { anchor.target = "_blank"; anchor.rel = "noopener"; }
}

$$("[data-socials]").forEach((box) => {
  Object.entries(NAMES).forEach(([key, name]) => {
    const a = document.createElement("a");
    a.href = "#contact";
    a.setAttribute("aria-label", name);
    a.innerHTML = `<svg aria-hidden="true"><use href="#${key}"/></svg><span>${name}</span>`;
    setLink(a, key);
    box.append(a);
  });
});
$$("[data-link]").forEach((a) => setLink(a, a.dataset.link));

/* ----- Portfolio gallery and image preview ----- */
const dialog = $("#preview");

PROJECTS.forEach((project, i) => {
  const [a, b] = COLORS[i % COLORS.length];
  const art = project.image
    ? `<img src="${project.image}" alt="${project.title}" loading="lazy">`
    : `<span>${project.title}<br><small>Demo design</small></span>`;
  const artHTML = `<div class="art" style="--a:${a};--b:${b}">${art}</div>`;

  const item = document.createElement("button");
  item.className = "project";
  item.innerHTML = `${artHTML}<small>${project.tag}</small><h3>${project.title}</h3><p>${project.text}</p>`;
  item.addEventListener("click", () => {
    $("#previewArt").innerHTML = artHTML;
    $("#previewTitle").textContent = project.title;
    $("#previewText").textContent = project.text;
    dialog.showModal();
  });
  $("#gallery").append(item);
});

$(".close").addEventListener("click", () => dialog.close());
dialog.addEventListener("click", (e) => { if (e.target === dialog) dialog.close(); });

/* ----- Mobile menu ----- */
const toggle = $(".toggle");
const menu = $("#menu");
const setMenu = (open) => {
  menu.classList.toggle("open", open);
  toggle.setAttribute("aria-expanded", open);
  toggle.textContent = open ? "Close" : "Menu";
};
toggle.addEventListener("click", () => setMenu(!menu.classList.contains("open")));
menu.addEventListener("click", (e) => { if (e.target.matches("a")) setMenu(false); });
document.addEventListener("keydown", (e) => { if (e.key === "Escape") setMenu(false); });

/* ----- Scroll reveal and active menu link ----- */
const reveal = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) { entry.target.classList.add("show"); reveal.unobserve(entry.target); }
  });
}, { rootMargin: "0px 0px -8% 0px" });
$$(".reveal").forEach((el) => reveal.observe(el));

const spy = new IntersectionObserver((entries) => {
  entries.filter((entry) => entry.isIntersecting).forEach((entry) => {
    $$("#menu a").forEach((a) => a.classList.toggle("active", a.hash === "#" + entry.target.id));
  });
}, { rootMargin: "-40% 0px -55% 0px" });
$$("main section").forEach((el) => spy.observe(el));

$("#year").textContent = new Date().getFullYear();
