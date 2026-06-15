/* ============================================================
   LocalSEO AI — SEO Blog & Content Cluster generator (standalone)
   Pure client-side. No API key. The prompt-engineering logic
   (pillar + supporting cluster, keyword intent, local SEO) is
   encoded directly below. Deterministic output per business.
   ============================================================ */
(function () {
  "use strict";

  /* ---------- helpers ---------- */
  const cap = (s) => (s ? s.charAt(0).toUpperCase() + s.slice(1) : s);
  const lowerFirst = (s) => (s ? s.charAt(0).toLowerCase() + s.slice(1) : s);
  const stripDot = (s) => (s || "").trim().replace(/[.。!]+$/, "");
  const title = (s) => (s || "").toLowerCase().split(/\s+/).filter(Boolean).map(cap).join(" ");
  const MINOR = new Set(["a", "an", "and", "the", "or", "but", "of", "for", "to", "in", "on", "at", "by", "with", "vs", "from", "as", "into", "over"]);
  function headline(s) { const w = (s || "").trim().split(/\s+/).filter(Boolean); return w.map((word, i) => { const lw = word.toLowerCase(); return i !== 0 && i !== w.length - 1 && MINOR.has(lw) ? lw : cap(lw); }).join(" "); }
  const esc = (s) => String(s == null ? "" : s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  const slug = (s) => (s || "").toLowerCase().trim().replace(/[^a-z0-9\s-]/g, "").replace(/\s+/g, "-").replace(/-+/g, "-").replace(/^-|-$/g, "");
  function formatList(arr) { arr = (arr || []).filter(Boolean); if (!arr.length) return ""; if (arr.length === 1) return arr[0]; if (arr.length === 2) return arr[0] + " and " + arr[1]; return arr.slice(0, -1).join(", ") + ", and " + arr[arr.length - 1]; }
  function parseList(raw, max) { if (!raw || !raw.trim()) return []; let p = raw.split(/[,;\n]+/).map((s) => s.trim()).filter(Boolean); if (p.length === 1 && / and /i.test(p[0])) p = p[0].split(/\s+and\s+/i).map((s) => s.trim()).filter(Boolean); return max ? p.slice(0, max) : p; }
  function seedFrom(str) { let h = 2166136261; str = String(str || ""); for (let i = 0; i < str.length; i++) { h ^= str.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; }
  function mulberry32(a) { return function () { a |= 0; a = (a + 0x6d2b79f5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
  function rngFrom(s) { return mulberry32(seedFrom(s)); }

  /* ---------- knowledge ---------- */
  const SEO_PROFILES = {
    "Clinic":             { noun: "clinic",             prof: "specialists",   who: "patients",  trustWord: "trusted",       goalVerb: "book a consultation", svc: ["consultations & checkups", "diagnostics", "treatments", "procedures", "follow-up care"] },
    "Salon":              { noun: "salon",              prof: "senior stylists", who: "clients", trustWord: "premium",       goalVerb: "book an appointment", svc: ["haircuts & styling", "hair colour", "hair spa & treatments", "facials & skin care", "bridal & party makeup", "manicure & pedicure"] },
    "Cafe":               { noun: "cafe",               prof: "baristas",      who: "guests",    trustWord: "cozy",          goalVerb: "visit or order online", svc: ["specialty coffee", "fresh bakes & desserts", "all-day breakfast", "sandwiches & snacks", "brunch"] },
    "Spa":                { noun: "spa",                prof: "therapists",    who: "guests",    trustWord: "relaxing",      goalVerb: "book a session",      svc: ["massages", "facials", "body treatments", "wellness packages"] },
    "Coaching Institute": { noun: "coaching institute", prof: "mentors",       who: "students",  trustWord: "expert",        goalVerb: "book a demo class",   svc: ["coaching programs", "test prep", "doubt-clearing", "study plans"] },
    "Agency":             { noun: "agency",             prof: "specialists",   who: "clients",   trustWord: "results-driven", goalVerb: "book a free strategy call", svc: ["website design", "branding", "SEO", "social media", "paid ads", "content marketing"] },
    "SaaS":               { noun: "platform",           prof: "experts",       who: "teams",     trustWord: "reliable",      goalVerb: "start a free trial",  svc: ["onboarding", "automation", "integrations", "support"] },
    "Local Service":      { noun: "service",            prof: "professionals", who: "customers", trustWord: "dependable",    goalVerb: "get a quote",         svc: ["consultation", "service visits", "maintenance", "support"] },
    "Restaurant":         { noun: "restaurant",         prof: "chefs",         who: "diners",    trustWord: "popular",       goalVerb: "reserve a table",     svc: ["dine-in", "takeaway", "catering", "special menus"] },
    "Fitness Center":     { noun: "fitness center",     prof: "trainers",      who: "members",   trustWord: "motivating",    goalVerb: "start a free trial",  svc: ["personal training", "group classes", "fitness plans", "nutrition guidance"] },
  };

  const SAMPLE = {
    businessName: "CarePlus Dental Clinic", businessType: "Clinic", location: "Bangalore",
    services: "Dental checkups, teeth cleaning, braces, dental implants, teeth whitening, root canal treatment",
    audience: "Families and professionals in Bangalore looking for trusted dental care",
    primaryKeyword: "best dental clinic in Bangalore",
    secondaryKeywords: "dental implants Bangalore, teeth whitening Bangalore, root canal treatment Bangalore, braces treatment Bangalore",
    intent: "Local", goal: "Get Leads", tone: "Professional", cta: "Book a dental consultation today", supportCount: "5",
  };

  /* ---------- context ---------- */
  function aTrust(p) { return /^[aeiou]/i.test(p.trustWord) ? "an " + p.trustWord : "a " + p.trustWord; }
  function aNoun(noun) { return (/^[aeiou]/i.test(noun) ? "an " : "a ") + noun; }
  function purposeForGoal(goal) { return ({ "Get Leads": "drive enquiries and bookings", "Build Trust": "build trust and authority", "Rank on Google": "rank for local searches", "Educate Customers": "educate and inform readers", "Promote Services": "showcase services and convert" })[goal] || "drive enquiries and bookings"; }

  function ctx(d) {
    const p = SEO_PROFILES[d.businessType] || { noun: "business", prof: "experts", who: "customers", trustWord: "trusted", goalVerb: "get in touch", svc: ["consultation", "services", "support", "follow-up"] };
    const name = d.businessName && d.businessName.trim() ? d.businessName.trim() : "Your Business";
    const loc = d.location ? title(d.location) : "";
    const locLow = loc.toLowerCase();
    const noun = p.noun;
    let services = parseList(d.services, 8); if (!services.length) services = p.svc.slice();
    const primary = (d.primaryKeyword && d.primaryKeyword.trim() ? stripDot(d.primaryKeyword) : `best ${noun} in ${loc || "your city"}`).toLowerCase();
    let secondary = parseList(d.secondaryKeywords).map((s) => s.toLowerCase());
    if (!secondary.length) secondary = services.slice(0, 6).map((s) => `${s.toLowerCase()}${locLow ? " " + locLow : ""}`);
    const audience = d.audience && d.audience.trim() ? lowerFirst(stripDot(d.audience)) : `${p.who} looking for ${aTrust(p)} ${noun}${loc ? " in " + loc : ""}`;
    const intent = d.intent || "Local";
    const goal = d.goal || "Get Leads";
    const tone = d.tone || "Professional";
    const cta = d.cta && d.cta.trim() ? stripDot(d.cta) : `${cap(p.goalVerb)} today`;
    let n = parseInt(d.supportCount, 10); if (!(n >= 3 && n <= 5)) n = 5;
    const pillarTitle = `${headline(primary)}: Services, Cost, and What to Expect`;
    const pillarSlug = `/blog/${slug(primary)}`;
    const rand = rngFrom(name + d.businessType + primary);
    return { d, p, rand, name, loc, locLow, noun, services, primary, secondary, audience, intent, goal, tone, cta, n, pillarTitle, pillarSlug };
  }

  /* ---------- Card 1: Keyword Strategy ---------- */
  function genKeywords(c) {
    const { name, loc, locLow, noun, primary, secondary, intent, goal } = c;
    const localKw = loc ? [`${noun} near me in ${loc}`.toLowerCase(), `affordable ${noun} in ${locLow}`, `best ${noun} in ${locLow}`] : [`${noun} near me`, `affordable ${noun}`, `best ${noun}`];
    const rows = [{ kw: primary, intent: "Local + Commercial", purpose: `Pillar blog + homepage; position ${name} as the top choice and ${purposeForGoal(goal)}` }];
    secondary.forEach((k) => rows.push({ kw: k, intent: intent === "Informational" ? "Informational" : "Local + Commercial", purpose: "Service page / supporting blog; capture searches for this service" }));
    localKw.forEach((k) => rows.push({ kw: k, intent: "Local + Transactional", purpose: "Booking & contact pages; capture ready-to-act 'near me' searches" }));
    const tableRows = rows.map((r) => `<tr><td><b>${esc(r.kw)}</b></td><td><span class="pill-intent">${esc(r.intent)}</span></td><td>${esc(r.purpose)}</td></tr>`).join("");
    const html = `<p>Search intent: <b>${esc(intent)}</b> · Content purpose: <b>${esc(purposeForGoal(goal))}</b>. Every page targets keywords from this strategy so the content stays focused and easy for Google to understand.</p><h5>Primary keyword</h5><p class="big">${esc(primary)}</p><h5>Keyword table</h5><div class="table-wrap"><table class="data-table"><thead><tr><th>Keyword</th><th>Intent</th><th>Purpose</th></tr></thead><tbody>${tableRows}</tbody></table></div>`;
    const text = `KEYWORD STRATEGY — ${name}\nPrimary keyword: ${primary}\n\nKeyword | Intent | Purpose\n` + rows.map((r) => `${r.kw} | ${r.intent} | ${r.purpose}`).join("\n");
    return { id: "seoKeywords", icon: "🔑", title: "Keyword Strategy", html, text, count: rows.length + " keywords" };
  }

  /* ---------- supporting topics ---------- */
  function supportingTopics(c) {
    const { services, loc, noun, n, rand } = c;
    const tpl = (svc) => {
      const t = headline(svc);
      const opts = [
        { title: `${t} ${loc ? "Cost in " + loc : "Cost"}: A Complete Guide`, intent: "Commercial" },
        { title: `${t}${loc ? " in " + loc : ""}: Process, Cost, and Recovery`, intent: "Commercial" },
        { title: `${t}${loc ? " in " + loc : ""}: Is It Worth It?`, intent: "Commercial / Informational" },
        { title: `Everything You Need to Know About ${t}${loc ? " in " + loc : ""}`, intent: "Informational" },
      ];
      const ch = opts[Math.floor(rand() * opts.length)];
      return { title: ch.title, keyword: `${svc.toLowerCase()}${loc ? " in " + loc.toLowerCase() : ""}`, intent: ch.intent, svc };
    };
    let topics = services.slice(0, n).map(tpl);
    if (topics.length >= 3) topics[topics.length - 1] = { title: `How to Choose the Right ${cap(noun)}${loc ? " in " + loc : ""}`, keyword: `how to choose ${aNoun(noun)}${loc ? " in " + loc.toLowerCase() : ""}`, intent: "Informational / Commercial", svc: null };
    const fillers = [
      { title: `How Often Should You Visit ${aNoun(noun)}?`, keyword: `how often visit ${noun}`, intent: "Informational", svc: null },
      { title: `${cap(noun)} Prices${loc ? " in " + loc : ""}: What to Expect`, keyword: `${noun} prices${loc ? " " + loc.toLowerCase() : ""}`, intent: "Commercial", svc: null },
    ];
    let fi = 0;
    while (topics.length < n && fi < fillers.length) topics.push(fillers[fi++]);
    return topics.slice(0, n);
  }

  /* ---------- Card 2: Content Cluster Plan ---------- */
  function genCluster(c) {
    const { name, pillarTitle, pillarSlug, primary, n } = c;
    const topics = supportingTopics(c);
    const rows = topics.map((t) => `<tr><td><b>${esc(t.title)}</b></td><td>${esc(t.keyword)}</td><td><code>/blog/${esc(slug(t.title))}</code></td></tr>`).join("");
    const html = `<h5>Pillar blog (the hub)</h5><div class="sub-block"><h6>${esc(pillarTitle)}</h6><p class="incl"><b>Target keyword:</b> ${esc(primary)}</p><p class="incl"><b>URL:</b> <code>${esc(pillarSlug)}</code></p><p>The central hub: introduces ${esc(name)}, covers all services, and links out to every supporting blog. All supporting blogs link back to it.</p></div><h5>${n} supporting blogs (the spokes)</h5><div class="table-wrap"><table class="data-table"><thead><tr><th>Supporting blog topic</th><th>Target keyword</th><th>Internal link</th></tr></thead><tbody>${rows}</tbody></table></div><p class="muted" style="font-size:13px;margin-top:12px">Every supporting blog links <b>up</b> to the pillar, and the pillar links <b>down</b> to all spokes — a hub-and-spoke model that builds topical authority.</p>`;
    const text = `CONTENT CLUSTER PLAN — ${name}\n\nPILLAR: ${pillarTitle} (${primary}) -> ${pillarSlug}\n\nSUPPORTING BLOGS:\n` + topics.map((t, i) => `${i + 1}. ${t.title} | keyword: ${t.keyword} | /blog/${slug(t.title)}`).join("\n");
    return { id: "seoCluster", icon: "🗂️", title: "Content Cluster Plan", html, text, count: "1 pillar + " + n };
  }

  /* ---------- Card 3: Pillar Blog Outline ---------- */
  function genPillar(c) {
    const { name, loc, noun, services, primary, pillarSlug, cta } = c;
    const h1 = `${headline(primary)}: Services, Cost, and What to Expect`;
    let seoTitle = `${headline(primary)}: Services & Cost`; if (seoTitle.length > 60) seoTitle = headline(primary);
    let metaDesc = `Looking for the ${primary}? Compare services, costs, and what to expect. ${cta} at ${name}.`; if (metaDesc.length > 158) metaDesc = metaDesc.slice(0, 155).trim() + "…";
    const sections = [
      { h2: "Introduction", h3: ["Who this guide is for", "What you'll learn"] },
      { h2: `Why Choosing the Right ${cap(noun)} Matters`, h3: ["Impact on long-term results", "Comfort, quality, and safety", "Cost and value over time"] },
      { h2: "Services Offered", h3: services.slice(0, 6).map((s) => title(s)) },
      { h2: "What to Expect During Your First Visit", h3: ["Booking and arrival", "The process step by step", "Cost estimate and next steps"] },
      { h2: "Approximate Cost Factors", h3: ["What affects the cost", "Sample ranges (illustrative only)", "How to get an accurate quote"] },
      { h2: `How to Choose the Right ${cap(noun)}${loc ? " in " + loc : ""}`, h3: ["Qualifications and experience", "Range of services", "Hygiene and standards", "Reviews and reputation"] },
      { h2: `Why Choose ${name}`, h3: ["All services under one roof", `Experienced, friendly ${c.p.prof}`, "Transparent pricing", loc ? `Convenient location in ${loc}` : "Easy to reach and book"] },
      { h2: "Frequently Asked Questions (FAQs)", h3: [`How do I find the ${primary}?`, `How much does it cost${loc ? " in " + loc : ""}?`, "Do I need to book or can I walk in?"] },
    ];
    const secHtml = sections.map((s) => `<div class="sub-block"><h6>H2: ${esc(s.h2)}</h6><ul style="margin:6px 0 0 18px;color:var(--ink-2);font-size:14px">${s.h3.map((x) => `<li>H3: ${esc(x)}</li>`).join("")}</ul></div>`).join("");
    const html = `<h5>SEO Title <span class="hint">(${seoTitle.length} chars)</span></h5><p class="big">${esc(seoTitle)}</p><h5>Meta Description <span class="hint">(${metaDesc.length} chars)</span></h5><p>${esc(metaDesc)}</p><h5>URL Slug</h5><p><code>${esc(pillarSlug)}</code></p><h5>H1</h5><p class="big">${esc(h1)}</p><h5>Section structure (H2 / H3)</h5>${secHtml}<h5>CTA section</h5><div class="cta-chip">${esc(cta)} →</div>`;
    const text = `PILLAR BLOG OUTLINE — ${name}\nSEO Title: ${seoTitle}\nMeta Description: ${metaDesc}\nURL: ${pillarSlug}\nH1: ${h1}\n\nSECTIONS:\n` + sections.map((s) => `H2: ${s.h2}\n` + s.h3.map((x) => `  - H3: ${x}`).join("\n")).join("\n") + `\n\nCTA: ${cta}`;
    return { id: "seoPillar", icon: "🏛️", title: "Pillar Blog Outline", html, text };
  }

  /* ---------- Card 4: Long-Form Draft ---------- */
  function genDraft(c) {
    const { name, loc, noun, services, primary, audience, cta, p } = c;
    const svcList = formatList(services.slice(0, 5).map((s) => s.toLowerCase()));
    const intro = `If you're searching for the ${primary}, you're not alone — and the choices can feel overwhelming. This guide breaks down everything in simple terms: the services on offer, what they typically cost, and exactly what to expect, so you can choose with confidence. ${cap(name)}${loc ? ` in ${loc}` : ""} was built for ${audience}, with one goal — to make ${noun} care clear, honest, and stress-free.`;
    const whyP = `Choosing the right ${noun} is about more than a single visit. The right choice saves you time, money, and worry over the long run, while the wrong one often means redo work and frustration. That's why it pays to look for ${p.trustWord} ${p.prof}, modern standards, and pricing you can actually understand.`;
    const svcP = `${cap(name)} offers ${svcList}. Each one is handled by experienced ${p.prof} who take the time to explain your options in plain language — no pressure, no jargon. Whether it's your first visit or your fifth, you'll always know what's happening and why.`;
    const localP = loc ? `Being based in ${loc} means we're easy to reach when you need us, and our content and service are tailored to what people in ${loc} actually search for and care about. If you've been typing "${noun} near me in ${loc}" or "best ${noun} in ${loc.toLowerCase()}", this is exactly the kind of ${p.trustWord} care you're looking for.` : `We make it easy to reach us and get the ${noun} care you need, tailored to what local customers actually search for and care about.`;
    const faqs = [
      [`How do I find the ${primary}?`, `Look for clear qualifications, a full range of services, transparent pricing, and genuine reviews. ${cap(name)} ticks all of these.`],
      [`How much does it cost${loc ? " in " + loc : ""}?`, `Costs vary by service and case. We always give a clear, upfront estimate before anything begins — no surprises.`],
      [`Do I need an appointment?`, `Booking ahead is best so we can give you our full attention, but get in touch and we'll always try to help quickly.`],
    ];
    const html = `<div class="prose"><h4>Introduction</h4><p>${esc(intro)}</p><h4>Why choosing the right ${esc(noun)} matters</h4><p>${esc(whyP)}</p><h4>Our services explained</h4><p>${esc(svcP)}</p><ul>${services.slice(0, 5).map((s) => `<li><b>${esc(title(s))}</b> — done properly, explained clearly, and built around you.</li>`).join("")}</ul><h4>${esc(loc ? "Trusted " + noun + " care in " + loc : "Local " + noun + " care")}</h4><p>${esc(localP)}</p><h4>Frequently asked questions</h4>${faqs.map(([q, a]) => `<p><b>${esc(q)}</b><br>${esc(a)}</p>`).join("")}<h4>Ready to take the next step?</h4><div class="draft-cta">The best way to know exactly what you need — and what it'll cost — is a quick chat with our team. ${esc(cta)} and we'll guide you through everything. 💬</div></div>`;
    const text = `LONG-FORM BLOG DRAFT — ${name}\n\nIntroduction\n${intro}\n\nWhy choosing the right ${noun} matters\n${whyP}\n\nOur services explained\n${svcP}\n\n${loc ? "Trusted care in " + loc : "Local care"}\n${localP}\n\nFAQs\n` + faqs.map(([q, a]) => `Q: ${q}\nA: ${a}`).join("\n\n") + `\n\nCTA: ${cta}`;
    return { id: "seoDraft", icon: "📝", title: "Long-Form Blog Draft", html, text, count: "publish-ready" };
  }

  /* ---------- Card 5: Supporting Blog Outlines ---------- */
  function genSupporting(c) {
    const { name, loc, noun, pillarSlug, cta, n } = c;
    const topics = supportingTopics(c);
    const blocks = topics.map((t, i) => {
      const tslug = slug(t.title);
      let metaTitle = `${t.title} | ${name}`; if (metaTitle.length > 60) metaTitle = t.title.slice(0, 57) + "…";
      let metaDesc = `${t.title}. Read a clear, simple guide and learn what to expect. ${cta}.`; if (metaDesc.length > 158) metaDesc = metaDesc.slice(0, 155).trim() + "…";
      const svcWord = t.svc ? headline(t.svc) : cap(noun);
      const outline = t.svc ? [`What Is ${svcWord}?`, `${svcWord} Cost${loc ? " in " + loc : ""} (Approximate Ranges)`, `What Affects the Cost`, `Benefits & What to Expect`, `Frequently Asked Questions`] : [`Why It Matters`, `Key Things to Check`, `How to Judge Trust & Reputation`, `Understanding Pricing`, `A Simple Checklist`, `Frequently Asked Questions`];
      const anchor = ["the best " + noun + (loc ? " in " + loc.toLowerCase() : ""), "what to look for in a good " + noun, "our complete guide to " + noun + " care"][i % 3];
      return `<div class="sub-block"><h6>${i + 1}. ${esc(t.title)}</h6><p class="incl"><b>Primary keyword:</b> ${esc(t.keyword)} &nbsp;·&nbsp; <b>Intent:</b> <span class="pill-intent">${esc(t.intent)}</span></p><p class="incl"><b>Meta title:</b> ${esc(metaTitle)}</p><p class="incl"><b>Meta description:</b> ${esc(metaDesc)}</p><p class="incl"><b>URL:</b> <code>/blog/${esc(tslug)}</code> &nbsp;·&nbsp; <b>H1:</b> ${esc(t.title)}</p><p class="incl"><b>Outline:</b></p><ul style="margin:4px 0 8px 18px;color:var(--ink-2);font-size:14px">${outline.map((o) => `<li>H2: ${esc(o)}</li>`).join("")}</ul><p class="incl"><b>CTA:</b> ${esc(cta)}</p><p class="incl"><b>Internal link:</b> "${esc(anchor)}" → <code>${esc(pillarSlug)}</code></p></div>`;
    }).join("");
    const text = `SUPPORTING BLOG OUTLINES — ${name}\n\n` + topics.map((t, i) => `${i + 1}. ${t.title}\n   Keyword: ${t.keyword} | Intent: ${t.intent}\n   URL: /blog/${slug(t.title)}\n   CTA: ${cta} | Links to pillar: ${pillarSlug}`).join("\n\n");
    return { id: "seoSupporting", icon: "📚", title: "Supporting Blog Outlines", html: blocks, text, count: n + " blogs" };
  }

  /* ---------- Card 6: Internal Linking Plan ---------- */
  function genLinking(c) {
    const { pillarSlug, cta, noun, loc, name } = c;
    const topics = supportingTopics(c);
    const rows = [];
    const anchorsUp = ["choosing the right " + noun + (loc ? " in " + loc.toLowerCase() : ""), "what to look for in a good " + noun, "finding a trusted " + noun + (loc ? " in " + loc.toLowerCase() : ""), "services and costs explained", "our complete guide"];
    topics.forEach((t, i) => rows.push([`/blog/${slug(t.title)}`, pillarSlug, anchorsUp[i % anchorsUp.length], "Supporting blog links up to the pillar (topical authority)"]));
    topics.forEach((t) => { rows.push([pillarSlug, `/blog/${slug(t.title)}`, t.title.toLowerCase(), "Pillar links down to a supporting blog (spoke)"]); if (t.svc) rows.push([`/blog/${slug(t.title)}`, `/services/${slug(t.svc)}`, "our " + t.svc.toLowerCase() + " service", "Blog passes link equity to the matching service page"]); });
    rows.push([pillarSlug, "/book-appointment", cta, "Primary CTA to convert readers into customers"]);
    const tableRows = rows.map((r) => `<tr><td><code>${esc(r[0])}</code></td><td><code>${esc(r[1])}</code></td><td>${esc(r[2])}</td><td>${esc(r[3])}</td></tr>`).join("");
    const html = `<div class="table-wrap"><table class="data-table"><thead><tr><th>Source Page</th><th>Link To</th><th>Anchor Text</th><th>Purpose</th></tr></thead><tbody>${tableRows}</tbody></table></div><p class="muted" style="font-size:13px;margin-top:12px">Keep anchor text natural and varied — never repeat the exact keyword every time. Every blog ends with: <b>${esc(cta)}</b>.</p>`;
    const text = `INTERNAL LINKING PLAN — ${name}\n\nSource Page | Link To | Anchor Text | Purpose\n` + rows.map((r) => r.join(" | ")).join("\n");
    return { id: "seoLinking", icon: "🔗", title: "Internal Linking Plan", html, text, count: rows.length + " links" };
  }

  /* ---------- Card 7: Local SEO Suggestions ---------- */
  function genLocal(c) {
    const { name, loc, locLow, noun, services, cta } = c;
    const cityKw = services.slice(0, 5).map((s) => `${s.toLowerCase()}${loc ? " in " + locLow : ""}`);
    if (loc) cityKw.unshift(`best ${noun} in ${locLow}`, `${noun} in ${locLow}`);
    const nearby = loc ? [`${noun} near me in ${loc}`, `affordable ${noun} in ${loc}`, `best ${noun} near [your area]`, `${noun} near [nearby landmark]`] : [`${noun} near me`, `affordable ${noun}`, `best ${noun} nearby`];
    const localCtas = [`${cta} →`, loc ? `Visit our ${loc} location today` : "Visit us today", "Call now to book your slot 📞", "Message us on WhatsApp 💬"];
    const tips = [
      "Claim & complete your Google Business Profile (services, hours, photos, booking link).",
      "Keep NAP (Name, Address, Phone) identical on your site, GBP, and every directory.",
      "Add LocalBusiness structured data (schema) so Google understands your location.",
      "Ask happy customers for reviews after each visit — and reply to them.",
      loc ? `Mention nearby areas and landmarks around ${loc} so customers know you're convenient.` : "Mention nearby areas and landmarks so customers know you're convenient.",
    ];
    const html = `<h5>City + service keywords</h5><div class="kw-tags">${cityKw.map((k) => `<span class="kw-tag">${esc(k)}</span>`).join("")}</div><h5>Nearby search phrases</h5><div class="kw-tags">${nearby.map((k) => `<span class="kw-tag">${esc(k)}</span>`).join("")}</div><h5>Local CTA examples</h5>${localCtas.map((x) => `<div class="line">${esc(x)}</div>`).join("")}<h5>Google-friendly suggestions</h5><ul style="margin:6px 0 0 18px;color:var(--ink-2);font-size:14px">${tips.map((t) => `<li>${esc(t)}</li>`).join("")}</ul>`;
    const text = `LOCAL SEO SUGGESTIONS — ${name}\n\nCity + service keywords:\n${cityKw.join(", ")}\n\nNearby phrases:\n${nearby.join(", ")}\n\nLocal CTAs:\n${localCtas.join("\n")}\n\nTips:\n` + tips.map((t) => "- " + t).join("\n");
    return { id: "seoLocal", icon: "📍", title: "Local SEO Suggestions", html, text };
  }

  function generatePack(d) { const c = ctx(d); return [genKeywords(c), genCluster(c), genPillar(c), genDraft(c), genSupporting(c), genLinking(c), genLocal(c)]; }

  /* ============================================================
     UI WIRING
     ============================================================ */
  const FIELDS = ["businessName", "businessType", "location", "services", "audience", "primaryKeyword", "secondaryKeywords", "intent", "goal", "tone", "cta", "supportCount"];
  const REQUIRED = ["businessName", "businessType", "services"];
  const texts = {};
  const out = () => document.getElementById("seoOut");
  const form = () => document.getElementById("seoForm");

  function readForm() { const d = {}; FIELDS.forEach((id) => { const el = document.getElementById(id); d[id] = el ? el.value.trim() : ""; }); return d; }
  function cardHTML(s) {
    texts[s.id] = s.text;
    const count = s.count ? `<span class="out-count">${esc(s.count)}</span>` : "";
    return `<div class="out-card"><div class="out-head"><h4>${s.icon} ${esc(s.title)}</h4><div class="oh-right">${count}<button class="copy-btn" data-target="${s.id}">Copy</button></div></div><div class="out-body" id="${s.id}">${s.html}</div></div>`;
  }
  function showEmpty() { out().innerHTML = `<div class="state-card"><div class="state-ico">🪄</div><h3>Your SEO blog pack will appear here</h3><p>Fill the form and click generate to create your content pack.</p></div>`; }
  function showLoading() { out().innerHTML = `<div class="state-card"><div class="spinner"></div><h3>Generating your AI content pack…</h3><p>Building the keyword strategy, pillar, supporting blogs, and links.</p></div>`; }
  function showResults(sections) {
    out().innerHTML = `<div class="success-banner">✅ <span>Your content pack is ready.</span></div><div class="results">${sections.map(cardHTML).join("")}</div>`;
    if (window.innerWidth <= 980) out().scrollIntoView({ behavior: "smooth", block: "start" });
  }
  function validate() {
    let ok = true, first = null;
    REQUIRED.forEach((id) => { const el = document.getElementById(id); const w = el && el.closest(".field"); if (el && !el.value.trim()) { ok = false; el.classList.add("invalid"); w && w.classList.add("show-err"); if (!first) first = el; } else if (el) { el.classList.remove("invalid"); w && w.classList.remove("show-err"); } });
    if (first) first.focus();
    return ok;
  }
  function generate() {
    if (!validate()) { showToast("Please fill the required fields ⚠️"); return; }
    showLoading();
    setTimeout(() => { let s; try { s = generatePack(readForm()); } catch (e) { console.error(e); out().innerHTML = `<div class="state-card"><div class="state-ico">⚠️</div><h3>Something went wrong</h3><p>Please adjust your inputs and try again.</p></div>`; return; } showResults(s); }, 850);
  }
  function loadSample() { Object.keys(SAMPLE).forEach((id) => { const el = document.getElementById(id); if (el) el.value = SAMPLE[id]; }); form().querySelectorAll(".invalid").forEach((e) => e.classList.remove("invalid")); form().querySelectorAll(".show-err").forEach((e) => e.classList.remove("show-err")); generate(); }

  /* toast + copy */
  let toastTimer;
  function showToast(msg) { const t = document.getElementById("toast"); if (!t) return; t.textContent = msg || "Copied successfully! ✓"; t.hidden = false; requestAnimationFrame(() => t.classList.add("show")); clearTimeout(toastTimer); toastTimer = setTimeout(() => { t.classList.remove("show"); setTimeout(() => (t.hidden = true), 250); }, 1700); }
  function copyText(text, cb) { if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(text).then(cb).catch(() => fallback(text, cb)); else fallback(text, cb); }
  function fallback(text, cb) { const ta = document.createElement("textarea"); ta.value = text; ta.style.position = "fixed"; ta.style.opacity = "0"; document.body.appendChild(ta); ta.select(); try { document.execCommand("copy"); } catch (_) {} document.body.removeChild(ta); cb && cb(); }

  /* events */
  document.addEventListener("click", (e) => {
    const btn = e.target.closest(".copy-btn");
    if (!btn) return;
    const id = btn.dataset.target; const el = document.getElementById(id);
    const text = texts[id] || (el ? el.innerText : "");
    copyText(text, () => { btn.textContent = "Copied ✓"; btn.classList.add("copied"); showToast("Copied successfully! ✓"); setTimeout(() => { btn.textContent = "Copy"; btn.classList.remove("copied"); }, 1600); });
  });
  document.addEventListener("DOMContentLoaded", () => {
    showEmpty();
    form().addEventListener("submit", (e) => { e.preventDefault(); generate(); });
    document.getElementById("sampleBtn").addEventListener("click", loadSample);
    const s2 = document.getElementById("sampleBtn2"); if (s2) s2.addEventListener("click", () => { loadSample(); document.getElementById("generator").scrollIntoView({ behavior: "smooth" }); });
    document.getElementById("clearBtn").addEventListener("click", () => { form().reset(); showEmpty(); });
    form().addEventListener("input", (e) => { const el = e.target; if (el.classList && el.classList.contains("invalid")) { el.classList.remove("invalid"); const w = el.closest(".field"); w && w.classList.remove("show-err"); } });
    document.getElementById("navToggle").addEventListener("click", () => document.getElementById("navLinks").classList.toggle("open"));
    document.querySelectorAll("#navLinks a").forEach((a) => a.addEventListener("click", () => document.getElementById("navLinks").classList.remove("open")));
  });
})();
