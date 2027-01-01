// Run `node build.mjs` after editing: writes the seven HTML pages with a shared header and footer.
import { writeFileSync } from "node:fs";

const nav = [["index", "Home"], ["about", "About"], ["services", "Services"], ["training", "Training"], ["clients", "Clients"], ["careers", "Careers"], ["contact", "Contact"]];
const phones = `<a href="tel:+919752419001">+91 97524-19001</a><a href="tel:+917812019009">+91 78120-19009</a>`;

const page = (slug, title, description, main) => `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${title}</title>
<meta name="description" content="${description}">
<meta property="og:title" content="${title}">
<meta property="og:description" content="${description}">
<meta property="og:image" content="assets/img/team-parade.jpg">
<link rel="icon" href="assets/img/favicon.png">
<link rel="preload" href="assets/fonts/barlow-condensed-latin-700-normal.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="assets/css/style.css">
<script>document.documentElement.className="js"</script>
<script src="assets/js/main.js" defer></script>
</head>
<body>
<a class="skip" href="#main">Skip to content</a>
<div class="top"><div class="wrap"><span class="where">Indore, Pithampur, Betma, Ujjain and Dewas</span><span>${phones}</span></div></div>
<header class="bar"><div class="wrap">
  <a class="brand" href="index.html"><img src="assets/img/crest.png" alt="" width="46" height="54"><span><b>SIFLON</b><small>Security Services Pvt. Ltd.</small></span></a>
  <button class="menu-btn" aria-expanded="false" aria-controls="menu">Menu</button>
  <nav id="menu" aria-label="Main"><ul>${nav.map(([s, t]) => `<li><a href="${s}.html"${s === slug ? ' aria-current="page"' : ""}>${t}</a></li>`).join("")}</ul></nav>
</div></header>
<main id="main">
${main}
</main>
<footer><div class="wrap">
  <div class="grid">
    <div><h2>Siflon Security Services Pvt. Ltd.</h2>
      <p>Head office: 126 Dwarka Puri, Futi Koti, Indore (M.P.)</p>
      <p>ISO 9001:2015 certified. Operating as per the PSARA Act, 2005.<br>CIN: U74999MP2022PTC063747</p></div>
    <div><h2>Contact</h2><ul>
      <li><a href="tel:+919752419001">+91 97524-19001</a></li>
      <li><a href="tel:+917812019009">+91 78120-19009</a></li>
      <li><a href="mailto:siflonsecurities@gmail.com">siflonsecurities@gmail.com</a></li></ul></div>
    <div><h2>Pages</h2><ul>${nav.map(([s, t]) => `<li><a href="${s}.html">${t}</a></li>`).join("")}</ul></div>
  </div>
  <div class="legal">&copy; ${new Date().getFullYear()} Siflon Security Services Pvt. Ltd. Client names and logos belong to their owners.</div>
</div></footer>
</body>
</html>
`;

const head = (h, p) => `<section class="dark page-head"><div class="wrap"><h1>${h}</h1><p>${p}</p></div></section>
<div class="stripe" aria-hidden="true"></div>`;

const cta = `<section class="dark"><div class="wrap split wide-left">
  <div><h2>Tell us about your site</h2><p>Share the location, the number of gates or posts and the hours you need covered. We are available on call 24x7.</p></div>
  <div class="actions"><a class="btn gold" href="contact.html">Request a quote</a><a class="btn line" href="tel:+919752419001">Call +91 97524-19001</a></div>
</div></section>`;

