/* ===== CONTENT: edit here ===== */
const EMAIL = "sreeeharishiji@gmail.com";
const SERVICES = [
  ["Custom web apps and portals", "Business apps, client portals and admin systems in Laravel or CodeIgniter, written so the next developer can read them.", "Laravel, CodeIgniter, MySQL"],
  ["Flutter mobile apps", "Cross-platform mobile apps built with Flutter, from a single codebase.", "Flutter"],
  ["API and integrations", "Connect your product to payments, messaging and the systems your business already runs on.", "REST APIs"],
  ["AI-assisted delivery", "AI tools help me design, build, optimise and maintain faster. I review everything and test every release.", "Design, build, upkeep"],
  ["Legacy PHP rescue", "Take over a stalled PHP or CodeIgniter project, stabilise it, then extend it.", "Refactor, upgrade"],
  ["QA, deployment and hardening", "Test plans, smooth releases and security hardening before you go live, and care after.", "QA, deploy, secure"]
];
const PROJECTS = [
  { n: "Birdview Travels and Tours", w: "Sysitco", k: "Live site", d: "Travel, visa and immigration services website for clients in Nigeria and abroad.", f: "Visa, Flights, Hotels", part: "Back-end development", u: "https://birdviewtravels.com/", s: "birdview" },
  { n: "gopaddi.com", w: "Voyatek", bg: "#2a35f5", fg: "#f1f2f9", k: "Live site", d: "AI-powered platform built by a 10-person team under Voyatek Group, through Sysitco, from January to September 2024.", f: "React.js, Laravel, REST API", part: "Senior back-end developer and team lead", u: "https://www.gopaddi.com/en/", s: "gopaddi" },
  { n: "Kidsbrainy", w: "Freelance", k: "Live site", d: "Chess academy website and portal with separate Admin, Coach and Student areas, used by about 150 students.", f: "Admin area, Coach area, Student area", part: "Full-stack development", u: "https://www.kidsbrainy.com", s: "kidsbrainy" },
  { n: "Sharetheload", w: "Sysitco", k: "Live site", d: "Peer-to-peer parcel delivery platform.", f: "Parcel delivery, Peer-to-peer", part: "Back-end development", u: "https://sharetheload.com", s: "sharetheload" },
  { n: "Octopus Group", w: "Sysitco", bg: "#ff6a3d", fg: "#0c0e1f", k: "Live site", d: "Surveys and rewards platform for Australia and New Zealand.", f: "Surveys, Rewards", part: "Back-end development", u: "https://octopusgroup.com.au/", s: "octopus" },
  { n: "Fortress Minerals", w: "Sysitco", k: "Live site", d: "Investor-relations website for Fortress Minerals Limited.", f: "Investor relations, Company content", part: "Back-end development", u: "https://fortress.sg", s: "fortress" },
  { n: "Bailey Park NDC", w: "Sysitco", k: "Live site", d: "Website for a resident-led nonprofit serving the McDougall-Hunt neighbourhood in Detroit.", f: "Nonprofit, Programs, Donations", part: "Back-end development", u: "https://www.baileyparkndc.org/", s: "baileypark" },
  { n: "Quadrant Accounting", w: "Sysitco", k: "Live site", d: "Website for a Calgary accounting, tax and valuation firm.", f: "WordPress, Accounting firm", part: "WordPress development", u: "https://www.quadrantaccounting.ca/", s: "quadrant" },
  { n: "Trusted Paws Academy", w: "Sysitco", k: "Live site", d: "Franchise website for a dog training academy.", f: "WordPress, Franchise", part: "WordPress development", u: "https://trustedpawsacademy.com/", s: "trustedpaws" },
  { n: "Glacier Reset", w: "Sysitco", k: "Live site", d: "Marketing site for a 90-day adventure and fitness reset programme for men over 40.", f: "Course site, Marketing", part: "Back-end development and front-end support", u: "https://glacierreset.com/", s: "glacier" },
  { n: "The Trek Blog", w: "Sysitco", k: "Live site", d: "Adventure travel and trekking blog with a trip archive going back years.", f: "Blog, Trip archive", part: "Back-end development and front-end support", u: "https://thetrekblog.com/", s: "trekblog" },
  { n: "Travel N Relax", w: "Sysitco", k: "Live site", d: "Website for a Denver-area travel agency.", f: "Travel agency, REST API", part: "REST API development", u: "https://travelnrelax.com/", s: "travelnrelax" }
];
const LEGS = [
  ["Brief", "You tell me what you need and by when. I come back with questions and a plan."],
  ["Build", "I build in small pieces you can see and react to, with AI tools speeding up the routine parts."],
  ["Test", "Every release gets a proper test pass before it reaches you."],
  ["Ship", "Deployment, hardening and a clean handover."],
  ["Look after", "Fixes, upgrades and the next feature, once it is live."]
];
const BINS = [
  ["Back end", ["PHP", "Laravel", "CodeIgniter 3", "MySQL", "REST APIs"]],
  ["Front end", ["HTML5 and CSS3", "JavaScript", "jQuery", "Bootstrap", "Tailwind CSS"]],
  ["Mobile", ["Flutter"]],
  ["Practice", ["QA and release testing", "Deployment", "Security hardening", "AI-assisted development"]]
];
const JOBS = [
  ["Sep 2026 to present", "Freelance Full-Stack Developer", "Self-employed, remote, Kochi", "Web applications, portals, REST APIs and Flutter mobile apps for clients, including the Kidsbrainy website and portal. Every release tested, deployed and security-hardened."],
  ["2018 to 2026", "Senior Web Developer", "Sysitco Technologies Pvt Ltd, hybrid, Kochi", "Built and maintained client web applications end to end in PHP (CodeIgniter 3, Laravel): POS and ERP modules, company sites, portals and e-commerce, with REST API and Sabre flight-booking integrations. In 2024, senior back-end developer and team lead of a 10-person team on gopaddi.com, through Sysitco's collaboration with Voyatek Group."],
  ["2016 to 2018", "Junior Web Developer", "Shrishti Info Solution Pvt Ltd, on-site, Kochi", "PHP (Yii2 and Laravel) and MySQL back-end development with the on-site team."],
  ["2016", "Professional Intern, PHP", "Molecule Technologies Pvt. Ltd., on-site, Kochi", "Six-month hands-on PHP training covering Core PHP, Yii2, CodeIgniter and Laravel."]
];
const FAQ = [
  ["What work are you open to?", "Freelance projects, contract work, and part-time or full-time roles. Remote only, I do not take on-site or hybrid work."],
  ["Can you take over an existing PHP project?", "Yes. Stalled or inherited PHP and CodeIgniter projects are a regular kind of job for me: stabilise first, then extend."],
  ["Do you build mobile apps?", "Yes. I build cross-platform mobile apps with Flutter, from a single codebase."],
  ["How do you use AI?", "AI tools help me design, build, optimise and maintain faster. I review everything myself and test every release before it reaches you."],
  ["Which timezone do you work in?", "India Standard Time (UTC+5:30), from Kochi. I work with clients remotely."],
  ["How do we start?", "Send a short brief with the form on the last page or email me. Tell me what you are building and when you need it."]
];

const SKILLS = ["PHP","Laravel","CodeIgniter","Flutter","MySQL","REST APIs","JavaScript","Tailwind CSS","QA and testing","Deployment"];
/* card themes: background, text, art background, art ink, art accent */
const THEMES = [
  ["#0c0e1f", "#f1f2f9", "#171fb8", "#d6fb4b", "#f1f2f9"],
  ["#d6fb4b", "#0c0e1f", "#0c0e1f", "#d6fb4b", "#2a35f5"],
  ["#2a35f5", "#f1f2f9", "#0c0e1f", "#0c0e1f", "#2a35f5"],
  ["#ffffff", "#0c0e1f", "#ff6a3d", "#0c0e1f", "#ffffff"],
  ["#dde1f5", "#0c0e1f", "#0c0e1f", "#dde1f5", "#ff6a3d"],
  ["#0c0e1f", "#f1f2f9", "#d6fb4b", "#0c0e1f", "#2a35f5"]
];

const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const RM = matchMedia("(prefers-reduced-motion: reduce)").matches;
const esc = s => s.replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

