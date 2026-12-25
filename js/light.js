import { siteConfig, selectedSystems, guides, blogPosts, ecosystemGallery, credentials, coreStack } from "../data/portfolio-data.js";

const $ = (q, root = document) => root.querySelector(q);
const esc = (v) => String(v ?? "").replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
const param = (name) => new URLSearchParams(location.search).get(name);
const icon = (name) => `<svg class="icon" aria-hidden="true"><use href="#${name}"/></svg>`;
const ticks = (items) => `<ul class="ticks">${items.map((x) => `<li>${icon("seal-check-fill")}<span>${esc(x)}</span></li>`).join("")}</ul>`;
const pageHead = (label, note, title, lead) =>
  `<header class="hero hero--page"><div class="wrap"><p class="pill"><b>${esc(label)}</b>${esc(note)}</p><h1 class="title">${esc(title)}</h1><p class="lead">${esc(lead)}</p></div></header>`;
const pager = (href, prev, next) =>
  `<nav class="article__nav" aria-label="More"><a href="${href}${prev.slug}"><span>Previous</span>${esc(prev.title)}</a><a href="${href}${next.slug}"><span>Next</span>${esc(next.title)}</a></nav>`;
const around = (list, i) => [list.at(i - 1), list[(i + 1) % list.length]];

const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
const shot = (s) =>
  `<figure class="shot"><img src="${esc(s.screenshot)}" alt="${esc(s.screenshotAlt)}" width="1600" height="1000">${s.screenshotNote ? `<figcaption>${esc(s.screenshotNote)}</figcaption>` : ""}</figure>`;

function initMenu() {
  const toggle = $("[data-toggle]");
  const menu = $("[data-menu]");
  const setMenu = (open) => {
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    menu.classList.toggle("is-open", open);
  };
  toggle.addEventListener("click", () => setMenu(toggle.getAttribute("aria-expanded") !== "true"));
  menu.addEventListener("click", (e) => e.target.closest("a") && setMenu(false));
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && menu.classList.contains("is-open")) {
      setMenu(false);
      toggle.focus();
    }
  });
}

function initHome() {
  // A work card puts its screenshot between the two tool tiles as soon as `screenshot` is set in data/portfolio-data.js.
  for (const slot of document.querySelectorAll("[data-shot]")) {
    const system = selectedSystems.find((s) => s.slug === slot.dataset.shot);
    if (!system?.screenshot) continue;
    $(".stack span:nth-child(2)", slot).outerHTML = `<img class="shot" src="${esc(system.screenshot)}" alt="" width="1600" height="1000">`;
    if (system.screenshotNote) slot.nextElementSibling.insertAdjacentHTML("beforeend", ` <small>${esc(system.screenshotNote)}</small>`);
  }
  // Stop the logo strip while it is off screen.
  const strip = $("[data-strip]");
  if (strip) new IntersectionObserver(([entry]) => strip.classList.toggle("is-paused", !entry.isIntersecting)).observe(strip);
}

// Lay the dashboard flat over the first 520px of scroll.
function initTilt() {
  const board = $("[data-tilt]");
  if (!board || calm) return;
  const wide = matchMedia("(min-width: 861px)");
  let queued = false;
  const draw = () => {
    queued = false;
    const p = Math.min(1, Math.max(0, scrollY / 520));
    board.style.transform = wide.matches && p < 1 ? `translateY(${-24 * p}px) rotateX(${22 * (1 - p)}deg) scale(${0.88 + 0.12 * p})` : "";
  };
  const queue = () => {
    if (!queued) requestAnimationFrame(draw);
    queued = true;
  };
  addEventListener("scroll", queue, { passive: true });
  wide.addEventListener("change", queue);
  draw();
}

// Content below the fold rises into place once. Nothing is hidden without JS or with reduced motion.
function initRise() {
  if (calm) return;
  const items = document.querySelectorAll(".head > *, .title--center, .logos h2, .work > li, .plan, .trio > li, .faq details, .close .wrap > *, .gallery > li, .rows > li, .quad > li");
  const seen = new IntersectionObserver((entries) => {
    entries.filter((e) => e.isIntersecting).forEach(({ target }, i) => {
      seen.unobserve(target);
      delete target.dataset.rise;
      target.animate([{ opacity: 0, transform: "translateY(28px)", filter: "blur(8px)" }, { opacity: 1, transform: "none", filter: "none" }], { duration: 700, delay: Math.min(i, 4) * 80, easing: "cubic-bezier(0.22, 1, 0.36, 1)", fill: "backwards" });
    });
  });
  for (const item of items) {
    if (item.getBoundingClientRect().top < innerHeight) continue;
    item.dataset.rise = "";
    seen.observe(item);
  }
}

// Footer name: letters darken by pointer distance, measured in letter widths.
function initWordmark() {
  const word = $("[data-word]");
  const letters = [...word.children];
  const light = (x) => {
    for (const letter of letters) {
      const { left, width } = letter.getBoundingClientRect();
      const near = x === null ? 0 : Math.max(0, 1 - Math.abs(x - left - width / 2) / (width * 1.4));
      letter.style.setProperty("--i", (near * near * (3 - 2 * near)).toFixed(3));
    }
  };
  word.addEventListener("pointermove", (e) => e.pointerType === "mouse" && light(e.clientX));
  word.addEventListener("pointerleave", () => light(null));
}