const services = [
  ["guards", "Security guards", "Trained guards for gates, premises, plants, offices and campuses, deployed on contract at agreed rates and backed by regular supervision.", ["Entry and exit control at gates", "Guarding of men and material", "Escort duty", "Upkeep of security records and registers"]],
  ["gunmen", "Gunman service", "Armed guards for locations where the risk calls for one, such as banks, financial institutions and gem and jewellery businesses.", ["Banks and financial institutions", "Gems and jewellery sector", "Cash and high-value premises"]],
  ["surveillance", "Counter surveillance", "Watchfulness against people watching you: we help spot and respond to suspicious observation of your premises, people or movements.", ["Observation of the perimeter and approaches", "Reporting of suspicious activity", "Recommendations for weak points"]],
  ["alarms", "Panic systems and alarms", "Electronic panic systems and alarms so that staff and guards can raise help quickly.", ["Panic switches at sensitive posts", "Alarm systems for premises", "Response linked to our guards and supervisors"]],
  ["housekeeping", "Housekeeping and facility management", "An experienced facility team that looks after housekeeping and maintenance at offices and industrial plants.", ["Office housekeeping", "Industrial plant housekeeping", "Maintenance jobs"]],
  ["premises", "Industrial and residential security", "Security for industrial, functional and residential premises, with special security squads where needed.", ["Industrial security", "Residential security", "Special security squads"]],
  ["atm", "ATM guarding", "Guards posted to protect ATM sites.", ["ATM guards", "Supervision of each site"]],
  ["fire", "Fire safety management", "Managing fire safety at your premises with personnel trained in fire fighting.", ["Fire safety management", "Guards trained in fire fighting and first aid"]],
  ["investigation", "Private investigation", "Private investigation and integrated case management for businesses.", ["Private investigation", "Integrated case management"]],
  ["payroll", "Manpower and payroll", "Manpower for various segments, with payroll handled by a company that holds its own PF, ESI and GST registrations.", ["Contract manpower supply", "Payroll management", "PF and ESI under our own registration"]],
];

const sectors = ["Industries and manufacturing units", "Corporate offices and multinationals", "Banks and financial institutions", "Hospitals", "Educational institutes", "Hotels and private resorts", "Retail malls and commercial complexes", "Government and semi-government establishments", "Public sector enterprises", "Gems and jewellery sector", "Tourist spots"];

const strengths = ["Quick Response Team", "Operating as per the PSARA Act, 2005", "Registered with all appropriate authorities", "Own PF, ESI and GST registrations", "Meets the requirements of the Indian Banks' Association", "Trained and accountable personnel", "Strong supervision system", "Quality of manpower as per agreement", "Manpower also trained in fire fighting and first aid", "Competitive price for credible manpower"];

const focus = `<dl class="pairs">
  <div><dt>Know the requirement</dt><dd>We start by understanding what your site, shifts and risks actually need.</dd></div>
  <div><dt>Deploy trained people</dt><dd>Trained, economical and accountable personnel on contract, at agreed rates.</dd></div>
  <div><dt>Supervise and correct</dt><dd>Random checks on our staff, security reports when required, and corrective action from what we observe.</dd></div>
  <div><dt>Ask for feedback</dt><dd>We seek feedback from clients regularly and act on it.</dd></div>
</dl>`;

const facts = `<section class="tight"><div class="wrap"><ul class="facts">
  <li><b>150+</b>security personnel</li>
  <li><b>93%</b>client retention over the last two years</li>
  <li><b>5</b>locations in Madhya Pradesh</li>
  <li><b>2022</b>established in Indore</li>
</ul></div></section>`;

const people = `<div class="people">
  ${[["rajendra", "Rajendra Kumar Singh", "Founder", "Retired Commandant, CRPF (129 Bn)."],
     ["satish", "Satish Kumar Singh", "Founder and Managing Director", "10 years in security. Secretary, CAPSI."],
     ["rahul", "Rahul Kumar Singh", "Chief Executive Officer", "15 years in security and allied services."],
     ["sushil", "Sushil Kumar Gupta", "Manager", "20 years in security and allied services."]]
    .map(([f, n, r, t]) => `<article><img src="assets/img/lead-${f}.jpg" alt="${n}" loading="lazy" width="600" height="762"><h3>${n}</h3><p class="role">${r}</p><p>${t}</p></article>`).join("\n  ")}
</div>`;