function art(i, t) {
  const L = "#f1f2f9", LIME = "#d6fb4b", INK = "#0c0e1f", v = i % 3, id = "a" + i;
  const x0 = 120, y0 = 52, W = 280, H = 200, px = x0 + 22, py = y0 + 54;
  let g = "";
  if (v === 0) g = [0, 1].map(r => [0, 1, 2].map(k => `<rect x="${px + k * 78}" y="${py + r * 54}" width="66" height="42" rx="9" fill="none" stroke="${L}" stroke-opacity="${r === 0 && k === 1 ? .6 : .28}" stroke-width="1.5"/>`).join("")).join("") + `<rect x="${px}" y="${py + 112}" width="144" height="8" rx="4" fill="${L}" fill-opacity=".22"/>`;
  if (v === 1) g = Array.from({ length: 24 }, (_, k) => { const cx = k % 6, cy = Math.floor(k / 6); return (cx + cy) % 2 ? `<rect x="${px + cx * 38}" y="${py + cy * 30}" width="38" height="30" fill="${L}" fill-opacity=".16"/>` : ""; }).join("") + `<rect x="${px}" y="${py}" width="228" height="120" rx="6" fill="none" stroke="${L}" stroke-opacity=".28" stroke-width="1.5"/>`;
  if (v === 2) g = [0, 1, 2].map(k => `<rect x="${px + k * 78}" y="${py}" width="66" height="76" rx="9" fill="none" stroke="${L}" stroke-opacity="${k === 1 ? .6 : .28}" stroke-width="1.5"/><rect x="${px + k * 78 + 10}" y="${py + 86}" width="46" height="6" rx="3" fill="${L}" fill-opacity=".3"/><rect x="${px + k * 78 + 10}" y="${py + 100}" width="26" height="6" rx="3" fill="${L}" fill-opacity=".18"/>`).join("");
  return `<svg viewBox="0 0 520 320" preserveAspectRatio="xMidYMid meet" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><defs><radialGradient id="${id}g" cx="50%" cy="52%" r="55%"><stop offset="0" stop-color="#5967ff" stop-opacity=".5"/><stop offset="1" stop-color="#5967ff" stop-opacity="0"/></radialGradient><linearGradient id="${id}s" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${L}" stop-opacity=".75"/><stop offset="1" stop-color="${L}" stop-opacity=".1"/></linearGradient><linearGradient id="${id}f" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${L}" stop-opacity=".12"/><stop offset="1" stop-color="${L}" stop-opacity=".02"/></linearGradient></defs><rect width="520" height="320" fill="${t[2]}"/><rect width="520" height="320" fill="url(#${id}g)"/><rect x="${x0 + 22}" y="${y0 - 14}" width="${W}" height="${H}" rx="22" fill="none" stroke="${L}" stroke-opacity=".12"/><rect x="${x0}" y="${y0}" width="${W}" height="${H}" rx="22" fill="url(#${id}f)" stroke="url(#${id}s)" stroke-width="1.5"/><path d="M${x0} ${y0 + 36}H${x0 + W}" stroke="${L}" stroke-opacity=".16"/>` + [0, 1, 2].map(k => `<circle cx="${x0 + 22 + k * 14}" cy="${y0 + 18}" r="3.5" fill="${L}" fill-opacity=".35"/>`).join("") + g + `<ellipse cx="260" cy="286" rx="140" ry="9" fill="${L}" fill-opacity=".07"/><circle cx="${x0 + W - 8}" cy="${y0 + H - 6}" r="46" fill="${LIME}" fill-opacity=".16"/><circle cx="${x0 + W - 8}" cy="${y0 + H - 6}" r="32" fill="${LIME}"/><path d="M${x0 + W - 22} ${y0 + H - 5}l10 10 18-20" fill="none" stroke="${INK}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
}

/* render: projects as browser tabs (Mac screen on laptops and tablets, Safari on iPhone on phones) */
const PL = PROJECTS, host = u => u.replace(/^https?:\/\/(www\.)?/, "");
const MSHOT = new Set(["birdview", "gopaddi", "kidsbrainy", "sharetheload", "fortress", "baileypark", "quadrant", "trustedpaws", "glacier", "trekblog", "travelnrelax"]);
const dsh = p => `shots/${esc(p.s)}.webp`, msh = p => MSHOT.has(p.s) ? `shots/m/${esc(p.s)}.webp` : dsh(p);
const ico = (d, w = 22) => `<svg viewBox="0 0 24 24" width="${w}" height="${w}" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
const IC = {
  back: ico('<path d="M15 5l-7 7 7 7"/>'), fwd: ico('<path d="M9 5l7 7-7 7"/>'),
  share: ico('<path d="M12 15V3M8 7l4-4 4 4"/><path d="M7 10H6a2 2 0 0 0-2 2v7a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-7a2 2 0 0 0-2-2h-1"/>', 18),
  book: ico('<path d="M12 6c-2-1.5-5-2-8-1.6v13c3-.4 6 .1 8 1.6 2-1.5 5-2 8-1.6v-13c-3-.4-6 .1-8 1.6zM12 6v13"/>'),
  tabs: ico('<rect x="8" y="3" width="13" height="13" rx="3"/><path d="M5.5 7.5A3 3 0 0 0 3 10.5v7A3.5 3.5 0 0 0 6.5 21h7a3 3 0 0 0 3-2.5"/>', 18),
  plus: ico('<path d="M12 5v14M5 12h14"/>', 18),
  lock: '<svg viewBox="0 0 20 20" width="13" height="13" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="4" y="9" width="12" height="8" rx="2"/><path d="M7 9V6a3 3 0 0 1 6 0v3"/></svg>',
  go: '<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 14L14 6M7 6h7v7"/></svg>'
};
const pill = (p, id) => `<a class="wb-u"${id ? ` id="${id}"` : ""} href="${esc(p.u)}" target="_blank" rel="noopener">${IC.lock}<span class="wb-uh">${esc(host(p.u))}</span><b aria-hidden="true">${IC.go}</b><span class="sr-only">Visit ${esc(p.n)}, opens in a new tab</span></a>`;
const cards = (ph) => PL.map((p, i) => `<button type="button" class="wb-oc" data-i="${i}"><span class="wb-pv${ph && !MSHOT.has(p.s) ? " wb-fit" : ""}"><img data-src="${ph ? msh(p) : dsh(p)}" width="${ph && MSHOT.has(p.s) ? 485 : 1280}" height="${ph && MSHOT.has(p.s) ? 835 : 800}" alt="" decoding="async"></span><span class="wb-on">${esc(p.n)}</span></button>`).join("");
$("#stack").innerHTML = `<div class="wb">
<ul class="sr-only">${PL.map(p => `<li><a href="${esc(p.u)}" target="_blank" rel="noopener">${esc(p.n)}</a>. ${esc(p.d)} My role: ${esc(p.part)}. ${esc(p.f)}.</li>`).join("")}</ul>
<div class="wb-mac"><div class="wb-lid"><div class="wb-bz"><div class="wb-scr">
<div class="wb-tl"><span class="wb-lt" aria-hidden="true"><s style="background:#ff5f57"></s><s style="background:#febc2e"></s><s style="background:#28c840"></s></span><span class="wb-nv"><button type="button" id="wbmb" aria-label="Previous project">${IC.back.replace('width="22" height="22"', 'width="18" height="18"')}</button><button type="button" id="wbmf" aria-label="Next project">${IC.fwd.replace('width="22" height="22"', 'width="18" height="18"')}</button></span>${pill(PL[0], "wbu")}<span class="wb-ic" aria-hidden="true">${IC.share}</span><span class="wb-ic" aria-hidden="true">${IC.plus}</span><button type="button" class="wb-ic" id="wbt" aria-expanded="false" aria-controls="wbo" aria-label="Show all projects">${IC.tabs}</button></div>
<div class="wb-tb" role="tablist" aria-label="Projects">${PL.map((p, i) => `<button type="button" class="wb-tab" role="tab" title="${esc(p.n)}" id="wbtab${i}" aria-controls="wbp${i}" aria-selected="${i ? "false" : "true"}"${i ? ' tabindex="-1"' : ""}><i aria-hidden="true"></i><span>${esc(p.n)}</span></button>`).join("")}</div>
<div class="wb-vw">${PL.map((p, i) => `<div role="tabpanel" id="wbp${i}" aria-labelledby="wbtab${i}"${i ? " hidden" : ""}><img src="${dsh(p)}" width="1280" height="800" alt="Homepage of ${esc(p.n)}" loading="lazy" decoding="async"></div>`).join("")}</div>
<div class="wb-ovl" id="wbo" role="region" aria-label="All projects" inert><div class="wb-og">${cards(false)}</div><div class="wb-ob">${PL.length} tabs<button type="button">Done</button></div></div>
</div></div></div></div>
<div class="wb-ph"><div class="wb-ip"><div class="wb-ps"><div class="wb-is" aria-hidden="true"></div>
<div class="wb-sb" aria-hidden="true"><span>9:41</span><span><svg width="18" height="12" viewBox="0 0 18 12" fill="currentColor"><rect x="0" y="8" width="3" height="4" rx="1"/><rect x="5" y="5" width="3" height="7" rx="1"/><rect x="10" y="2.5" width="3" height="9.5" rx="1"/><rect x="15" y="0" width="3" height="12" rx="1"/></svg><svg width="26" height="12" viewBox="0 0 26 12" fill="none"><rect x=".5" y=".5" width="22" height="11" rx="3.5" stroke="currentColor" opacity=".45"/><rect x="2" y="2" width="19" height="8" rx="2.2" fill="currentColor"/><path d="M24 4v4" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" opacity=".45"/></svg></span></div>
<div class="wb-trk" id="wbtrk" role="region" aria-roledescription="carousel" aria-label="Projects, swipe sideways" tabindex="0">${PL.map((p, i) => `<section class="wb-sl" aria-roledescription="slide" aria-label="${esc(p.n)}, ${i + 1} of ${PL.length}"><div class="wb-pv${MSHOT.has(p.s) ? "" : " wb-fit"}"><img src="${msh(p)}" width="${MSHOT.has(p.s) ? 485 : 1280}" height="${MSHOT.has(p.s) ? 835 : 800}" alt="Homepage of ${esc(p.n)}" loading="lazy" decoding="async"></div><div class="wb-ad">${pill(p)}</div></section>`).join("")}</div>
<div class="wb-bar"><button type="button" id="wbpb" aria-label="Previous project">${IC.back}</button><button type="button" id="wbpf" aria-label="Next project">${IC.fwd}</button><span aria-hidden="true">${IC.share.replace('width="18" height="18"', 'width="22" height="22"')}</span><span aria-hidden="true">${IC.book}</span><button type="button" id="wbpt" aria-expanded="false" aria-controls="wbpo" aria-label="Show all projects">${IC.tabs.replace('width="18" height="18"', 'width="22" height="22"')}</button></div>
<div class="wb-hb"><i></i></div>
<div class="wb-ovl" id="wbpo" role="region" aria-label="All projects" inert><div class="wb-og">${cards(true)}</div><div class="wb-pb"><span class="pl" aria-hidden="true">${IC.plus.replace('width="18" height="18"', 'width="22" height="22"')}</span><span>${PL.length} Tabs</span><button type="button">Done</button></div><div class="wb-hb o"><i></i></div></div>
</div></div><p class="wb-hint">Swipe the page sideways to glide between sites. Tap the tabs button for all ${PL.length}.</p></div><div class="wb-cap" id="wbcap" aria-live="polite"></div></div>`;
(() => {
  const behavior = RM ? "auto" : "smooth";
  /* caption under the device: which project, what it is, what I did, and a plain link */
  const capEl = $("#wbcap");
  const setCap = n => { const p = PL[n]; capEl.innerHTML = `<div class="wb-cm"><h3>${esc(p.n)}</h3><p class="wb-cr">${esc(p.part)} <span aria-hidden="true">·</span> ${esc(p.w)}</p></div><p class="wb-cd">${esc(p.d)}</p><div class="wb-cl"><ul>${p.f.split(", ").map(x => `<li>${esc(x)}</li>`).join("")}</ul><a href="${esc(p.u)}" target="_blank" rel="noopener noreferrer">Visit site${IC.go}<span class="sr-only"> (opens in a new tab)</span></a></div>`; };
  setCap(0);
  /* overview grid: shared by both devices */
  const overview = (btn, ovl, onPick, current) => {
    const done = $("button", $(".wb-ob, .wb-pb", ovl));
    let loaded = false;
    const set = on => {
      if (on && !loaded) { loaded = true; $$("img[data-src]", ovl).forEach(im => { im.src = im.dataset.src; }); }
      ovl.classList.toggle("open", on); ovl.inert = !on; btn.setAttribute("aria-expanded", on);
      if (on) { const cs = $$(".wb-oc", ovl), c = current(); cs.forEach((b, i) => { if (i === c) b.setAttribute("aria-current", "true"); else b.removeAttribute("aria-current"); }); (cs[c] || cs[0]).focus({ preventScroll: true }); }
    };
    btn.addEventListener("click", () => { const on = !ovl.classList.contains("open"); set(on); if (!on) btn.focus(); });
    done.addEventListener("click", () => { set(false); btn.focus(); });
    ovl.addEventListener("keydown", e => { if (e.key === "Escape") { e.stopPropagation(); set(false); btn.focus(); } });
    $$(".wb-oc", ovl).forEach(b => b.addEventListener("click", () => { onPick(+b.dataset.i); set(false); btn.focus(); }));
    return set;
  };
  /* Mac: tabs along the top */
  const tabs = $$(".wb-tab"), panels = $$(".wb-vw > div"), tb = $(".wb-tb"), u = $("#wbu");
  const mb = $("#wbmb"), mf = $("#wbmf");
  let cur = 0;
  const pick = (n, focus) => {
    cur = n;
    tabs.forEach((b, i) => { const on = i === n; b.setAttribute("aria-selected", on); b.tabIndex = on ? 0 : -1; });
    panels.forEach((p, i) => { p.hidden = i !== n; });
    const p = PL[n]; u.href = p.u; $(".wb-uh", u).textContent = host(p.u); $(".sr-only", u).textContent = `Visit ${p.n}, opens in a new tab`;
    const t = tabs[n];
    if (t.offsetLeft < tb.scrollLeft || t.offsetLeft + t.offsetWidth > tb.scrollLeft + tb.clientWidth) tb.scrollTo({ left: t.offsetLeft - (tb.clientWidth - t.offsetWidth) / 2, behavior });
    setCap(n);
    mb.disabled = n === 0; mf.disabled = n === PL.length - 1;
    if (focus) t.focus();
  };
  tabs.forEach((b, i) => {
    b.addEventListener("click", () => pick(i));
    b.addEventListener("keydown", e => { const k = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (k) { e.preventDefault(); pick((i + k + tabs.length) % tabs.length, true); } else if (e.key === "Home") { e.preventDefault(); pick(0, true); } else if (e.key === "End") { e.preventDefault(); pick(tabs.length - 1, true); } });
  });
  mb.addEventListener("click", () => pick(cur - 1)); mf.addEventListener("click", () => pick(cur + 1));
  pick(0);
  overview($("#wbt"), $("#wbo"), n => pick(n), () => cur);
  /* iPhone: pages glide sideways and snap */
  const trk = $("#wbtrk"), slide = () => Math.max(0, Math.min(PL.length - 1, Math.round(trk.scrollLeft / (trk.clientWidth || 1))));
  const go = n => trk.scrollTo({ left: n * trk.clientWidth, behavior });
  const pb = $("#wbpb"), pf = $("#wbpf");
  let shown = 0;
  const sync = () => { const n = slide(); if (n !== shown) { shown = n; setCap(n); } pb.disabled = n === 0; pf.disabled = n === PL.length - 1; };
  pb.addEventListener("click", () => go(slide() - 1)); pf.addEventListener("click", () => go(slide() + 1));
  trk.addEventListener("scroll", sync, { passive: true }); sync();
  overview($("#wbpt"), $("#wbpo"), go, slide);
  const po = $("#wbpo");
  new MutationObserver(() => { trk.inert = po.classList.contains("open"); }).observe(po, { attributes: true, attributeFilter: ["class"] });
})();
const SYM = { "PHP": "Ph", "Laravel": "Lv", "CodeIgniter 3": "Ci", "MySQL": "My", "REST APIs": "Rs", "HTML5 and CSS3": "Hc", "JavaScript": "Js", "jQuery": "jQ", "Bootstrap": "Bs", "Tailwind CSS": "Tw", "Flutter": "Fl", "QA and release testing": "Qa", "Deployment": "Dp", "Security hardening": "Sc", "AI-assisted development": "Ai" };
{ let n = 0; $("#kit").innerHTML = `<div class="plg" aria-hidden="true">${BINS.map((b, c) => `<span class="c${c}"><i></i>${esc(b[0])}</span>`).join("")}</div><ul class="ptb">${BINS.map((b, c) => b[1].map(t => `<li class="pt c${c}"><span class="n" aria-hidden="true">${++n}</span><span class="sy" aria-hidden="true">${esc(SYM[t] || t.slice(0, 2))}</span><span class="nm"><span class="sr-only">${esc(b[0])}: </span>${esc(t)}</span></li>`).join("")).join("")}</ul>`; }
$("#track").innerHTML = [...SKILLS, ...SKILLS].map(s => `<span>${esc(s)}</span>`).join("");
$("#yr").textContent = new Date().getFullYear();

/* hero name: letters rise one by one */
/* extruded type: the word is stacked as layers that step back in depth and darken towards the back */
const mixc = (a, b, t) => a.map((v, i) => Math.round(v + (b[i] - v) * t));
function extrude(host, word, d0, front, back, n, br) {
  const inner = '<span class="clipw">' + [...word].map((c, i) => `<span class="l" style="--d:${i + d0}">${c}</span>` + (br && i === 3 ? '<br class="mbr">' : "")).join("") + '</span>';
  let h = "";
  for (let k = n; k >= 0; k--) h += `<span class="xl${k ? " xb" : ""}" style="--k:${k};color:rgb(${mixc(front, back, k / n).join(",")})">${inner}</span>`;
  host.innerHTML = h;
}
extrude($("#nm"), "sreehari", 0, [241, 242, 249], [23, 31, 184], 16, true);
extrude($("#sn"), "shiji", 8, [214, 251, 75], [12, 14, 31], 14, false);
const hero = $(".hero");
/* the entrance itself is started by the "canvas build" block below */
if (RM) { $$(".name .l").forEach(l => { l.style.opacity = 1; l.style.transform = "none"; }); $(".me").style.opacity = 1; }

/* revolve: the name, surname and portrait turn in 3D with the pointer */
if (!RM && matchMedia("(hover:hover) and (min-width:901px)").matches) {
  const world = $("#world"); let tx = 0, ty = 0, x = 0, y = 0, raf = 0;
  const step = () => {
    x += (tx - x) * .08; y += (ty - y) * .08;
    world.style.setProperty("--rx", x.toFixed(3)); world.style.setProperty("--ry", y.toFixed(3));
    raf = (Math.abs(tx - x) > .002 || Math.abs(ty - y) > .002) ? requestAnimationFrame(step) : 0;
  };
  const kick = () => { if (!raf) raf = requestAnimationFrame(step); };
  hero.addEventListener("pointermove", e => { const r = hero.getBoundingClientRect(); tx = ((e.clientX - r.left) / r.width - .5) * 2; ty = ((e.clientY - r.top) / r.height - .5) * 2; kick(); });
  hero.addEventListener("pointerleave", () => { tx = ty = 0; kick(); });
}

/* statement words light up as you scroll */
const st = $("#statement");
st.innerHTML = st.textContent.trim().split(/\s+/).map(w => `<span class="w">${esc(w)}</span>`).join(" ");
const words = $$(".w", st);
function lit() {
  const r = st.getBoundingClientRect(), vh = innerHeight;
  const p = Math.min(1, Math.max(0, (vh * .85 - r.top) / (vh * .45 + r.height * .5)));
  const n = Math.round(p * words.length);
  words.forEach((w, i) => w.classList.toggle("on", RM || i < n));
}
addEventListener("scroll", lit, { passive: true }); addEventListener("resize", lit); lit();

/* dock: appears after the hero, marks the section in view */
const dock = $("#dock"), links = $$("a:not(.go)", dock);
new IntersectionObserver(([e]) => dock.classList.toggle("show", !e.isIntersecting), { threshold: .35 }).observe(hero);
const secs = links.map(a => $("#" + a.dataset.go));
const sIO = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) links.forEach((a, i) => a.classList.toggle("on", secs[i] === e.target)); }), { rootMargin: "-45% 0px -50% 0px" });
secs.forEach(s => s && sIO.observe(s));

