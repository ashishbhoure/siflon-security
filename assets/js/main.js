const EMAIL = "siflonsecurities@gmail.com";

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

// Forms are emailed to us by Web3Forms (web3forms.com), so no server of our own is needed.
// The access key is meant to be public. The mail goes to whichever address the key was made with.
// If that fails, the visitor can still send the same details from their own email app.
// Headings used in the email, in place of the short field names.
const LABELS = {
  Name: "Full name", Company: "Company / premises", Phone: "Phone number", Mobile: "Mobile number",
  Site: "Site location", Services: "Services required", Message: "Requirement details",
  Work: "Position applied for", Location: "Preferred location", Experience: "Experience",
};

document.querySelectorAll("form[data-subject]").forEach((form) => {
  const trap = Object.assign(document.createElement("input"), { name: "botcheck", tabIndex: -1, autocomplete: "off" });
  trap.style.display = "none"; // people never see it; spam bots fill it in
  form.append(trap);

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    const data = new FormData(form);
    if (data.get("botcheck")) return;
    const fields = {};
    for (const key of new Set(data.keys())) {
      const value = data.getAll(key).filter(Boolean).join(", ");
      if (value && key !== "botcheck") fields[LABELS[key] || key] = value;
    }
    fields["Received on"] = new Date().toLocaleString("en-IN", { timeZone: "Asia/Kolkata", dateStyle: "medium", timeStyle: "short" }) + " IST";
    // e.g. "Security service enquiry: Ravi Sharma, ABC Industries"
    const who = [data.get("Name"), data.get("Company") || data.get("Work")].filter(Boolean).join(", ");
    const subject = `${form.dataset.subject}: ${who}`;
    const status = form.querySelector("[role=status]");
    const button = form.querySelector("[type=submit]");
    button.disabled = true;
    status.textContent = "Sending...";
    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { Accept: "application/json" },
        body: new URLSearchParams({ ...fields, access_key: "09362b16-454f-48fb-a531-c6c845be02f2", subject, from_name: "Siflon Security Website" }),
        signal: AbortSignal.timeout(15000),
      });
      const result = await response.json();
      if (!result.success) throw new Error(result.message);
      form.reset();
      status.textContent = "Thank you. Your details have been sent, and we will contact you.";
    } catch {
      const body = Object.entries(fields).map(([k, v]) => `${k}: ${v}`).join("\n");
      const link = Object.assign(document.createElement("a"), {
        href: `mailto:${EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`,
        textContent: "send it from your email app",
      });
      status.replaceChildren("Sorry, that could not be sent. Please ", link, " or call +91 97524-19001.");
    }
    button.disabled = false;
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

// Scroll reveals and number count-up. Content stays visible if this never runs.
if ("IntersectionObserver" in window && matchMedia("(prefers-reduced-motion: no-preference)").matches) {
  const countUp = (el) => {
    const [, number, suffix] = el.textContent.match(/^(\d+)(\D*)$/) || [];
    if (!number || +number > 1000) return; // a year should not count up
    const start = performance.now();
    const step = (now) => {
      const t = Math.min(1, (now - start) / 1200);
      el.textContent = Math.round(number * (1 - (1 - t) ** 3)) + suffix;
      if (t < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  };

  const seen = new IntersectionObserver((entries) => {
    for (const { isIntersecting, target } of entries) {
      if (!isIntersecting) continue;
      seen.unobserve(target);
      if (target.matches(".facts li")) countUp(target.querySelector("b"));
      target.classList.add("in");
      // drop the classes afterwards so hover effects are not slowed
      target.addEventListener("transitionend", function done(e) {
        if (e.target !== target) return;
        target.classList.remove("reveal", "in");
        target.removeEventListener("transitionend", done);
      });
    }
  }, { rootMargin: "0px 0px -8% 0px" });

  const targets = "main section:not(.hero,.page-head) h2, .facts li, .register article, .split > figure, .split > div > p, .pairs > div, .cols li, .ticks li, .people article, .gallery figure, .branches > div, .planner, .clients-art";
  document.querySelectorAll(targets).forEach((el) => {
    if (el.getBoundingClientRect().top < innerHeight) return; // already on screen: leave it alone
    const place = [...el.parentElement.children].indexOf(el);
    el.style.setProperty("--d", `${(place % 6) * 70}ms`);
    el.classList.add("reveal");
    seen.observe(el);
  });
}

// Only one video plays at a time.
document.addEventListener("play", (e) => document.querySelectorAll("video").forEach((v) => v !== e.target && v.pause()), true);

// Play a video while the mouse is over it. Muted, because browsers block sound without a click.
document.querySelectorAll(".videos video").forEach((video) => {
  let byHover = false;
  video.addEventListener("pointerenter", (e) => {
    if (e.pointerType !== "mouse" || !video.paused) return; // phones use the play button
    video.muted = true;
    video.loop = true;
    byHover = true;
    video.play().catch(() => (byHover = false));
  });
  video.addEventListener("pointerleave", () => {
    if (byHover) video.pause();
    byHover = false;
  });
  // a click or unmute means the visitor has taken over: leave it playing
  video.addEventListener("pointerdown", () => (byHover = false));
  video.addEventListener("volumechange", () => { if (!video.muted) byHover = false; });
});