const clientNames = ["Alpana Enterprises","Apna Sweets","Apparel Cluster, Kalasura","Bajaj Allianz","BICA (Bijalpur-Betma Industrial Cluster Association)","Board and Paper Laminators Pvt Ltd","Bulk Pack Pvt Ltd","Colgate","Crosis Ind Pvt Ltd","Cupro India Alliance Pvt Ltd","Eicher Yard, Akoliya","Esha Take","Global Logistics","HEM Tek","Hero (showroom)","Hial Group of Companies","Himalyan Agro","Imperial Metal Equipments","IMPTC Pvt Ltd","Indoram Pvt Ltd","IPCA Laboratories","Jindal Pvt Ltd","M.G.M. School, Kalibillod","Mahindra Auto","MP Metal Powders","MTC Ind Pvt Ltd","New Max Pvt Ltd","Pratap Digital Pvt Ltd","Pulkit Agro","Punjab Engineering","Ramakant Engineering","RCP Engineering Pumps","Reliance","S L Polycot","Samsung","Samyak Pvt Ltd, Kheda","Saturn Prefab Pvt Ltd","Sesai Food Pvt Ltd","Shivraj Enterprises","Skyline","St. Mary's Hospital, Betma","Sutlej Logistics","Sutlej Logistics, Ghatabillod","The Grand Machal","Varuna","Vimsar Products Pvt Ltd","Vinayak Public School","Vindyvashni Pvt Ltd","Voltras India Pvt Ltd"];

const branches = `<div class="branches">
  <div><h3>Indore (head office)</h3><p>126 Dwarka Puri, Futi Koti, Indore (M.P.)</p><a href="https://maps.app.goo.gl/yp9EFNGxMnVsP1XLA" target="_blank" rel="noopener">Open in Maps</a></div>
  <div><h3>Betma</h3><p>26 TDS City, Salampur, Betma, Dist. Indore (M.P.) 453001</p><a href="https://www.google.com/maps/search/?api=1&query=TDS+City+Salampur+Betma+453001" target="_blank" rel="noopener">Open in Maps</a></div>
  <div><h3>Pithampur</h3><p>2 Sagor Kuti, Pithampur (M.P.)</p><a href="https://maps.app.goo.gl/bNivqi4QKf5zbN567" target="_blank" rel="noopener">Open in Maps</a></div>
</div>`;

