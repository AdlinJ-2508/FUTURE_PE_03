# LocalSEO AI — AI SEO Blog & Content Cluster Generator

> Generate a complete local-SEO content cluster for any business in seconds.

LocalSEO AI is a clean, premium, **single-page web app** where a user enters a short SEO brief and instantly gets a full content pack — keyword strategy, content cluster plan, pillar blog outline, a publish-ready long-form draft, supporting blog outlines, an internal linking plan, and local SEO suggestions.

It's built for **clinics, salons, spas, coaching institutes, agencies, SaaS, restaurants, fitness centers, and local services**.

![status](https://img.shields.io/badge/status-ready-10b981) ![No build step](https://img.shields.io/badge/build-none-0ea5e9) ![Vanilla JS](https://img.shields.io/badge/stack-HTML%20%2B%20CSS%20%2B%20JS-3b82f6)

---

## ✨ What it does

Enter an SEO brief → get a full content pack in clean, copyable cards:

- **Keyword Strategy** — primary, secondary, and local keywords mapped to intent and purpose, in a table.
- **Content Cluster Plan** — 1 pillar + 3–5 supporting topics, each with a target keyword and internal link.
- **Pillar Blog Outline** — SEO title, meta description, URL slug, H1, full H2/H3 structure, FAQs, and CTA.
- **Long-Form Blog Draft** — a publish-ready draft: intro, services, local mentions, FAQs, and a final CTA.
- **Supporting Blog Outlines** — for each blog: title, keyword, intent, meta tags, H1, outline, CTA, and internal link.
- **Internal Linking Plan** — a Source → Link To → Anchor → Purpose table.
- **Local SEO Suggestions** — city + service keywords, nearby phrases, local CTAs, and Google-friendly tips.

Every card has a one-click **Copy** button.

---

## 🎯 How the cluster is generated

The prompt-engineering core is encoded directly in [`app.js`](app.js) — no external API:

- **Hub-and-spoke model** — one pillar blog, several supporting blogs, all interlinked.
- **Service + location targeting** — every page pairs a service with the city.
- **Intent & goal aware** — informational, local, commercial, or transactional, mapped to a content purpose.
- **Natural keywords** — used in titles, H1s, and FAQs, never stuffed.
- **Honest by design** — costs are shown as approximate, illustrative ranges, never fake quotes.
- **Deterministic** — the same brief always produces the same pack (a seeded generator).

---

## 🚀 Run it

No build step, no dependencies.

```bash
# Just open it
open index.html            # or double-click the file

# Or serve locally (clipboard works best over http)
python -m http.server 8000 # then visit http://localhost:8000
```

---

## 🧩 Try it

Click **"Try CarePlus Dental Example"** to auto-fill and generate a full pack for:

```
Business:        CarePlus Dental Clinic  (Clinic, Bangalore)
Services:        Checkups, cleaning, braces, implants, whitening, root canal
Primary keyword: best dental clinic in Bangalore
Intent: Local · Goal: Get Leads · CTA: Book a dental consultation today
```

---

## 📁 Files

```
web-app/
├── index.html    # hero, how-it-works, generator, sample, features, logic, footer
├── styles.css    # premium SaaS styling + responsive layout
├── app.js        # the SEO cluster generator + UI logic
└── README.md
```

---

*LocalSEO AI — part of the AI SEO Blog & Content Cluster Generator prompt-engineering project. The repo also includes the [prompt framework](../prompt-framework.md), [keyword strategy](../keyword-strategy.md), [content cluster plan](../content-cluster-plan.md), [pillar blog](../pillar-blog.md), [supporting outlines](../supporting-blog-outlines.md), and [internal linking plan](../internal-linking-plan.md).*
