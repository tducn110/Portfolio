const { site, skills, steps, education, experience, categories, works, icons } = portfolio;
const $ = (selector, root = document) => root.querySelector(selector);
const all = (selector, root = document) => [...root.querySelectorAll(selector)];
const number = n => String(n).padStart(2, "0");

function element(tag, text = "", className = "") {
  const node = document.createElement(tag);
  node.textContent = text;
  node.className = className;
  return node;
}

function icon(name) {
  const span = element("span");
  span.innerHTML = icons[name];
  return span;
}

for (const el of all("[data-icon]")) el.innerHTML = icons[el.dataset.icon];
for (const el of all("[data-cv]")) {
  el.href = site.cv;
  el.target = "_blank";
  el.rel = "noreferrer";
}
for (const el of all("[data-total]")) el.textContent = works.length;

const clock = new Intl.DateTimeFormat("en-GB", {
  timeZone: "Asia/Ho_Chi_Minh", hour: "2-digit", minute: "2-digit", second: "2-digit",
});
const tick = () => $("time").textContent = clock.format(new Date());
tick();
setInterval(tick, 1000);

// Illustration only; the measured latencies are in the research notes.
for (let i = 0; i < 86; i++) {
  const bar = element("i");
  const x = i / 85;
  bar.style.height = `${3 + 88 * Math.sin(x * Math.PI) * (.2 + .8 * Math.cos(11 * x) ** 2) * (.6 + .4 * Math.cos(32 * x) ** 2)}%`;
  bar.style.animationDelay = `${i * -32}ms`;
  $(".wave").append(bar);
}

function list(items) {
  const ul = element("ul");
  ul.append(...items.map(item => element("li", item)));
  return ul;
}

function disclosure(title, open = false) {
  const details = element("details");
  const summary = element("summary", title);
  summary.append(icon("Plus"));
  details.open = open;
  details.append(summary);
  return details;
}

$(".tools").textContent = portfolio.tools;
steps.forEach(({ title, proof, points }, index) => {
  const step = disclosure(title, index === 0);
  step.name = "process";
  step.setAttribute("data-enter", "");
  const example = element("p");
  example.append(element("strong", proof.work), ` ${proof.text}`);
  step.append(example, list(points));
  $(".steps").append(step);
});
experience.forEach(({ org, role, period, points }, index) => {
  const job = disclosure(org, index === 0);
  job.append(list(points));
  $(".jobs").append(element("p", `${role} \u00b7 ${period}`), job);
});
$(".education").append(
  element("h4", education.degree),
  element("p", `${education.school} \u00b7 ${education.period}`),
  list(education.facts),
);
for (const group of skills) {
  $("#skills").append(element("h4", group.label), element("p", group.items.join(" \u00b7 ")));
}

const menu = $(".menu");
const nav = $("#nav");
function setMenu(open) {
  menu.setAttribute("aria-expanded", open);
  menu.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  menu.innerHTML = icons[open ? "X" : "Menu"];
}
menu.onclick = () => setMenu(menu.getAttribute("aria-expanded") !== "true");
function dismissMenu(event) {
  if (menu.getAttribute("aria-expanded") === "true" && !menu.contains(event.target) && !nav.contains(event.target)) setMenu(false);
}
nav.onclick = () => setMenu(false);
// Keep the menu backdrop in place through pointerup so taps cannot open a project behind it.
document.addEventListener("click", dismissMenu, true);
document.addEventListener("focusin", dismissMenu);
document.addEventListener("keydown", e => {
  if (e.key === "Escape" && menu.getAttribute("aria-expanded") === "true") {
    setMenu(false);
    menu.focus();
  }
});
const desktop = matchMedia("(min-width: 1100px)");
desktop.onchange = () => setMenu(false);

const sections = all("#nav a[href^='#']").map(link => ({ link, section: $(link.hash) }));
const header = $(".masthead");
const progress = $(".progress");
const hire = $(".hire");
const keepClear = all(".hero-layout > *, .proof, .section-head, .project h3, .project p, .scope, .all-row, .process .split > *, #about .split, #contact");
function roomForHire() {
  if (desktop.matches || scrollY <= 120) return false;
  const pill = hire.getBoundingClientRect();
  return !keepClear.some(el => {
    const { top, bottom, right } = el.getBoundingClientRect();
    return right > pill.left && top < pill.bottom + 8 && bottom > pill.top - 8;
  });
}

function trackScroll() {
  const max = document.documentElement.scrollHeight - innerHeight;
  const ratio = max > 0 ? Math.min(1, Math.max(0, scrollY / max)) : 0;
  const active = ratio >= .999 ? sections.at(-1) :
    sections.findLast(({ section }) => section.getBoundingClientRect().top <= innerHeight / 3) ?? sections[0];
  header.classList.toggle("show-hire", active.section.id !== "contact" && roomForHire());
  if (!active.link.hasAttribute("aria-current")) {
    $("#nav [aria-current]")?.removeAttribute("aria-current");
    active.link.setAttribute("aria-current", "location");
  }
  progress.style.transform = `scaleX(${ratio})`;
}
addEventListener("scroll", trackScroll, { passive: true });
addEventListener("resize", trackScroll);
new ResizeObserver(trackScroll).observe(document.body);
trackScroll();

const motion = $(".motion");
const reduced = matchMedia("(prefers-reduced-motion: reduce)");
function setMotion(enabled) {
  document.documentElement.classList.toggle("still", !enabled);
  motion.setAttribute("aria-pressed", enabled);
  motion.title = enabled ? "Turn off animations" : "Turn on animations";
  motion.innerHTML = enabled ? icons.Pause : icons.Play;
}
setMotion(!reduced.matches);
reduced.onchange = () => setMotion(!reduced.matches);
motion.onclick = () => setMotion(motion.getAttribute("aria-pressed") === "false");