const pages = {
index: page("index", "Siflon Security Services | Security guards in Indore and Pithampur",
"ISO 9001:2015 certified security and manpower company in Madhya Pradesh. Guards, gunmen, alarms, housekeeping and payroll for industry, banks, hospitals and campuses.",
`<section class="hero dark"><div class="grid">
  <div class="copy">
    <h1>Active security. <span>Prompt response.</span></h1>
    <p>Trained security guards and manpower for factories, offices, banks, hospitals and campuses across Madhya Pradesh.</p>
    <div class="actions"><a class="btn gold" href="contact.html">Request a quote</a><a class="btn line" href="services.html">See our services</a></div>
  </div>
  <div class="shot"><img src="assets/img/team-parade.jpg" alt="Siflon guards in uniform standing in formation" width="1500" height="969" fetchpriority="high"></div>
</div></section>
<div class="stripe" aria-hidden="true"></div>
${facts}
<section class="mist"><div class="wrap split">
  <div><h2>Total security and manpower, from one company</h2>
    <p>Siflon Security Services Pvt. Ltd. is an ISO 9001:2015 certified company based in Indore. We protect life and property with a blend of trained people, supervision and the right equipment.</p>
    <p>Our operations are looked after by experienced officers from the Army and paramilitary forces.</p>
    <a class="btn line" href="about.html">About the company</a></div>
  <figure class="photo"><img src="assets/img/site-gate.jpg" alt="Guards lined up at a client site" loading="lazy" width="1104" height="573"><figcaption>Our team on site.</figcaption></figure>
</div></section>
<section><div class="wrap"><h2>What we provide</h2>
  <div class="register">${services.map(([id, n, d]) => `<article><h3>${n}</h3><p>${d}</p><a href="services.html#${id}" aria-label="Details: ${n}">Details</a></article>`).join("")}</div>
</div></section>
<section class="dark"><div class="wrap split">
  <figure class="photo"><img src="assets/img/drill-march.jpg" alt="Guards practising drill with an instructor" loading="lazy" width="1800" height="509"><figcaption>Drill practice.</figcaption></figure>
  <div><h2>Trained before they are posted, and after</h2>
    <p>Guarding, escorting, disaster management, defensive driving, unarmed combat, fire fighting, first aid and record keeping. Training starts on joining and continues throughout service.</p>
    <a class="btn gold" href="training.html">How we train</a></div>
</div></section>
<section><div class="wrap"><h2>How we work with you</h2>${focus}</div></section>
<section class="mist"><div class="wrap"><h2>Who we protect</h2><ul class="cols">${sectors.map((s) => `<li>${s}</li>`).join("")}</ul></div></section>
<section><div class="wrap"><h2>The people responsible</h2>${people}</div></section>
<section class="mist"><div class="wrap"><h2>Some of our clients</h2>
  <ul class="cols">${["Reliance", "Samsung", "Mahindra Auto", "IPCA Laboratories", "Eicher Yard, Akoliya", "Hero (showroom)", "Colgate", "Bajaj Allianz", "St. Mary's Hospital, Betma"].map((c) => `<li>${c}</li>`).join("")}</ul>
  <div class="actions"><a class="btn line" href="clients.html">See all clients</a></div>
</div></section>
${cta}`),

about: page("about", "About us | Siflon Security Services",
"Siflon Security Services was established in Indore in 2022. Meet the leadership and see how the company works.",
`${head("About Siflon", "A security and manpower company established in Indore in 2022, serving clients across Madhya Pradesh.")}
<section><div class="wrap split">
  <div><h2>Discipline and professionalism</h2>
    <p>We provide total security and manpower solutions for the protection of life and property: guarding, men and material safety, and facility support for offices and industrial plants.</p>
    <p>Our team brings practical experience in security. Team leaders and managers have long service in the security industry, and officers from the Army and paramilitary forces look after day-to-day operations.</p>
    <p>We work with corporates, industries, multinationals, government institutions, banks, hospitals, hotels and educational institutes. We are available on call 24x7.</p>
    <p><strong>Our principle:</strong> <em>Satatam Karyam Karma Samachar</em>, to do the job constantly with perfection.</p></div>
  <figure class="photo"><img src="assets/img/site-lawn.jpg" alt="Guards standing at ease on the lawn of a client campus" loading="lazy" width="1400" height="732"><figcaption>On duty at a client campus.</figcaption></figure>
</div></section>
${facts}
<section class="mist"><div class="wrap"><h2>Leadership</h2>
  <p>Under the leadership of Managing Director Satish Kumar Singh, the company focuses on professional, efficient and timely security that meets each client's requirements. As Secretary of CAPSI, the Central Association of Private Security Industry, he works for the upliftment of security personnel and agencies.</p>
  ${people}</div></section>
<section><div class="wrap split top-align">
  <div><h2>Why clients stay</h2><p>A 93% client retention rate over the last two years.</p>
    <p>We are ISO 9001:2015 certified, operate as per the Private Security Agencies (Regulation) Act, 2005, and are registered with the appropriate authorities.</p></div>
  <ul class="ticks">${strengths.map((s) => `<li>${s}</li>`).join("")}</ul>
</div></section>
${cta}`),

services: page("services", "Services | Siflon Security Services",
"Security guards, gunmen, counter surveillance, panic alarms, housekeeping and payroll services in Indore, Pithampur and across Madhya Pradesh.",
`${head("Services", "Choose a single service or combine several under one contract and one point of supervision.")}
<section><div class="wrap">${services.map(([id, n, d, items]) => `
  <div class="split top-align" id="${id}" style="border-top:2px solid var(--navy);padding:32px 0 40px;scroll-margin-top:90px">
    <div><h2>${n}</h2><p>${d}</p><a href="contact.html">Ask about this service</a></div>
    <ul class="ticks">${items.map((i) => `<li>${i}</li>`).join("")}</ul>
  </div>`).join("")}
</div></section>
<section class="dark"><div class="wrap">
  <h2>How many guards will you need?</h2>
  <p>A quick planning estimate. It includes relief so that each guard can have one weekly off.</p>
  <div class="planner">
    <form id="planner">
      <label>Guard posts (gates, towers, desks)<input name="posts" type="number" min="1" max="200" value="2" inputmode="numeric"></label>
      <label>Hours to cover each day<select name="cover"><option value="8">8 hours</option><option value="12">12 hours</option><option value="24" selected>24 hours</option></select></label>
      <label>Shift length<select name="shift"><option value="8" selected>8 hours</option><option value="12">12 hours</option></select></label>
    </form>
    <div class="result" aria-live="polite"><div><b id="duties">6</b>guard duties per day</div><div><b id="roster">7</b>guards on the roster</div></div>
    <p class="note" style="margin-top:16px">This is arithmetic, not a quotation. The final number depends on a visit to your site and the working-hour rules that apply.</p>
    <a class="btn" id="send-plan" href="contact.html">Send this with an enquiry</a>
  </div>
</div></section>
${cta}`),

training: page("training", "Training | Siflon Security Services",
"Siflon guards are trained as per PSARA Act norms: guarding, fire fighting, first aid, disaster management and more.",
`${head("Training", "In security, the training a guard has received may be the only thing that decides how a dangerous moment ends.")}
<section><div class="wrap split">
  <div><h2>As per the PSARA Act, 2005</h2>
    <p>We are committed to the training norms of the Private Security Agencies (Regulation) Act, 2005. Guards are trained at our authorised training centre, with Ex-Army trainers.</p>
    <p>Training and development begin when a person joins us and continue throughout their service.</p></div>
  <figure class="photo"><img src="assets/img/briefing.jpg" alt="Instructor briefing a semicircle of guards" loading="lazy" width="1800" height="549"><figcaption>Briefing before duty.</figcaption></figure>
</div></section>
<section class="mist"><div class="wrap"><h2>What guards learn</h2>
  <dl class="pairs">
    <div><dt>Guarding and escorting</dt><dd>Holding a post, controlling access and escorting people and material.</dd></div>
    <div><dt>Fire fighting</dt><dd>Acting in the first minutes of a fire and helping people get out.</dd></div>
    <div><dt>First aid</dt><dd>Helping an injured person until medical help arrives.</dd></div>
    <div><dt>Disaster management</dt><dd>Keeping order and following the plan in an emergency.</dd></div>
    <div><dt>Unarmed combat</dt><dd>Protecting themselves and others without a weapon.</dd></div>
    <div><dt>Defensive driving</dt><dd>Safe and alert driving on escort and transport duty.</dd></div>
    <div><dt>Security records</dt><dd>Maintaining registers and reports accurately.</dd></div>
    <div><dt>Drill and turnout</dt><dd>Discipline, bearing and a smart uniform.</dd></div>
  </dl></div></section>
<section class="dark"><div class="wrap"><h2>Watch the drill</h2>
  <div class="videos">
    <figure><video controls playsinline preload="none" width="720" height="552" poster="assets/video/line-up.jpg" aria-label="Video of guards standing in a line"><source src="assets/video/line-up.mp4" type="video/mp4"></video><figcaption>Guards lined up</figcaption></figure>
    <figure><video controls playsinline preload="none" width="720" height="940" poster="assets/video/march.jpg" aria-label="Video of security personnel marching"><source src="assets/video/march.mp4" type="video/mp4"></video><figcaption>Marching before fire training</figcaption></figure>
  </div></div></section>
<section><div class="wrap"><h2>From the training ground</h2>
  <div class="gallery">
    <figure><img src="assets/img/ceremonial.jpg" alt="Guards in ceremonial turbans standing in a row" loading="lazy"><figcaption>Ceremonial turnout</figcaption></figure>
    <figure><img src="assets/img/armed-guards.jpg" alt="Two armed guards in uniform, seen from the side" loading="lazy"><figcaption>Armed guards</figcaption></figure>
    <figure class="full"><img src="assets/img/drill-march.jpg" alt="Guards marching in drill practice" loading="lazy"><figcaption>Drill practice</figcaption></figure>
  </div></div></section>
${cta}`),

clients: page("clients", "Clients | Siflon Security Services",
"Companies, schools, hospitals and industrial units that Siflon Security Services works with.",
`${head("Our clients", "Industrial units, companies, schools and hospitals that trust us with their premises.")}
<section><div class="wrap">
  <figure class="clients-art"><img src="assets/img/clients.jpg" alt="Logos of some of Siflon's clients; all names are listed below" width="2000" height="1321"></figure>
</div></section>
<section class="mist"><div class="wrap"><h2>Client list</h2><ul class="cols">${clientNames.map((c) => `<li>${c}</li>`).join("")}</ul></div></section>
<section><div class="wrap"><h2>Sectors we serve</h2><ul class="cols">${sectors.map((s) => `<li>${s}</li>`).join("")}</ul></div></section>
${cta}`),

careers: page("careers", "Careers | Security guard jobs with Siflon",
"Apply for security guard, gunman, supervisor and housekeeping work with Siflon Security Services in Madhya Pradesh.",
`${head("Work with us", "We take applications for guards, gunmen, supervisors and housekeeping staff around Indore, Pithampur, Betma, Ujjain and Dewas.")}
<section><div class="wrap split top-align">
  <div><h2>Apply</h2>
    <p>Fill in your details and send them by email. You can also call us or visit the Indore office.</p>
    <form data-subject="Job application">
      <label>Full name<input name="Name" required autocomplete="name"></label>
      <label>Mobile number<input name="Mobile" type="tel" required autocomplete="tel" pattern="[0-9+ \\-]{10,15}" title="10 to 15 digits"></label>
      <label>Work wanted<select name="Work"><option>Security guard</option><option>Gunman</option><option>Supervisor</option><option>Housekeeping</option></select></label>
      <label>Preferred location<select name="Location"><option>Indore</option><option>Pithampur</option><option>Betma</option><option>Ujjain</option><option>Dewas</option></select></label>
      <label class="full-row">Experience (if any)<textarea name="Experience" placeholder="Past employers, army or police service, arms licence"></textarea></label>
      <div class="full-row actions" style="margin:0"><button class="btn" type="submit">Send by email</button></div>
      <p class="full-row note" role="status"></p>
    </form></div>
  <div><figure class="photo"><img src="assets/img/ceremonial.jpg" alt="Guards in ceremonial uniform" loading="lazy" width="1600" height="592"></figure>
    <h3 style="margin-top:32px">What you can expect</h3>
    <ul class="ticks"><li>Training when you join and during service</li><li>Fire fighting and first aid instruction</li><li>Supervision and support on site</li><li>A company with its own PF and ESI registration</li></ul></div>
</div></section>`),

contact: page("contact", "Contact | Siflon Security Services",
"Call, email or visit Siflon Security Services in Indore, Betma and Pithampur.",
`${head("Contact us", `Call <a href="tel:+919752419001">+91 97524-19001</a> or <a href="tel:+917812019009">+91 78120-19009</a>, or send the details below.`)}
<section><div class="wrap split wide-left" style="align-items:start">
  <div><h2>Request a quote</h2>
    <form data-subject="Security service enquiry">
      <label>Your name<input name="Name" required autocomplete="name"></label>
      <label>Company or premises<input name="Company" autocomplete="organization"></label>
      <label>Phone<input name="Phone" type="tel" required autocomplete="tel" pattern="[0-9+ \\-]{10,15}" title="10 to 15 digits"></label>
      <label>Site location<input name="Site" placeholder="Area or city"></label>
      <fieldset class="full-row"><legend>Services needed</legend><div class="checks">${services.map(([, n]) => `<label><input type="checkbox" name="Services" value="${n}">${n}</label>`).join("")}</div></fieldset>
      <label class="full-row">Message<textarea id="message" name="Message" placeholder="Gates or posts, hours, start date"></textarea></label>
      <div class="full-row actions" style="margin:0"><button class="btn" type="submit">Send by email</button></div>
      <p class="full-row note" role="status"></p>
    </form></div>
  <div><h2>Reach us</h2>
    <ul class="ticks">
      <li><a href="tel:+919752419001">+91 97524-19001</a></li>
      <li><a href="tel:+917812019009">+91 78120-19009</a></li>
      <li><a href="mailto:siflonsecurities@gmail.com">siflonsecurities@gmail.com</a></li>
    </ul></div>
</div></section>
<section class="mist"><div class="wrap"><h2>Offices</h2>${branches}<p style="margin-top:32px">We also serve Ujjain and Dewas.</p></div></section>`),
};

for (const [slug, html] of Object.entries(pages)) writeFileSync(new URL(`${slug}.html`, import.meta.url), html);
console.log("built", Object.keys(pages).join(", "));