/* contact */
const form = $("#brief"), errBox = $("#errs"), note = $("#fnote"), sendBtn = $("#sendbtn");
const fields = { name: $("#fn"), email: $("#fe"), message: $("#fm") };
const NAME_RE = /^[\p{L}\p{M}][\p{L}\p{M} .'’-]*$/u;
const rules = {
  name: v => v.length < 2 || v.length > 80 ? "Enter your name (2 to 80 characters)." : !NAME_RE.test(v) ? "Use letters, spaces, dots, apostrophes and hyphens only." : "",
  email: v => !v || v.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v) ? "Enter a valid email address." : "",
  message: v => v.length < 10 ? "Tell me a little more (at least 10 characters)." : v.length > 2000 ? "Keep it under 2000 characters." : ""
};
let shown = {};
function showErrors(errs) {
  shown = { ...errs };
  errBox.innerHTML = "";
  Object.entries(fields).forEach(([k, el]) => el.setAttribute("aria-invalid", shown[k] ? "true" : "false"));
  Object.values(shown).forEach(m => { const li = document.createElement("li"); li.textContent = m; errBox.appendChild(li); });
}
function validate() {
  const errs = {};
  Object.entries(fields).forEach(([k, el]) => { const m = rules[k](el.value.trim()); if (m) errs[k] = m; });
  return errs;
}
Object.entries(fields).forEach(([k, el]) => {
  el.addEventListener("blur", () => {
    if (!el.value.trim()) return;
    const m = rules[k](el.value.trim()), next = { ...shown };
    if (m) next[k] = m; else delete next[k];
    showErrors(next);
  });
  el.addEventListener("input", () => {
    if (shown[k] && !rules[k](el.value.trim())) { const next = { ...shown }; delete next[k]; showErrors(next); }
  });
});
/* The page is static (GitHub Pages), so the form posts to Web3Forms, which emails each message to me.
   Until a real access key is filled in, the form says so instead of failing. */
const KEY = (form.querySelector('[name="access_key"]') || {}).value || "";
const endpointReady = /^https:\/\//.test(form.getAttribute("action") || "") && KEY && !/^YOUR/i.test(KEY);
const setBusy = b => { sendBtn.disabled = b; sendBtn.querySelector("span").textContent = b ? "Sending" : "Send brief"; };
form.addEventListener("submit", async e => {
  e.preventDefault();
  note.textContent = "";
  const errs = validate();
  showErrors(errs);
  if (Object.keys(errs).length) { const first = Object.keys(fields).find(k => errs[k]); if (first) fields[first].focus(); return; }
  if (!endpointReady) { note.innerHTML = 'The form is not connected yet. Email me at <a href="mailto:' + EMAIL + '">' + EMAIL + '</a>.'; return; }
  setBusy(true);
  try {
    const res = await fetch(form.action, { method: "POST", body: new FormData(form), headers: { Accept: "application/json" } });
    let data = null; try { data = await res.json(); } catch (x) {}
    if (data && data.success) {
      form.innerHTML = '<div class="done" role="status" tabindex="-1"><h3>Message sent.</h3><p>Thanks. I will reply to <strong></strong> by email.</p></div>';
      form.querySelector("strong").textContent = fields.email.value.trim();
      form.querySelector(".done").focus();
      return;
    }
    note.innerHTML = 'Your message could not be sent. Email me at <a href="mailto:' + EMAIL + '">' + EMAIL + '</a>.';
  } catch (x) {
    note.innerHTML = 'Could not reach the server. Email me at <a href="mailto:' + EMAIL + '">' + EMAIL + '</a>.';
  }
  setBusy(false);
});
$("#copy").addEventListener("click", async e => {
  try { await navigator.clipboard.writeText(EMAIL); e.target.textContent = "Copied"; } catch (x) { e.target.textContent = "Press Ctrl+C on the address"; }
  setTimeout(() => e.target.textContent = "Copy address", 2200);
});