// Guide and Blog: a card list, or one article when the URL names it.
function initReader() {
  const root = $("[data-reader]");
  if (!root) return;
  const isGuide = root.dataset.reader === "guides";
  const list = isGuide ? guides : blogPosts;
  const key = isGuide ? "guide" : "post";
  const href = `${isGuide ? "guides" : "blog"}.html?${key}=`;
  const i = list.findIndex((x) => x.slug === param(key));
  if (i < 0) {
    $("[data-cards]").innerHTML = list
      .map((x) => `<li><a href="${href}${x.slug}"><h2 class="h3">${esc(x.title)}</h2><small>${esc(x.date ?? x.category)}, ${esc(x.readTime)}</small></a></li>`)
      .join("");
    return;
  }
  const item = list[i];
  document.title = `${item.title} | ${siteConfig.publicBrand}`;
  const body = isGuide
    ? item.sections.map((s) => `<h2>${esc(s.heading)}</h2><p>${esc(s.body)}</p>`).join("")
    : item.paragraphs.map((p) => `<p>${esc(p)}</p>`).join("");
  root.innerHTML = `${pageHead(item.category, item.readTime, item.title, item.summary)}<article class="article">${body}${pager(href, ...around(list, i))}</article>`;
}

function initCase() {
  const root = $("[data-case]");
  if (!root) return;
  const i = Math.max(0, selectedSystems.findIndex((s) => s.slug === param("project")));
  const s = selectedSystems[i];
  document.title = `${s.title} | ${siteConfig.publicBrand}`;
  root.innerHTML = `${pageHead("Work", s.category, s.title, s.summary)}<article class="article">${s.screenshot ? shot(s) : ""}
    <h2>The problem</h2><p>${esc(s.problem)}</p>
    <h2>How it works</h2>${ticks(s.architecture)}
    <h2>What was built</h2>${ticks(s.built)}
    <h2>Outcome</h2><p>${esc(s.outcome)}</p>
    <h2>Built with</h2><p>${esc(s.stack.join(", "))}</p>
    ${pager("work.html?project=", ...around(selectedSystems, i))}</article>`;
}

function initAbout() {
  const gallery = $("[data-gallery]");
  if (!gallery) return;
  gallery.innerHTML = ecosystemGallery
    .map((g) => `<li><img src="${esc(g.src)}" alt="${esc(g.alt)}" width="${g.width}" height="${g.height}" loading="lazy"><p>${esc(g.caption)}</p></li>`)
    .join("");
  const link = (url, text, title) => (url ? `<a href="${esc(url)}" target="_blank" rel="noopener" aria-label="${text} ${esc(title)}">${text}</a>` : "");
  $("[data-creds]").innerHTML = credentials
    .map((c) => `<li><div><h3>${esc(c.title)}</h3><p>${esc(c.issuer)}, ${esc(c.issued)}</p></div><div>${link(c.previewImage, "View", c.title)}${link(c.verifyUrl, "Verify", c.title)}</div></li>`)
    .join("");
  $("[data-stack]").innerHTML = coreStack.map((g) => `<li><h3>${esc(g.group)}</h3><p>${esc(g.items.join(", "))}</p></li>`).join("");
}

function initForm() {
  const form = $("[data-form]");
  if (!form) return;
  const status = $("[data-status]", form);
  const { webhookUrl, directEmail } = siteConfig.contact;
  const rules = {
    name: (v) => (v.length >= 2 ? "" : "Enter your name."),
    email: (v) => (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v) ? "" : "Enter a valid email address."),
    need: (v) => (v.length >= 12 ? "" : "Describe the problem in at least one sentence."),
  };
  const field = (name) => form.elements.namedItem(name);
  const value = (name) => field(name).value.trim();
  const check = (name) => {
    const message = rules[name](value(name));
    $(`[data-error="${name}"]`, form).textContent = message;
    field(name).setAttribute("aria-invalid", String(Boolean(message)));
    return !message;
  };
  const checkAll = () => {
    const bad = Object.keys(rules).filter((name) => !check(name));
    if (bad.length) field(bad[0]).focus();
    return !bad.length;
  };
  const say = (text) => {
    status.hidden = false;
    status.textContent = text;
  };
  const brief = () =>
    [`Name: ${value("name")}`, `Email: ${value("email")}`, value("company") && `Company: ${value("company")}`, `Need: ${value("need")}`].filter(Boolean).join("\n");

  for (const name of Object.keys(rules)) {
    field(name).addEventListener("input", () => field(name).getAttribute("aria-invalid") === "true" && check(name));
  }
  $("[data-copy]", form).addEventListener("click", async () => {
    if (!checkAll()) return;
    try {
      await navigator.clipboard.writeText(brief());
      say(`Brief copied. Paste it into an email to ${directEmail}.`);
    } catch {
      say(`Your browser blocked copying. Email ${directEmail} directly.`);
    }
  });
  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    if (!checkAll()) return;
    // No backend yet: open a real email draft and never claim the brief was sent.
    if (!webhookUrl) {
      say(`Opening an email draft to ${directEmail}. If nothing opens, use Copy brief.`);
      location.href = `mailto:${directEmail}?subject=${encodeURIComponent(`Project inquiry from ${value("name")}`)}&body=${encodeURIComponent(brief())}`;
      return;
    }
    const submit = $('[type="submit"]', form);
    submit.disabled = true;
    try {
      const res = await fetch(webhookUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(Object.fromEntries(new FormData(form))),
      });
      if (!res.ok) throw new Error(String(res.status));
      form.reset();
      say("Brief sent. I will reply by email.");
    } catch {
      say(`Sending failed. Use Copy brief or email ${directEmail}.`);
    } finally {
      submit.disabled = false;
    }
  });
}

initMenu();
initHome();
initReader();
initCase();
initAbout();
initForm();
initTilt();
initRise();
initWordmark();