const reveal = new IntersectionObserver(entries => {
  let stagger = 0;
  for (const entry of entries) {
    if (!entry.isIntersecting) continue;
    entry.target.style.setProperty("--delay", `${Math.min(stagger++, 3) * 75}ms`);
    entry.target.classList.add("entered");
    reveal.unobserve(entry.target);
  }
}, { rootMargin: "0px 0px -4% 0px" });
for (const el of all("[data-enter]")) reveal.observe(el);

const story = $("#story");
const archive = $("#archive");
const projects = all(".project");
const projectByName = new Map(projects.map(card => [$("h3", card).textContent.trim(), card]));

function resources(work) {
  const links = element("div", "", "links");
  for (const [label, href] of [[work.liveLabel ?? "Live", work.live], ["Source", work.source]]) {
    if (!href) continue;
    const a = element("a", label);
    a.href = href;
    a.target = "_blank";
    a.rel = "noreferrer";
    a.setAttribute("aria-label", `${work.name}, ${label}`);
    a.append(icon("ArrowUpRight"));
    links.append(a);
  }
  if (work.private) links.append(element("span", "Private repo"));
  return links;
}

function showProject(card) {
  const index = projects.indexOf(card);
  const name = $("h3", card).textContent.trim();
  const work = works.find(w => w.name === name);
  const content = $("template", card).content.cloneNode(true);
  const links = resources(work);
  for (const a of all("a", content)) {
    a.target = "_blank";
    a.rel = "noreferrer";
    a.append(icon("ArrowUpRight"));
    links.append(a);
  }
  const period = ["expiry", "cineverse", "ecdr"].includes(card.id) ? "Started Oct 2026" : work.period;
  $(".dialog-head .mono", story).textContent = `Project notes / ${number(index + 1)} of ${number(projects.length)}`;
  $("#story-title").textContent = name;
  $(".byline", story).textContent = `${work.role} \u00b7 ${period}`;
  $(".stack", story).textContent = work.stack.join(" / ");
  $(".illustration", story).replaceChildren($(".poster", card).cloneNode(true));
  $(".notes", story).replaceChildren(content);
  $(".resources", story).replaceChildren(links);
  $(".next", story).onclick = () => showProject(projects[(index + 1) % projects.length]);
  if (!story.open) story.showModal();
  $(".story-scroll").scrollTop = 0;
  $(".close", story).focus({ preventScroll: true });
}

const search = $("input", archive);
const filters = $(".filters", archive);
const results = $(".results", archive);
const normalize = value => value.toLowerCase().normalize("NFD").replace(/\p{M}/gu, "").replaceAll("\u0111", "d");
const rows = works.map((work, i) => {
  const item = element("li");
  const project = projectByName.get(work.name);
  const info = element("div");
  const title = element(project ? "button" : "strong", work.name);
  if (project) {
    title.dataset.case = project.id;
    title.append(icon("ArrowUpRight"));
  }
  const label = work.role && !project ? `${work.role} \u00b7 ${work.type}` : work.type;
  info.append(title, element("p", label));
  const group = categories.find(c => c.id === work.category).label;
  item.append(element("span", number(i + 1), "mono"), info, element("span", group, "group"), resources(work));
  $("ol", results).append(item);
  return { item, category: work.category, text: normalize([work.name, work.type, work.role, group, ...work.stack ?? []].join(" ")) };
});

function filterRows() {
  const category = $("[aria-pressed=true]", filters).value;
  const query = normalize(search.value.trim());
  let count = 0;
  for (const row of rows) {
    row.item.hidden = (category !== "all" && category !== row.category) || !row.text.includes(query);
    if (!row.item.hidden) count++;
  }
  $(".empty", results).hidden = count !== 0;
  $("[role=status]", results).textContent = `${count} projects`;
  results.scrollTop = 0;
}

for (const { id, label } of [{ id: "all", label: "All" }, ...categories]) {
  const button = element("button", label);
  button.value = id;
  button.append(element("sup", id === "all" ? works.length : works.filter(w => w.category === id).length));
  button.setAttribute("aria-pressed", id === "all");
  button.onclick = () => {
    for (const option of filters.children) option.setAttribute("aria-pressed", option === button);
    filterRows();
  };
  filters.append(button);
}
search.oninput = filterRows;
$(".empty button").onclick = () => {
  search.value = "";
  filters.firstElementChild.click();
  search.focus();
};
for (const button of all("[data-archive], [data-case]")) {
  button.setAttribute("aria-haspopup", "dialog");
  button.onclick = () => {
    if (button.dataset.case) showProject(document.getElementById(button.dataset.case));
    else archive.showModal();
  };
}
for (const dialog of [story, archive]) {
  $(".close", dialog).onclick = () => dialog.close();
  dialog.onclick = event => {
    if (event.target !== dialog) return;
    const { left, right, top, bottom } = dialog.getBoundingClientRect();
    if (event.clientX < left || event.clientX > right || event.clientY < top || event.clientY > bottom) dialog.close();
  };
}

const copy = $(".copy");
const message = $(".email [role=status]");
let resetCopy;
copy.onclick = async () => {
  clearTimeout(resetCopy);
  try {
    await navigator.clipboard.writeText(site.email);
    message.textContent = "Email copied";
    copy.innerHTML = icons.Check;
  } catch {
    getSelection().selectAllChildren($(".email a"));
    message.textContent = "Email selected. Copy it manually.";
  }
  resetCopy = setTimeout(() => {
    message.textContent = "";
    copy.innerHTML = icons.Copy;
  }, 3000);
};