/* ===== What I can take on: an index with a live panel ===== */
const GLYPH = [
  i => `<svg viewBox="0 0 400 200"><rect x="40" y="14" width="320" height="172" rx="22" fill="none" stroke="#0c0e1f" stroke-width="5"/><rect x="40" y="14" width="320" height="38" rx="19" fill="#0c0e1f"/><circle cx="68" cy="33" r="6" fill="#d6fb4b"/><circle cx="90" cy="33" r="6" fill="#d6fb4b"/><rect x="64" y="72" width="128" height="92" rx="14" fill="#2a35f5"/><rect x="208" y="72" width="128" height="40" rx="12" fill="#0c0e1f"/><rect x="208" y="124" width="128" height="40" rx="12" fill="#f1f2f9"/></svg>`,
  i => `<svg viewBox="0 0 400 200"><rect x="92" y="10" width="110" height="184" rx="24" fill="#2a35f5"/><rect x="198" y="26" width="110" height="170" rx="24" fill="#0c0e1f" transform="rotate(8 253 111)"/><rect x="128" y="22" width="38" height="8" rx="4" fill="#d6fb4b"/><circle cx="147" cy="110" r="22" fill="#d6fb4b"/><rect x="226" y="60" width="54" height="10" rx="5" fill="#d6fb4b" transform="rotate(8 253 111)"/><rect x="226" y="84" width="40" height="10" rx="5" fill="#f1f2f9" transform="rotate(8 253 111)"/></svg>`,
  i => `<svg viewBox="0 0 400 200"><path d="M96 100 H304" stroke="#0c0e1f" stroke-width="5" stroke-dasharray="2 12" stroke-linecap="round"/><circle cx="84" cy="100" r="52" fill="#2a35f5"/><circle cx="316" cy="100" r="52" fill="#0c0e1f"/><circle cx="200" cy="100" r="16" fill="#f1f2f9" stroke="#0c0e1f" stroke-width="5"/><path d="M66 100h36M92 88l12 12-12 12" stroke="#d6fb4b" stroke-width="6" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M334 100h-36M308 88l-12 12 12 12" stroke="#d6fb4b" stroke-width="6" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
  i => `<svg viewBox="0 0 400 200"><path d="M150 14 L172 78 L236 100 L172 122 L150 186 L128 122 L64 100 L128 78 Z" fill="#2a35f5"/><path d="M290 24 L300 56 L332 66 L300 76 L290 108 L280 76 L248 66 L280 56 Z" fill="#0c0e1f"/><path d="M322 128 L328 146 L346 152 L328 158 L322 176 L316 158 L298 152 L316 146 Z" fill="#f1f2f9"/></svg>`,
  i => `<svg viewBox="0 0 400 200"><circle cx="200" cy="100" r="86" fill="none" stroke="#0c0e1f" stroke-width="30" stroke-dasharray="60 41"/><circle cx="200" cy="100" r="86" fill="none" stroke="#2a35f5" stroke-width="30" stroke-dasharray="60 41" stroke-dashoffset="-50"/><circle cx="200" cy="100" r="34" fill="#f1f2f9"/><circle cx="200" cy="100" r="14" fill="#ff6a3d"/></svg>`,
  i => `<svg viewBox="0 0 400 200"><g fill="#0c0e1f"><rect x="120" y="34" width="190" height="22" rx="11"/><rect x="120" y="89" width="150" height="22" rx="11"/><rect x="120" y="144" width="170" height="22" rx="11"/></g><g stroke="#d6fb4b" stroke-width="6" fill="none" stroke-linecap="round" stroke-linejoin="round"><circle cx="70" cy="45" r="26" fill="#2a35f5" stroke="none"/><circle cx="70" cy="100" r="26" fill="#2a35f5" stroke="none"/><circle cx="70" cy="155" r="26" fill="#ff6a3d" stroke="none"/><path d="M58 45l8 8 15-16M58 100l8 8 15-16"/><path d="M60 145l20 20M80 145l-20 20" stroke="#0c0e1f"/></g></svg>`
];
const accEl = $("#svc");
accEl.innerHTML = SERVICES.map((s, i) => `<details class="it" name="svc"${i === 0 ? " open" : ""}><summary>${esc(s[0])}</summary><div class="body"><div class="g">${GLYPH[i](i)}</div><p class="sd">${esc(s[1])}</p><ul class="chips">${s[2].split(", ").map(x => `<li>${esc(x)}</li>`).join("")}</ul></div></details>`).join("");
const items = $$(".it", accEl);
items.forEach(d => {
  $$(".g svg>*", d).forEach((n, k) => n.style.setProperty("--k", k));
  d.addEventListener("toggle", () => {
    if (!d.open) return;
    items.forEach(o => { if (o !== d) o.open = false; });
    d.classList.remove("swap"); void d.offsetWidth; if (!RM) d.classList.add("swap");
  });
});
items[0].classList.add("swap");

/* ===== How a build moves (phones and tablets): a stepper, one card at a time ===== */
(() => {
  const el = $("#stepper"); if (!el) return;
  let k = 0;
  el.innerHTML = `<div class="seg" role="tablist" aria-label="Build steps">${LEGS.map((l, i) => `<button type="button" role="tab" id="sg${i}" aria-controls="sgcard"><i></i><span>${esc(l[0])}</span></button>`).join("")}</div><div class="scard" id="sgcard" role="tabpanel" aria-live="polite"></div>`;
  const seg = $$(".seg button", el), card = $("#sgcard", el);
  function show(i, focus) {
    k = i;
    seg.forEach((b, j) => { b.classList.toggle("on", j === i); b.classList.toggle("done", j < i); b.setAttribute("aria-selected", j === i); b.tabIndex = j === i ? 0 : -1; });
    const l = LEGS[i];
    card.setAttribute("aria-labelledby", "sg" + i);
    card.innerHTML = `<div class="big" aria-hidden="true">${i + 1}</div><h3>${esc(l[0])}</h3><p>${esc(l[1])}</p><div class="snav"><button type="button" class="back"${i === 0 ? " disabled" : ""}>Back</button><button type="button" class="next"${i === LEGS.length - 1 ? " disabled" : ""}>Next</button></div>`;
    $(".back", card).onclick = () => show(k - 1);
    $(".next", card).onclick = () => show(k + 1);
    card.classList.remove("swap"); void card.offsetWidth; if (!RM) card.classList.add("swap");
    if (focus) seg[i].focus();
  }
  seg.forEach((b, i) => b.addEventListener("click", () => show(i)));
  el.addEventListener("keydown", e => {
    const i = seg.indexOf(document.activeElement); if (i < 0) return;
    const n = { ArrowRight: i + 1, ArrowLeft: i - 1, Home: 0, End: seg.length - 1 }[e.key];
    if (n === undefined || n < 0 || n >= seg.length) return; e.preventDefault(); show(n, true);
  });
  el.hidden = false; document.documentElement.classList.add("stepper-on");
  show(0);
})();

/* ===== How a build moves: a road that draws itself ===== */
$("#steps").innerHTML = LEGS.map((l, i) => `<li class="leg"><i class="pin">${i + 1}</i><div class="lt"><h3>${esc(l[0])}</h3><p>${esc(l[1])}</p></div></li>`).join("");
const road = $("#road"), rbase = $("#rbase"), rprog = $("#rprog"), rider = $("#rider"), legs = $$(".leg", road);
let rlen = 0, rpts = [];
function drawRoad() {
  const rr = road.getBoundingClientRect();
  rpts = $$(".pin", road).map(p => { const r = p.getBoundingClientRect(); return [r.left - rr.left + r.width / 2, r.top - rr.top + r.height / 2]; });
  let d = `M${rpts[0][0]} ${rpts[0][1] - 40} L${rpts[0][0]} ${rpts[0][1]}`;
  for (let i = 1; i < rpts.length; i++) { const [x0, y0] = rpts[i - 1], [x1, y1] = rpts[i], k = (y1 - y0) * .62; d += ` C${x0} ${y0 + k} ${x1} ${y1 - k} ${x1} ${y1}`; }
  const L = rpts[rpts.length - 1]; d += ` L${L[0]} ${L[1] + 50}`;
  rbase.setAttribute("d", d); rprog.setAttribute("d", d);
  rlen = rprog.getTotalLength(); rprog.style.strokeDasharray = rlen;
  rideRoad();
}
function rideRoad() {
  if (!rlen) return;
  const r = road.getBoundingClientRect(), vh = innerHeight;
  const p = RM ? 1 : Math.min(1, Math.max(0, (vh * .62 - r.top) / (r.height + vh * .05)));
  rprog.style.strokeDashoffset = rlen * (1 - p);
  const pt = rprog.getPointAtLength(rlen * p); rider.setAttribute("cx", pt.x); rider.setAttribute("cy", pt.y);
  rider.style.opacity = p > 0 && p < 1 ? 1 : (p >= 1 ? 1 : 0);
  legs.forEach((l, i) => l.classList.toggle("on", RM || pt.y >= rpts[i][1] - 6 && p > 0));
}
(document.fonts && document.fonts.ready ? document.fonts.ready : Promise.resolve()).then(drawRoad);
addEventListener("resize", drawRoad); addEventListener("scroll", rideRoad, { passive: true }); addEventListener("load", drawRoad);

/* ===== Where I've worked: axis and bars ===== */
const JC = ["var(--lime)", "var(--cobalt)"];
$("#log").innerHTML = JOBS.map((j, i) => `<li class="bk k${i}"><p class="yr">${esc(j[0])}</p><h3>${esc(j[1])}</h3><p class="org">${esc(j[2])}</p><p class="d">${esc(j[3])}</p></li>`).join("");

/* ===== Questions: a conversation ===== */
$("#qa").innerHTML = FAQ.map((f, i) => `<div class="qitem"><button class="q" aria-expanded="false" aria-controls="a${i}">${esc(f[0])}</button><div class="a" id="a${i}" role="region" hidden><img src="img/sreehari-avatar.webp" alt="" width="44" height="44" loading="lazy"><div class="bub"><span class="typing" aria-hidden="true"><i></i><i></i><i></i></span><p>${esc(f[1])}</p></div></div></div>`).join("");
$$(".q").forEach(q => q.addEventListener("click", () => {
  const a = document.getElementById(q.getAttribute("aria-controls")), open = q.getAttribute("aria-expanded") === "true";
  if (open) { q.setAttribute("aria-expanded", "false"); a.hidden = true; a.classList.remove("done"); clearTimeout(a._t); return; }
  q.setAttribute("aria-expanded", "true"); a.hidden = false; a.classList.remove("done");
  if (RM) a.classList.add("done"); else { clearTimeout(a._t); a._t = setTimeout(() => a.classList.add("done"), 750); }
}));


/* menu (phones and tablets) */
(() => {
  const btn = $("#menuBtn"), menu = $("#menu"), x = $("#menuX");
  if (!btn || !menu) return;
  const inert = on => ["#main", ".hero", "#dock", ".foot"].forEach(q => { const e = $(q); if (e) e.inert = on; });
  const links = () => $$("a, button", menu);
  function open() {
    menu.hidden = false; void menu.offsetWidth;
    menu.classList.add("open"); btn.setAttribute("aria-expanded", "true");
    document.body.classList.add("menu-open"); inert(true);
    setTimeout(() => x.focus(), 50);
  }
  function close(refocus = true) {
    menu.classList.remove("open"); btn.setAttribute("aria-expanded", "false");
    document.body.classList.remove("menu-open"); inert(false);
    setTimeout(() => { if (!menu.classList.contains("open")) menu.hidden = true; }, RM ? 0 : 700);
    if (refocus) btn.focus();
  }
  btn.addEventListener("click", open);
  x.addEventListener("click", () => close());
  menu.addEventListener("click", e => { if (e.target === menu) { close(); return; } const a = e.target.closest("a"); if (a) close(false); });
  addEventListener("keydown", e => {
    if (!menu.classList.contains("open")) return;
    if (e.key === "Escape") { e.preventDefault(); close(); return; }
    if (e.key !== "Tab") return;
    const l = links(), first = l[0], last = l[l.length - 1];
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  });
  matchMedia("(min-width:1241px)").addEventListener("change", e => { if (e.matches && menu.classList.contains("open")) close(false); });
})();

/* observer callbacks can arrive a frame late, so reveals check where the element is now before they arm or play */
const inView = el => { const r = el.getBoundingClientRect(); return r.bottom > 0 && r.top < innerHeight; };

/* the reveals below start per section: the first visit to a section belongs to the opening sequence, every later one to them */
const SCOPES = "#say, #services, #work, #process, #kit-sec, #about, #career, #faq, #contact, .foot";
const revealStarters = [], startReveals = scope => revealStarters.forEach(f => f(scope));

/* scroll motion: reveals and the work stack */
(() => {
  if (RM || !("IntersectionObserver" in window)) return;
  /* every reveal replays: it resets once fully off-screen (on the side it left by) and plays again on the way back */
  const tg = new Map();
  const hide = el => {
    if (!el.classList.contains("in")) return;
    const p = el.parentElement.getBoundingClientRect(), r = el.getBoundingClientRect();
    el.style.transition = "none"; el.classList.remove("in"); el.classList.toggle("ft", (r.height ? r.bottom : p.bottom) < 0);
    void el.offsetWidth; el.style.transition = "";
  };
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting && inView(e.target)) (tg.get(e.target) || []).forEach(k => k.classList.add("in")); }), { threshold: .12, rootMargin: "0px 0px -6% 0px" });
  const xio = new IntersectionObserver(es => es.forEach(e => { if (!e.isIntersecting && !inView(e.target)) (tg.get(e.target) || []).forEach(hide); }), { threshold: 0 });
  const below = el => el.getBoundingClientRect().top > innerHeight * .9;
  const watch = (t, el) => { tg.set(t, [...(tg.get(t) || []), el]); io.observe(t); xio.observe(t); };
  const mark = (scope, sel, cls, stagger) => $$(sel).forEach((el, i) => {
    if (el.closest(SCOPES) !== scope || !el.getClientRects().length) return;
    el.classList.add(cls); if (stagger) el.style.setProperty("--d", (i % 6) * .08 + "s");
    if (!below(el)) el.classList.add("in");
    watch(cls === "rvh" || cls === "rvp" ? el.parentElement : el, el);
  });
  revealStarters.push(scope => {
    mark(scope, "h2.big, h2.huge", "rvh");
    mark(scope, ".head .sub, .say .statement, .services .sv-left .sub, .services .acc, .about .txt > *:not(h2), .kit .ptw, .contact .direct, .career .blocks, .faq .chat", "rv", true);
    mark(scope, ".about .portrait", "rvp");
  });
  const mk = () => $$("#stack .proj").forEach(c => { if (c.dataset.mo) return; c.dataset.mo = 1; if (below(c)) { c.classList.add("rvw"); io.observe(c); } });


  let raf = 0;
  const tick = () => {
    raf = 0;
    const cards = $$("#stack .proj");
    cards.forEach((c, i) => {
      const st = parseFloat(getComputedStyle(c).top) || 0;
      const q = Math.max(0, Math.min(1, (c.getBoundingClientRect().top - st) / (innerHeight * .85)));
      c.style.setProperty("--s", i % 2 ? 1 : -1);
      c.style.setProperty("--q", Math.pow(q, 1.4).toFixed(3));
      c.style.setProperty("--tx", innerWidth < 700 ? "14vw" : "26vw");
      c.style.setProperty("--tr", innerWidth < 700 ? "4deg" : "7deg");
      const n = cards[i + 1]; if (!n) { c.style.setProperty("--p", 0); return; }
      const d = n.getBoundingClientRect().top - c.getBoundingClientRect().top;
      const p = Math.max(0, Math.min(1, 1 - d / (c.offsetHeight * .95)));
      c.style.setProperty("--p", p.toFixed(3));
    });
  };
  const req = () => { if (!raf) raf = requestAnimationFrame(tick); };
  addEventListener("scroll", req, { passive: true }); addEventListener("resize", req); req();
})();

/* cinematic reveals: every card, tile, step and bubble enters on its own, in order.
   Uses the independent translate/scale properties, so no element's own transform is touched,
   and strips its classes once settled so hover transitions behave as before. */
(() => {
  if (RM || !("IntersectionObserver" in window)) return;
  const below = el => el.getBoundingClientRect().top > innerHeight * .92;
  const G = [
    [".say .trio > div", "", .12],
    [".services .acc .it", "", .08],
    [".flow .leg", "alt", .1],
    [".kit .plg span", "s", .06],
    [".kit .pt", "s", .035],
    [".career .lhd .note", "", 0],
    [".career .bk", "alt", .12],
    [".faq .qitem", "l", .07],
    [".faq .chat > .a.done", "l", 0],
    [".contact .sent", "", 0],
    [".contact .send", "", 0],
    [".contact .fine", "", 0],
    [".foot .fbar > span:first-child", "l", 0],
    [".foot .fup", "p", 0],
    [".about .links li", "s", .1],
    [".flow .stepper > *", "", .08],
    [".flow .seg button", "s", .07],
    [".flow .scard > *", "l", .1],
    [".foot .fmeta > *", "", .1]
  ];
  const CL = ["cv", "cv-l", "cv-r", "cv-s", "cv-p", "ft", "in"];
  const pending = new Set(), info = new WeakMap(), timers = new WeakMap();
  /* settled elements drop their classes so hover transitions behave as before; leaving the screen arms them again */
  const reveal = vis => vis.filter(el => pending.has(el) && inView(el)).sort((a, b) => (a.compareDocumentPosition(b) & 4) ? -1 : 1).forEach((el, i) => {
    pending.delete(el); clearTimeout(timers.get(el));
    const d = Math.min(i * info.get(el).st, .42);
    el.style.setProperty("--d", d + "s");
    el.classList.add("in");
    timers.set(el, setTimeout(() => { if (!inView(el)) return hide(el); el.classList.remove(...CL); el.style.removeProperty("--d"); }, (d + 1.9) * 1000));
  });
  const hide = el => {
    if (pending.has(el)) return;
    clearTimeout(timers.get(el));
    const up = el.getBoundingClientRect().bottom < 0;
    el.style.transition = "none"; el.style.setProperty("--d", "0s");
    el.classList.remove("in"); el.classList.add("cv", info.get(el).v); el.classList.toggle("ft", up);
    void el.offsetWidth; el.style.transition = "";
    pending.add(el);
  };
  const io = new IntersectionObserver(es => reveal(es.filter(e => e.isIntersecting).map(e => e.target)), { threshold: .15, rootMargin: "0px 0px -8% 0px" });
  const xio = new IntersectionObserver(es => es.forEach(e => { if (!e.isIntersecting && !inView(e.target)) hide(e.target); }), { threshold: 0 });
  revealStarters.push(scope => G.forEach(([sel, v, st]) => $$(sel).forEach((el, i) => {
    if (el.closest(SCOPES) !== scope) return;
    if (el.matches(".trio > div") && getComputedStyle(el.parentElement).overflowX !== "visible") return;
    if (!el.getClientRects().length) return;
    info.set(el, { v: v === "alt" ? (i % 2 ? "cv-r" : "cv-l") : v ? "cv-" + v : "cv", st: st || .08 });
    if (below(el)) { el.classList.add("cv", info.get(el).v); pending.add(el); }
    io.observe(el); xio.observe(el);
  })));
  /* the very end of the page can never reach the inset trigger line, so flush what is left in view there */
  let fr = 0;
  const flush = () => {
    fr = 0;
    if (!pending.size || innerHeight + scrollY < document.documentElement.scrollHeight - 4) return;
    reveal([...pending].filter(el => el.parentElement.getBoundingClientRect().top < innerHeight));
  };
  addEventListener("scroll", () => { if (!fr) fr = requestAnimationFrame(flush); }, { passive: true });
})();

/* ===== Opening sequence: the site opens as a blank sheet and is designed in front of you, once per page load =====
   1. White sheet, message, then one cursor drags out the hero frame, pours the colour and places each layer.
   2. Going down the page, each section is framed and its parts are sketched, then filled in, the first time it is reached.
   Once a section is built and has left the screen it is handed to the normal reveals above for good.
   Skipped on any input, off for reduced motion, and never blocks reading. */
(() => {
  const root = document.documentElement, sheet = $("#sheet");
  const open = () => root.classList.add("open");
  if (RM || !("IntersectionObserver" in window) || !document.body.animate) { open(); hero.classList.add("go"); $$(SCOPES).forEach(startReveals); return; }

  const OUT = "cubic-bezier(.2,.8,.2,1)", SEL = "#2a35f5", LIME = "#d6fb4b";
  const phone = () => innerWidth < 701;
  const mk = (cls, parent, html = "") => { const e = document.createElement("div"); e.className = cls; e.innerHTML = html; parent.appendChild(e); return e; };
  const layer = mk("cv-layer", document.body); layer.setAttribute("aria-hidden", "true");
  const box = el => { const r = el.getBoundingClientRect(); return { x: r.left + scrollX, y: r.top + scrollY, w: r.width, h: r.height }; };
  /* boxes hug the words, not the full-width block they sit in */
  const snug = (el, k) => {
    if (k !== "type" && k !== "text") return box(el.matches(".qitem") ? $(".q", el) : el);
    const g = document.createRange(); g.selectNodeContents(el); const t = g.getBoundingClientRect();
    return t.width ? { x: t.left + scrollX, y: t.top + scrollY, w: t.width, h: t.height } : box(el);
  };
  const play = (el, kf, o) => el.animate(kf, { easing: OUT, fill: "backwards", ...o });

  /* a selection box: drawn from its top left corner, held while the layer lands, then let go */
  const wire = (b, { delay = 0, hold = 420, color = SEL, img = false, pad = 5 } = {}) => {
    const e = mk("cv-wire" + (img ? " img" : ""), layer);
    e.style.cssText = `left:${b.x - pad}px;top:${b.y - pad}px;width:${b.w + pad * 2}px;height:${b.h + pad * 2}px;--c:${color}`;
    play(e, [{ width: "0px", height: "0px", opacity: 0 }, { opacity: 1, offset: .2 }, { width: b.w + pad * 2 + "px", height: b.h + pad * 2 + "px", opacity: 1 }], { duration: 380, delay });
    e.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 320, delay: delay + 380 + hold, fill: "forwards" }).finished.then(() => e.remove(), () => e.remove());
    return e;
  };
  /* an alignment guide, the line a design tool shows when two layers share an edge */
  const guide = (x, y, len, vertical, delay = 0) => {
    const e = mk("cv-guide", layer);
    e.style.cssText = vertical ? `left:${x}px;top:${y}px;width:1.5px;height:${len}px;transform-origin:50% 0` : `left:${x}px;top:${y}px;width:${len}px;height:1.5px;transform-origin:0 50%`;
    const s = vertical ? "scaleY" : "scaleX";
    play(e, [{ transform: s + "(0)", opacity: 1 }, { transform: s + "(1)", opacity: 1, offset: .4 }, { transform: s + "(1)", opacity: 1, offset: .72 }, { transform: s + "(1)", opacity: 0 }], { duration: 900, delay, fill: "both" }).finished.then(() => e.remove(), () => e.remove());
  };

  /* the one cursor: whoever is building this page */
  const cur = mk("cv-cur", layer, '<svg viewBox="0 0 24 24" width="24" height="24"><path d="M4 2.5 20 11l-7 2.2L9.6 20z" fill="#0c0e1f" stroke="#fff" stroke-width="1.6" stroke-linejoin="round"/></svg><b>Sreehari</b>');
  let cx = 0, cy = 0, moves = [], idle = 0;
  const put = (x, y) => { cx = x; cy = y; cur.style.transform = `translate(${x}px,${y}px)`; };
  const glide = (pts, each = 340, delay = 0) => {
    moves.forEach(clearTimeout); clearTimeout(idle); moves = [];
    if (!cur.classList.contains("on")) { put(pts[0][0] + 90, pts[0][1] + 110); void cur.offsetWidth; cur.classList.add("on"); }
    cur.style.transition = `transform ${each}ms cubic-bezier(.45,.05,.2,1),opacity .25s`;
    pts.forEach((p, i) => moves.push(setTimeout(() => put(p[0], p[1]), delay + i * (each + 40))));
    idle = setTimeout(() => cur.classList.remove("on"), delay + pts.length * (each + 40) + 700);
  };

  /* ---------- sections ---------- */
  const FRAMES = { say: "Approach", services: "Services", work: "Work", process: "Process", "kit-sec": "Toolkit", about: "About", career: "Career", faq: "FAQ", contact: "Contact" };
  /* selector, how it lands: type (text box), text (paragraph), card (dropped in place), img (placeholder first), panel (drawn shape), dup (duplicated along) */
  const PARTS = [
    ["h2.big, h2.huge", "type"],
    [".say .statement, .head .sub, .services .sv-left .sub, .career .lhd .note, .about .txt > p, .contact .sent, .contact .fine", "text"],
    [".say .trio > div, .services .acc .it, .flow .leg, .flow .stepper > *, .career .bk, .faq .chat > .a.done, .faq .qitem, .contact .send, .contact .direct, .foot .fbar > span, .foot .fmeta > *", "card"],
    [".work .wb-mac, .work .wb-ph, .about .portrait", "img"],
    [".work .wb-cap", "text"],
    [".kit .panel, .career .ledger, .contact .shell", "panel"],
    [".kit .plg span, .kit .pt, .about .links li", "dup"]
  ];
  const kind = new Map();
  PARTS.forEach(([sel, k]) => $$(sel).forEach(el => {
    if (!el.getClientRects().length) return;
    if (el.matches(".trio > div") && getComputedStyle(el.parentElement).overflowX !== "visible") el = el.parentElement;  /* swipe rail on phones: one part */
    if (!kind.has(el)) kind.set(el, k);
  }));
  const dark = el => { const p = el.closest(".panel, .ledger, .shell, .foot"); if (!p || p === el) return false; const m = getComputedStyle(p).backgroundColor.match(/[\d.]+/g) || [255, 255, 255]; if (m[3] !== undefined && +m[3] < .5) return false; return +m[0] * .3 + +m[1] * .59 + +m[2] * .11 < 130; };
  const LAND = {
    type: [{ clipPath: "inset(-12% 100% -12% -2%)" }, { clipPath: "inset(-12% -2% -12% -2%)" }],
    text: [{ clipPath: "inset(0 0 100% 0)", opacity: .2 }, { clipPath: "inset(0 0 -4% 0)", opacity: 1 }],
    card: [{ opacity: 0, translate: "22px 26px", scale: .965 }, { opacity: 1, offset: .45 }, { opacity: 1, translate: "0 0", scale: 1 }],
    img: [{ opacity: 0, scale: .985 }, { opacity: 1, scale: 1 }],
    panel: [{ clipPath: "inset(0 100% 100% 0 round 22px)" }, { clipPath: "inset(-14px -14px -14px -14px round 22px)" }]
  };
  const TIME = { type: 620, text: 620, card: 560, img: 620, panel: 720, dup: 420 };
  const show = el => { kind.delete(el); el.classList.remove("cv-wait"); io.unobserve(el); };
  const order = (a, b) => (a.compareDocumentPosition(b) & 4) ? -1 : 1;

  function build(els) {
    const fresh = els.filter(el => kind.has(el)).sort(order);
    if (!fresh.length) return;
    const stops = []; let t = 0, prev = null, wires = 0, dups = [];
    fresh.forEach(el => {
      const k = kind.get(el), b = snug(el, k), y = b.y - scrollY;
      show(el);
      if (y + b.h < 0 || y > innerHeight * 1.5) return;                       /* already passed: just be there */
      const color = dark(el) ? LIME : SEL;
      if (k === "dup") {
        const p = prev && prev.k === "dup" && prev.par === el.parentElement ? prev.b : b;
        play(el, [{ opacity: 0, translate: `${p.x - b.x}px ${p.y - b.y}px` }, { opacity: 1, offset: .3 }, { opacity: 1, translate: "0 0" }], { duration: TIME.dup, delay: t + 120 });
        dups.push(b); t = Math.min(t + 38, 900);
      } else {
        const land = k === "panel" ? 40 : 230;
        if (wires++ < 9) wire(b, { delay: t, hold: k === "img" ? 420 : 260, color, img: k === "img", pad: k === "panel" ? 0 : 5 });
        play(el, LAND[k], { duration: TIME[k], delay: t + land });
        if (k === "type") { const c = mk("cv-caret", layer); c.style.cssText = `left:${b.x}px;top:${b.y}px;height:${b.h}px;--c:${color}`; play(c, [{ transform: "none", opacity: 1 }, { transform: `translateX(${b.w}px)`, opacity: 1, offset: .92 }, { transform: `translateX(${b.w}px)`, opacity: 0 }], { duration: TIME.type + 60, delay: t + land, fill: "both" }).finished.then(() => c.remove(), () => c.remove()); }
        if (stops.length < 4) stops.push([Math.min(b.x + b.w, scrollX + innerWidth - 90), Math.min(b.y + b.h, scrollY + innerHeight - 60)]);
        t = Math.min(t + (k === "panel" ? 260 : 95), 900);
      }
      prev = { k, b, par: el.parentElement };
    });
    if (dups.length > 2) {
      const x = Math.min(...dups.map(b => b.x)), y = Math.min(...dups.map(b => b.y)), r = Math.max(...dups.map(b => b.x + b.w)), m = Math.max(...dups.map(b => b.y + b.h));
      wire({ x, y, w: r - x, h: m - y }, { hold: t + 200, color: dark(fresh[fresh.length - 1]) ? LIME : SEL });
      if (stops.length < 4) stops.push([Math.min(r, scrollX + innerWidth - 90), Math.min(m, scrollY + innerHeight - 60)]);
    }
    /* guide along whatever edge the parts really share */
    const cards = fresh.filter(el => el.isConnected).map(box);
    if (cards.length > 1 && !dups.length) {
      const a = cards[cards.length - 2], z = cards[cards.length - 1];
      if (Math.abs(a.y - z.y) < 2) guide(Math.min(a.x, z.x) - 30, a.y - 5, Math.abs(a.x - z.x) + z.w + 60, false, 260);
      else if (Math.abs(a.x - z.x) < 2) guide(a.x - 5, a.y - 24, z.y + z.h - a.y + 48, true, 260);
    }
    if (stops.length) glide(stops, 280);
    handover();
  }
  const io = new IntersectionObserver(es => build(es.filter(e => e.isIntersecting).map(e => e.target)), { rootMargin: "0px 0px -17% 0px" });

  const drawFrame = sec => {
    const b = box(sec), w = Math.round(b.w), h = Math.round(b.h), g = phone() ? 3 : 7;
    const e = mk("cv-frame", layer, `<span><b>${FRAMES[sec.id]}</b> ${w} × ${h}</span>`);
    e.style.cssText = `left:${b.x + g}px;top:${b.y + 2}px;width:${b.w - g * 2}px;height:${b.h - 4}px`;
    play(e, [{ width: "0px", height: "0px" }, { width: b.w - g * 2 + "px", height: b.h - 4 + "px" }], { duration: 800 });
    e.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 500, delay: 1900, fill: "forwards" }).finished.then(() => e.remove(), () => e.remove());
  };
  const fio = new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return;
    fio.unobserve(e.target); if (e.boundingClientRect.bottom > innerHeight * .3) drawFrame(e.target);
  }), { rootMargin: "0px 0px -18% 0px" });

  /* keyboard focus, printing and the very end of the page never wait for a trigger line */
  document.addEventListener("focusin", e => { [...kind.keys()].filter(el => el.contains(e.target)).forEach(show); });
  addEventListener("beforeprint", () => [...kind.keys()].forEach(show));
  let fr = 0;
  addEventListener("scroll", () => { if (!fr && kind.size) fr = requestAnimationFrame(() => { fr = 0; if (innerHeight + scrollY > root.scrollHeight - 6) build([...kind.keys()].filter(el => el.getBoundingClientRect().top < innerHeight)); }); }, { passive: true });

  /* a section goes to the normal reveals once every part of it is built and it is off screen */
  const waiting = new Set($$(SCOPES));
  const handover = () => {
    waiting.forEach(sc => {
      if (inView(sc) || [...kind.keys()].some(el => el.closest(SCOPES) === sc && el.getClientRects().length)) return;
      waiting.delete(sc); hio.unobserve(sc); startReveals(sc);
    });
    if (!waiting.size) setTimeout(() => layer.remove(), 2600);
  };
  const hio = new IntersectionObserver(es => { if (es.some(e => !e.isIntersecting)) handover(); });

  const startSections = () => {
    kind.forEach((k, el) => { el.classList.add("cv-wait"); io.observe(el); });
    waiting.forEach(sc => { hio.observe(sc); if (FRAMES[sc.id]) fio.observe(sc); });
  };

  /* ---------- opening ---------- */
  const nav = performance.getEntriesByType && performance.getEntriesByType("navigation")[0];
  const back = (nav && nav.type === "back_forward") || /\/(privacy|terms)(\.html)?$/.test(document.referrer.split(/[?#]/)[0]) && document.referrer.startsWith(location.origin);
  let over = false, wake = [], pour = null, frame = null;
  const EV = ["wheel", "touchmove", "keydown", "pointerdown"];
  const rest = ms => over ? Promise.resolve() : new Promise(r => { const t = setTimeout(r, ms); wake.push(() => { clearTimeout(t); r(); }); });
  const finish = () => {
    if (over) return; over = true;
    EV.forEach(n => removeEventListener(n, finish));
    wake.forEach(f => f()); wake = [];
    hero.style.clipPath = ""; hero.classList.add("poured", "go");
    if (frame) { const f = frame; f.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 300, fill: "forwards" }).finished.then(() => f.remove(), () => f.remove()); }
    open(); if (pour) pour.remove();
    /* coming back from Privacy or Terms is not a fresh opening: straight to the normal reveals */
    if (back) { $$(SCOPES).forEach(startReveals); layer.remove(); } else startSections();
  };
  if (back || scrollY > 60 || document.hidden || performance.now() > 8000) { root.classList.add("quick"); finish(); return; }
  EV.forEach(n => addEventListener(n, finish, { passive: true }));

  (async () => {
    const t0 = performance.now(), me = $(".me");
    /* the message stays only as long as the fonts and the portrait need, within limits */
    await Promise.race([Promise.all([document.fonts ? document.fonts.ready : 0, me.decode ? me.decode().catch(() => 0) : 0]), rest(3000)]);
    await rest(Math.max(0, 1050 - (performance.now() - t0)));
    if (over) return;
    sheet.classList.add("grid");
    await rest(380); if (over) return;

    /* drag out the hero frame */
    const b = box(hero);
    frame = mk("cv-frame hero-f", layer, "<span><b>Home</b> <i></i></span>");
    frame.style.cssText = `left:${b.x}px;top:${b.y}px;width:0;height:0`;
    const size = $("i", frame);
    clearTimeout(idle); cur.style.transition = "opacity .25s"; put(b.x + 2, b.y + 2); cur.classList.add("on");
    await rest(160);
    await new Promise(done => {
      const s = performance.now(), D = 820;
      const step = now => {
        if (over) return done();
        const q = Math.min(1, Math.max(0, (now - s) / D)), e = q < .5 ? 4 * q * q * q : 1 - Math.pow(-2 * q + 2, 3) / 2, ey = Math.pow(e, 1.18);
        const w = b.w * e, h = b.h * ey;
        frame.style.width = w + "px"; frame.style.height = h + "px";
        hero.style.clipPath = `inset(0 ${b.w - w}px ${b.h - h}px 0 round 22px)`;
        size.textContent = `${Math.round(w)} × ${Math.round(h)}`;
        size.parentElement.style.opacity = w > 130 ? 1 : 0;
        put(Math.min(b.x + w, scrollX + innerWidth - 20), Math.min(b.y + h, scrollY + innerHeight - 24));
        q < 1 ? requestAnimationFrame(step) : done();
      };
      requestAnimationFrame(step);
    });
    if (over) return;
    await rest(120); if (over) return;

    /* pour the colour in from where the cursor let go */
    hero.style.clipPath = "none"; hero.classList.add("draft");
    pour = mk("pour", hero);
    const R = Math.hypot(b.w, b.h) + 40;
    pour.animate([{ clipPath: "circle(0px at 100% 100%)" }, { clipPath: `circle(${R}px at 100% 100%)` }], { duration: 760, easing: "cubic-bezier(.5,0,.2,1)", fill: "forwards" });
    await rest(420); if (over) return;
    hero.classList.add("poured");
    $("span", frame).classList.add("off");

    /* place the layers: boxes run just ahead of the entrance each layer already has */
    hero.classList.add("go");
    const ph = phone(), q = s => box($(s)), at = (s, ms, o) => { const r = q(s); wire(r, { delay: ms, color: LIME, hold: 420, ...o }); return [Math.min(r.x + r.w, b.x + b.w - 100), Math.min(r.y + r.h, b.y + b.h - 40, innerHeight - 40)]; };
    const mb = q(".me"), mv = { x: Math.max(mb.x, b.x + 14), y: mb.y, w: 0, h: 0 };
    mv.w = Math.min(mb.x + mb.w, b.x + b.w - 14) - mv.x; mv.h = Math.min(mb.y + mb.h, b.y + b.h - 14) - mv.y;
    const pts = [at("#nm .xl:not(.xb) .clipw", 0)];
    wire(mv, { delay: 330, color: LIME, img: true, hold: 460 });
    guide(mv.x + mv.w / 2, b.y, b.h, true, 200);
    pts.push([mv.x + mv.w * .8, mv.y + mv.h * .5], at("#sn .xl:not(.xb) .clipw", 640, { hold: 460 }));
    pts.push(at(".hero .badge", 1050));
    at(".hero .bar", 880, { pad: ph ? -4 : -10 });
    pts.push(at(".hero .cta .btn", 1380)); at(".hero .sc", 1180);
    glide(pts, 330, 60);
    await rest(1850); if (over) return;
    finish();
  })();
})();

/* hero: layers drift at different speeds as it scrolls away, and its entrance plays again on the way back */
(() => {
  const hero = $(".hero"); if (RM || !hero) return;
  let raf = 0;
  const run = () => { raf = 0; hero.style.setProperty("--hp", Math.max(0, Math.min(1, scrollY / hero.offsetHeight)).toFixed(3)); };
  addEventListener("scroll", () => { if (!raf) raf = requestAnimationFrame(run); }, { passive: true }); run();
  if ("IntersectionObserver" in window) new IntersectionObserver(([e]) => {
    if (!hero.classList.contains("go")) return;
    if (!e.isIntersecting) { hero.classList.remove("go"); hero.classList.add("re"); }
  }, { threshold: 0 }).observe(hero);
  new IntersectionObserver(([e]) => { if (e.isIntersecting && hero.classList.contains("re")) { void hero.offsetWidth; hero.classList.add("go"); } }, { threshold: .02 }).observe(hero);
})();

/* section headings drift sideways against the scroll: centred when mid-screen */
(() => {
  if (RM) return;
  const hs = $$("h2.big, h2.huge"); if (!hs.length) return;
  let raf = 0;
  const run = () => {
    raf = 0;
    const amp = innerWidth < 701 ? 8 : innerWidth < 1025 ? 22 : 48;
    hs.forEach((h, i) => {
      const r = h.getBoundingClientRect();
      if (r.bottom < -200 || r.top > innerHeight + 200) return;
      const p = Math.max(0, Math.min(1, (r.top + r.height / 2) / innerHeight));
      h.style.setProperty("--hx", ((p - .5) * amp * (i % 2 ? 1 : -1)).toFixed(1) + "px");
    });
  };
  const req = () => { if (!raf) raf = requestAnimationFrame(run); };
  addEventListener("scroll", req, { passive: true }); addEventListener("resize", req); run();
})();

/* speech bubble in the hero: three questions, the answer types itself out. The full answer always holds its space, so nothing jumps. */
(() => {
  const ask = $("#ask"); if (!ask) return;
  const out = $(".ask-b p", ask), live = $(".sr-only", ask), qs = $$("button", ask);
  let t = 0;
  const say = (b, announce) => {
    clearInterval(t);
    const txt = b.dataset.a; qs.forEach(q => q.setAttribute("aria-pressed", q === b));
    if (announce) live.textContent = txt;
    if (RM) { out.textContent = txt; return; }
    out.innerHTML = "<span></span><i></i>"; const on = out.firstChild, off = out.lastChild; let n = 0; off.textContent = txt;
    t = setInterval(() => { n += 2; on.textContent = txt.slice(0, n); off.textContent = txt.slice(n); if (n >= txt.length) clearInterval(t); }, 32);
  };
  qs.forEach(b => b.addEventListener("click", () => say(b, true)));
  /* speaks first once the opening is over and the bubble is on screen */
  const root = document.documentElement, first = () => setTimeout(() => say(qs[0], false), 700);
  if (root.classList.contains("open")) first();
  else { const mo = new MutationObserver(() => { if (root.classList.contains("open")) { mo.disconnect(); first(); } }); mo.observe(root, { attributes: true, attributeFilter: ["class"] }); }
})();

/* place the surname right under the name, whatever the breakpoint */
(() => {
  const sn = $("#sn"), nm = $("#nm"), intro = $(".hero .intro"), ask = $("#ask"); if (!sn || !nm) return;
  /* lockup: both words set to one width and stacked as a block on the left, the portrait stands on the right.
     The block takes the height the intro leaves free, so it is as large as the window allows without touching either. */
  const lockup = () => {
    const nameEl = $(".name"), W = hero.clientWidth, H = hero.clientHeight, big = innerWidth > 700, u = W / 354;
    nameEl.style.fontSize = sn.style.fontSize = "100px";
    const w1 = $(".xl:not(.xb) .clipw", nm).offsetWidth / 100, w2 = $(".xl:not(.xb) .clipw", sn).offsetWidth / 100;
    const CAP = .747, tall = CAP / w1 + (CAP - .03) / w2;                       /* block height down to the last baseline, per px of width */
    const x = big ? parseFloat(getComputedStyle($(".bar")).paddingLeft) : u * 18, top = big ? Math.max(70, H * .1) : u * 50;
    const room = intro.offsetTop - top, hr = hero.getBoundingClientRect(), span = el => { const g = document.createRange(); g.selectNodeContents(el); return g.getBoundingClientRect(); };
    let bw = big ? Math.min(W * .46, (room - 22) / tall) : u * 232;
    /* the tail of the j hangs from two thirds along. If the job title reaches under it, set the title a touch smaller;
       if that would shrink it too much, make the block smaller and leave room for the tail instead */
    /* phones: on short screens the portrait moves up, so the name shrinks with the space above it and the hair never covers the letters */
    if (!big) { const m = $(".me"); m.style.cssText = ""; bw = Math.min(bw, bw * (m.offsetTop - top) / (u * 202)); }
    const role = $(".role", intro); role.style.fontSize = "";
    let nameTop = top, full = 0;
    const Q = 1500 / 1430, text = Math.max(span($(".pitch", intro)).right, $(".cta .plain", intro).getBoundingClientRect().right) - hr.left - hero.clientLeft;
    /* wide windows: the portrait stands on the centre line of the frame and fills its height; the shirt may slip up to 60px behind the intro text */
    const centre = big && W > 1235, cw = centre ? Math.min(H * 1.01, (W / 2 - text + 60) / .47) : 0;
    if (big) {
      const fit = bw * .65 / span(role).width;
      if (fit < 1 && fit > .85) role.style.fontSize = parseFloat(getComputedStyle(role).fontSize) * fit + "px";
      else if (fit < 1) bw = Math.min(bw, (room - 12) / (tall + .18 / w2));
      /* wide windows: the name steps back so the portrait and the bubble get their share; it sits just above the job title */
      if (W > 1100) { role.style.fontSize = ""; full = bw; bw = Math.min(bw * .82, centre ? W / 2 - cw * .227 - x - W * .014 : 1e4); nameTop = Math.max(top, intro.offsetTop - 14 - bw * (tall + .18 / w2)); nameTop -= (nameTop - top) * (centre ? .7 : .35); }
    }
    const f1 = bw / w1, f2 = bw / w2;
    nameEl.style.fontSize = f1 + "px"; nameEl.style.left = x - f1 * .022 + "px"; nameEl.style.top = nameTop + "px";
    sn.style.fontSize = f2 + "px"; sn.style.left = x - f2 * .022 + "px"; sn.style.top = nameTop + f1 * CAP - f2 * .03 + "px"; sn.style.width = "";
    /* the portrait stands right beside the block, as large as the space to its right allows, hair level with the menu, or under it where the links would touch it.
       .227 and .47 are half the width of the hair and of the shoulders; Q is how much its depth (70 of 1500) enlarges it. */
    const me = $(".me");
    const badge = $(".hero .badge"); badge.style.cssText = "";
    if (!big) { me.style.cssText = ""; if (ask) ask.classList.remove("on"); return; }
    /* the whole portrait shows, hair to shirt pocket: its height is what is left between the menu line and the bottom edge */
    const nav = $(".topnav"), near = x + bw + W * (full ? .032 : .022), room2 = Math.min((W - text) / .93, (W * .765 - x - (full || bw)) / .452);
    let head = nav.offsetWidth ? 46 : 26, pw = Math.min(H - head, room2);
    if (nav.offsetWidth && nav.getBoundingClientRect().left - hr.left - hero.clientLeft - 14 < near + pw * .307) { head = 86; pw = Math.min(H - head, room2); }
    if (centre) pw = cw;
    /* upright tablets: the portrait takes nine tenths of the frame height and stands to the right, both shoulders inside */
    const tab = W <= 1100 && matchMedia("(orientation:portrait)").matches;
    if (tab) pw = Math.min(H * .895, W * .66);
    head = centre ? Math.max(2, H - pw) : H - pw;
    const mid = centre ? W / 2 : tab ? W - pw * .478 : Math.max(near + pw * .227, text - (W > 1100 ? 2 : 40) + pw * .47);
    me.style.height = pw / Q + "px"; me.style.bottom = "auto";
    me.style.left = W / 2 + (mid - W / 2) / Q + "px"; me.style.top = H / 2 + (head - H / 2) / Q + "px";
    /* speech bubble: fills the space right of the hair, its tail at the height of the mouth; it grows upwards, the questions stay put */
    if (!ask) return;
    const ax = mid + pw * .235 + 34, aw = Math.min(505, W - ax - Math.max(24, W * .028));
    ask.classList.toggle("on", aw >= 168);
    ask.style.cssText = `left:${ax}px;width:${aw}px;top:${head + pw * .43}px;--f:${Math.max(17, Math.min(38, aw * .088))}px`;
    /* badge: large, in the open corner under the questions, between the shoulder and the right edge */
    if (aw < 168) return;
    const under = ask.offsetTop + $(".ask-q", ask).offsetTop + $(".ask-q", ask).offsetHeight, sh = mid + pw * .5;
    const bs = Math.min(W * .16, 300, H - under - 38, W - sh - 34);
    if (bs > 104) badge.style.cssText = `width:${bs}px;top:auto;right:auto;bottom:18px;left:${Math.max(sh + 10, Math.min(W * .855 - bs / 2, W - bs - 24))}px`;
  };
  const place = () => {
    if (hero.classList.contains("lockup")) return lockup();
    const nameEl = $(".name"), fs = parseFloat(getComputedStyle(nameEl).fontSize);
    const big = matchMedia("(min-width:701px)").matches;
    if (big) {
      /* large screens: the surname is anchored to the portrait, so it lands on the shoulder the same way at every window size
         (measured on the approved Extrude concept). It sits just behind the portrait (z 60 vs 70), so the shoulder clips its left edge. */
      const me = $(".me"), Z = 110, P = 1500;
      const cx = hero.clientWidth / 2, cy = hero.clientHeight / 2, sm = P / (P - 70), sz = P / (P - Z);
      const PW = me.offsetWidth * sm, PH = me.offsetHeight * sm;
      const PR = cx + (me.offsetWidth / 2) * sm, PT = cy + (me.offsetTop - cy) * sm;
      const under = nameEl.offsetTop + nm.offsetTop + nm.offsetHeight + hero.clientTop + fs * .03; /* never tucked into the name */
      let tp0 = Math.max(PT + .4816 * PH, under), lp = PR - .115 * PW + Math.max(0, tp0 - (PT + .4816 * PH)) * .6; /* same spot against the shoulder; lower down the shoulder slopes out, so follow it */
      let fp = Math.min(.2822 * PW, (hero.clientWidth - 24 - lp) / 1.45); /* narrow windows shrink the word, never shift it onto the shirt */
      let tp = tp0 + (.2822 * PW - fp) * .25;
      if (matchMedia("(max-width:1100px) and (orientation:portrait)").matches) {
        /* portrait tablets: the free pocket right of the shoulder, between the name and the badge; the word is as large as that pocket allows */
        const W = hero.clientWidth, bd = $(".badge");
        lp = .655 * W; const rp = W - 22;
        tp = under + fs * .02; const bm = (bd ? bd.offsetTop : hero.clientHeight) - 8;
        fp = Math.max(40, Math.min((rp - lp) / 1.5, (bm - tp) / .92)); tp0 = tp;
      }
        sn.style.fontSize = (fp / sz) + "px";
      sn.style.top = (cy + (tp - cy) / sz) + "px";
      sn.style.left = (cx + (lp - cx) / sz) + "px";
      sn.style.width = (fp / sz * 1.5) + "px";
    } else {
      sn.style.fontSize = fs + "px";
      sn.style.top = (nameEl.offsetTop + nm.offsetTop + nm.offsetHeight + hero.clientTop - fs * .06) + "px";
      sn.style.left = ""; sn.style.width = "";
    }
  };
  place(); addEventListener("resize", place); addEventListener("load", place);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(place);
  setTimeout(place, 600);
})();

/* swipe cards: dots follow the scroll position (phones and tablets) */
(() => {
  const rail = $(".trio"), dots = $$("#tdots i"); if (!rail || !dots.length) return;
  rail.addEventListener("scroll", () => {
    const c = rail.children[1]; if (!c) return;
    const k = Math.min(dots.length - 1, Math.max(0, Math.round(rail.scrollLeft / (c.offsetWidth + 14))));
    dots.forEach((d, j) => d.classList.toggle("on", j === k));
  }, { passive: true });
})();

/* business card: the portrait plays the clip while a contact button is hovered or focused, and rewinds when the pointer leaves */
(() => {
  const card = $(".bcard"), cv = card && $(".bseq", card); if (!cv || RM) return;
  const ctx = cv.getContext("2d"), N = 51, fr = new Array(N);
  const MOV = [0.27,0.41,0.57,0.88,1.11,1.45,1.17,1.65,1.86,2.0,1.61,3.39,5.78,6.8,4.82,5.27,4.63,4.26,3.06,3.07,2.58,2.28,1.57,1.7,1.63,1.36,0.96,1.03,1.15,1.16,0.69,1.11,0.77,0.99,1.0,1.21,1.24,1.37,1.22,1.64,1.6,1.54,1.13,1.12,0.84,0.82,0.66,0.57,0.26,0.25];
  const CUM = [0]; { const m = MOV.reduce((a, b) => a + b) / MOV.length; let tot = 0; const w = MOV.map(v => .35 * v / m + .65); w.forEach(v => tot += v); w.forEach(v => CUM.push(CUM[CUM.length - 1] + v / tot)); }
  let tz = 0, cz = 0, raf = 0, loaded = 0, started = false;
  const draw = () => {
    let j = 1; while (j < N - 1 && CUM[j] < cz) j++;
    const f = (j - 1) + (cz - CUM[j - 1]) / ((CUM[j] - CUM[j - 1]) || 1), A = fr[Math.min(N - 1, Math.max(0, Math.round(f)))];
    if (A) { ctx.imageSmoothingQuality = "high"; ctx.drawImage(A, 0, 0, 192, 192); }
  };
  const step = () => {
    raf = 0; if (loaded < N) { if (tz !== cz) raf = requestAnimationFrame(step); return; }   /* hold at rest until every frame is in, then play */
    cz += (tz - cz) * (tz > cz ? .085 : .12); if (Math.abs(tz - cz) < .002) cz = tz;
    card.classList.toggle("on", cz > .004); if (cz > .004) draw();
    if (cz !== tz) raf = requestAnimationFrame(step);
  };
  const go = v => { tz = v; if (!raf) raf = requestAnimationFrame(step); };
  const load = () => { if (started) return; started = true; for (let i = 0; i < N; i++) { const im = new Image(); im.decoding = "async"; im.onload = () => { fr[i] = im; if (++loaded === N && cz !== tz) go(tz); }; im.src = "img/card/" + String(i).padStart(2, "0") + ".webp"; } };
  const btns = $$(".contact .send .btn, .bcard .acts .btn");
  btns.forEach(b => {
    b.addEventListener("pointerenter", () => { load(); go(1); });
    b.addEventListener("pointerleave", () => { if (!b.matches(":focus-visible")) go(0); });
    b.addEventListener("focus", () => { if (b.matches(":focus-visible")) { load(); go(1); } });
    b.addEventListener("blur", () => go(0));
  });
  if ("IntersectionObserver" in window) new IntersectionObserver(([e]) => { if (e.isIntersecting) { load(); } }, { rootMargin: "600px 0px" }).observe(card);
})();

/* in-page links carry no # in the address bar: they scroll by name and leave the URL alone */
document.addEventListener("click", e => {
  const a = e.target.closest && e.target.closest("a[data-go]");
  if (!a || e.defaultPrevented || e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
  e.preventDefault();
  const id = a.dataset.go, t = id === "top" ? null : document.getElementById(id);
  if (id !== "top" && !t) return;
  if (t) t.scrollIntoView({ behavior: RM ? "auto" : "smooth", block: "start" }); else scrollTo({ top: 0, behavior: RM ? "auto" : "smooth" });
  if (id === "main" && t) { t.setAttribute("tabindex", "-1"); t.focus({ preventScroll: true }); }
});
