const EMAIL = "siflonsecurities@gmail.com";
const WHATSAPP = "918610841767";

const btn = document.querySelector(".menu-btn");
const nav = document.querySelector("header nav");
if (btn) {
  const set = (open) => {
    nav.classList.toggle("open", open);
    btn.setAttribute("aria-expanded", open);
  };
  btn.addEventListener("click", () => set(!nav.classList.contains("open")));
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && nav.classList.contains("open")) { set(false); btn.focus(); }
  });
}

// Forms have no server: they open the visitor's own email app or WhatsApp with the text filled in.
document.querySelectorAll("form[data-subject]").forEach((form) => {
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const data = new FormData(form);
    const lines = [];
    for (const key of new Set(data.keys())) {
      const value = data.getAll(key).filter(Boolean).join(", ");
      if (value) lines.push(`${key}: ${value}`);
    }
    const body = lines.join("\n");
    const status = form.querySelector("[role=status]");
    if (e.submitter && e.submitter.value === "whatsapp") {
      window.open(`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(form.dataset.subject + "\n" + body)}`, "_blank", "noopener");
      status.textContent = "WhatsApp is opening. Press send there to reach us.";
    } else {
      location.href = `mailto:${EMAIL}?subject=${encodeURIComponent(form.dataset.subject)}&body=${encodeURIComponent(body)}`;
      status.textContent = `Your email app should open now. Press send there. If nothing opens, write to ${EMAIL}.`;
    }
  });
});

// Guard requirement planner: posts x shifts, plus relief for one weekly off.
const planner = document.querySelector("#planner");
if (planner) {
  const out = (id, v) => (document.getElementById(id).textContent = v);
  const update = () => {
    const posts = Math.min(200, Math.max(1, Math.floor(+planner.posts.value) || 1));
    const hours = +planner.cover.value;
    const shift = +planner.shift.value;
    const duties = posts * Math.ceil(hours / shift);
    const roster = Math.ceil((duties * 7) / 6);
    out("duties", duties);
    out("roster", roster);
    const q = new URLSearchParams({ posts, cover: hours, shift, roster });
    document.getElementById("send-plan").href = "contact.html?" + q;
  };
  planner.addEventListener("input", update);
  planner.addEventListener("submit", (e) => e.preventDefault());
  update();
}

// Contact page: carry the planner figures into the message box.
const msg = document.querySelector("#message");
const q = new URLSearchParams(location.search);
if (msg && q.has("posts")) {
  const n = (k) => String(parseInt(q.get(k), 10) || 0);
  msg.value = `Guard posts: ${n("posts")}\nHours to cover each day: ${n("cover")}\nShift length: ${n("shift")} hours\nEstimated guards on roster: ${n("roster")}`;
}
