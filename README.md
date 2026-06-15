# AI SEO Blog & Content Cluster Generator for Business Websites

> A reusable, prompt-driven system that turns a single business profile into a complete, SEO-optimized content cluster — one pillar blog, five supporting blogs, keyword strategy, and an internal linking plan — ready to publish.

![Status](https://img.shields.io/badge/status-complete-success)
![Type](https://img.shields.io/badge/focus-Local%20SEO-blue)
![Niche](https://img.shields.io/badge/case%20study-Dental%20Clinic-orange)
![Format](https://img.shields.io/badge/output-Markdown-lightgrey)
![Built%20with](https://img.shields.io/badge/built%20with-AI%20Prompts-purple)

---

## Project Overview

This project is a complete, end-to-end **AI-powered SEO content generation system** for local business websites. Instead of writing blogs one at a time, it uses a single reusable prompt framework to plan and produce an entire **content cluster** — a broad "pillar" blog plus several focused "supporting" blogs that all link together to build topical authority and rank for local searches.

The whole project is documented as a set of clean Markdown files so anyone can read the strategy, copy the prompt, swap in their own business details, and generate the same quality of output for a different brand, city, or industry.

To make it real and consistent, every document is built around one example business: **CarePlus Dental Clinic** in Bangalore. The same primary keyword, blog titles, URL slugs, and internal links are used across all files so the project reads like a single, coherent SEO campaign rather than a pile of disconnected drafts.

---

## Business Chosen

All content in this repository is written for one consistent example business.

| Aspect | Details |
|--------|---------|
| **Business Name** | CarePlus Dental Clinic |
| **Business Type** | Dental Clinic |
| **Location** | Bangalore, India |
| **Main Services** | Dental checkups, teeth cleaning, braces, dental implants, teeth whitening, root canal treatment |
| **Target Audience** | People in Bangalore looking for trusted dental care, cosmetic dental services, and affordable dental treatment |
| **Main Goal** | Generate local SEO traffic, build trust, and convert website visitors into clinic appointments |
| **Tone** | Professional, helpful, trustworthy, simple, beginner-friendly |
| **Primary CTA** | "Book a dental consultation today" → `/book-appointment` |

---

## Objective

The objective of this project is to build a **repeatable framework** that generates publish-ready, conversion-focused SEO content for any local business — and to prove it end-to-end with the CarePlus Dental Clinic case study.

Specifically, the system produces:

- A **local SEO keyword strategy** mapped by search intent.
- A **content cluster plan** with one pillar blog and five supporting blogs.
- A full **pillar blog outline** (H1 / H2 / H3) ready for writing.
- An **internal linking plan** that connects blogs, service pages, and the booking page.
- A **master prompt framework** that can be reused for any business in minutes instead of weeks.

The end goal: help business owners, agencies, and freelancers turn a simple business profile into a structured, ranking-focused content plan that drives local traffic and books appointments.

---

## Tools Used

| Tool | Purpose |
|------|---------|
| **AI Language Model (Claude / ChatGPT)** | Runs the master prompt to generate the cluster plan, outlines, and long-form content |
| **Master Prompt Framework** | Reusable instruction set that keeps every output structured and on-brand (see [prompt-framework.md](prompt-framework.md)) |
| **Keyword Research (Google Keyword Planner, Search ideas)** | Find and validate local keywords and search intent |
| **SEO Analysis (Ahrefs / Semrush — optional)** | Check keyword difficulty and competitor coverage |
| **On-Page SEO (Yoast / Rank Math — optional)** | Validate titles, meta descriptions, and readability before publishing |
| **Markdown** | Clean, portable format for every deliverable in this repo |
| **Git / GitHub** | Version control and documentation hosting |

---

## Key Features

- **One prompt, full cluster.** A single master prompt generates a pillar topic, supporting topics, SEO titles, outlines, FAQs, and internal links.
- **Local SEO first.** City + service keywords (e.g. *best dental clinic in Bangalore*) are used naturally throughout — no keyword stuffing.
- **Pillar + supporting model.** One authority blog supported by five focused blogs that all link back to it.
- **Consistent across files.** Every document uses the exact same keywords, blog titles, and URL slugs.
- **Conversion-focused.** Every blog ends with the same clear CTA: *Book a dental consultation today*.
- **Beginner-friendly.** Simple English, practical examples, tables, and clear headings.
- **Honest cost handling.** All prices shown as approximate ranges in Indian Rupee (₹), clearly labelled illustrative — never a quote.
- **Fully reusable.** Swap in any business profile and the same system produces a new campaign.

---

## Keyword Strategy

The strategy targets one **primary keyword** and a set of supporting keywords, each mapped to a search intent so content can be matched to where the customer is in their journey. City + service combinations dominate, because local commercial intent converts best for a clinic.

**Primary keyword:** `best dental clinic in Bangalore`

**Sample keyword table:**

| Keyword | Type | Search Intent |
|---------|------|---------------|
| best dental clinic in Bangalore | Primary | Local + Commercial |
| dental clinic in Bangalore | Secondary | Local |
| dentist in Bangalore | Secondary | Local |
| dental checkup Bangalore | Secondary | Local + Commercial |
| teeth cleaning Bangalore | Secondary | Local + Commercial |
| dental implants Bangalore | Secondary | Local + Commercial |
| teeth whitening Bangalore | Secondary | Local + Commercial |
| root canal treatment Bangalore | Secondary | Local + Commercial |
| braces treatment Bangalore | Secondary | Local + Commercial |

See the full mapping, volume notes, and intent breakdown in [keyword-strategy.md](keyword-strategy.md).

---

## Content Cluster Plan

The content cluster uses a **pillar + supporting** structure. The pillar blog covers the primary keyword broadly and links out to five supporting blogs, each of which targets one specific keyword and links back to the pillar.

**Pillar Blog**

| Title | URL Slug | Primary Keyword |
|-------|----------|-----------------|
| Best Dental Clinic in Bangalore: Services, Cost, and What to Expect | `/blog/best-dental-clinic-in-bangalore` | best dental clinic in Bangalore |

**Supporting Blogs**

| # | Title | URL Slug | Primary Keyword | Search Intent |
|---|-------|----------|-----------------|---------------|
| 1 | Dental Implant Cost in Bangalore: Complete Guide | `/blog/dental-implant-cost-in-bangalore` | dental implant cost in Bangalore | Commercial |
| 2 | Teeth Whitening in Bangalore: Is It Safe and Worth It? | `/blog/teeth-whitening-in-bangalore` | teeth whitening in Bangalore | Commercial / Informational |
| 3 | How Often Should You Visit a Dentist? | `/blog/how-often-should-you-visit-a-dentist` | how often should you visit a dentist | Informational |
| 4 | Root Canal Treatment in Bangalore: Process, Cost, and Recovery | `/blog/root-canal-treatment-in-bangalore` | root canal treatment in Bangalore | Commercial |
| 5 | How to Choose the Right Dentist in Bangalore | `/blog/how-to-choose-the-right-dentist-in-bangalore` | how to choose a dentist in Bangalore | Informational / Commercial |

See the full plan, including how each blog supports the pillar, in [content-cluster-plan.md](content-cluster-plan.md).

---

## Prompt Framework Explanation

The heart of this project is a **reusable master prompt**. You fill in one input block with your business details (name, type, location, services, audience, primary and secondary keywords, tone, and CTA), paste it into an AI tool, and the prompt returns a complete content plan in a fixed order:

1. Content cluster plan (pillar + supporting topics)
2. SEO title and meta description
3. Suggested URL slug
4. Full heading outline (H1 / H2 / H3)
5. Long-form blog content
6. FAQs
7. Internal linking suggestions
8. Local SEO keywords
9. CTA section

Because the structure and rules are fixed (simple English, natural keyword use, ₹ cost ranges, exact CTA), every output stays consistent and on-brand — no matter who runs it.

Read the full framework, input block, and a filled CarePlus example in [prompt-framework.md](prompt-framework.md).

---

## Sample Blog Outline

A short excerpt of the pillar blog outline for *Best Dental Clinic in Bangalore: Services, Cost, and What to Expect*:

```text
H1: Best Dental Clinic in Bangalore: Services, Cost, and What to Expect

H2: Why Choosing the Right Dental Clinic in Bangalore Matters
H2: What Services Does a Good Dental Clinic Offer?
    H3: Dental Checkups and Teeth Cleaning
    H3: Braces and Teeth Alignment
    H3: Dental Implants
    H3: Teeth Whitening
    H3: Root Canal Treatment
H2: How Much Does Dental Treatment Cost in Bangalore? (Approx. ₹ Ranges)
H2: What to Expect at Your First Visit
H2: How to Choose the Best Dental Clinic in Bangalore
H2: Frequently Asked Questions
H2: Book Your Visit — Book a dental consultation today
```

See the complete outline, with secondary keywords mapped to each heading, in [pillar-blog-outline.md](pillar-blog-outline.md).

---

## Internal Linking Plan

Internal links connect the cluster so search engines understand the site structure and visitors can move easily toward booking. The core rules:

- **Pillar → supporting blogs** and **pillar → service pages** (e.g. `/services/dental-implants`, `/services/root-canal`).
- **Each supporting blog → back to the pillar** using a descriptive anchor.
- **Supporting blogs → relevant service page** (e.g. the implant cost blog links to `/services/dental-implants`).
- **Every blog → the booking page** with the CTA *Book a dental consultation today* → `/book-appointment`.
- Trust and conversion pages (`/about`, `/contact`) linked where natural.

See the full anchor-text map and link rules in [internal-linking-plan.md](internal-linking-plan.md).

---

## Folder Structure

```text
ai-seo-blog-content-cluster-generator/
├── README.md                     # This file — project overview and index
├── project-explanation.md        # What SEO content clusters are and why they work
├── prompt-framework.md           # Reusable master prompt + filled example
├── keyword-strategy.md           # Primary/secondary keywords mapped by intent
├── content-cluster-plan.md       # Pillar + 5 supporting blogs plan
├── pillar-blog-outline.md        # Full H1/H2/H3 outline for the pillar blog
├── pillar-blog.md                # Long-form, publish-ready pillar article
├── supporting-blog-outlines.md   # Outlines for all 5 supporting blogs
├── internal-linking-plan.md      # Anchor text + linking strategy
├── local-seo-strategy.md         # City-specific local SEO tactics
├── prompt-logic.md               # The reasoning behind the prompt system
├── tools-used.md                 # Tools and skills used to build the project
├── repo-structure-and-tools.md   # Repository map + tools reference
└── final-submission-summary.md   # Short summary for mentor/evaluator
```

---

## Skills Gained

- **SEO content strategy** — planning pillar + supporting content clusters.
- **Local SEO** — targeting city + service keywords and search intent.
- **Keyword research & mapping** — matching keywords to the right page and intent.
- **Prompt engineering** — designing a structured, reusable AI prompt that produces consistent output.
- **Content marketing & copywriting** — writing helpful, conversion-focused content in simple English.
- **Internal linking architecture** — building topical authority and guiding users to convert.
- **Project documentation** — organizing a real, readable project on GitHub with Markdown.

---

## Final Deliverable Explanation

The final deliverable is a **complete, self-contained SEO content package** for CarePlus Dental Clinic, plus the reusable system that produced it. Together, the files in this repository give you:

- A clear strategy document explaining the methodology.
- A keyword strategy mapped by intent.
- A full content cluster plan (1 pillar + 5 supporting blogs) with fixed titles and slugs.
- A complete pillar blog outline and a long-form, publish-ready pillar article.
- Outlines for all five supporting blogs.
- An internal linking plan and a local SEO strategy.
- The master prompt framework, so the entire system can be reused for any other business.

In short: it is both a finished campaign (for one dental clinic) and a repeatable engine (for any local business).

---

## How to Use This Repo

1. **Start here.** Read this README for the full picture.
2. **Understand the "why."** Read [project-explanation.md](project-explanation.md) to learn how content clusters drive local SEO.
3. **Study the strategy.** Review [keyword-strategy.md](keyword-strategy.md) and [content-cluster-plan.md](content-cluster-plan.md).
4. **See the output.** Open [pillar-blog-outline.md](pillar-blog-outline.md) and the long-form pillar blog to see the final quality.
5. **Check the links.** Review [internal-linking-plan.md](internal-linking-plan.md) and [local-seo-strategy.md](local-seo-strategy.md).
6. **Reuse it.** Open [prompt-framework.md](prompt-framework.md), copy the master prompt, replace the input block with your own business details, and run it in your AI tool.
7. **Edit and publish.** Always fact-check costs, claims, and local details, adjust the tone to your brand, then publish the pillar first and the supporting blogs after.

> All costs in this project are shown in Indian Rupee (₹) as approximate, illustrative ranges — they vary by clinic and case and should never be treated as a fixed quote.

---

**Case Study:** CarePlus Dental Clinic, Bangalore  ·  **Primary CTA:** Book a dental consultation today → `/book-appointment`  ·  **Status:** Complete & reusable
