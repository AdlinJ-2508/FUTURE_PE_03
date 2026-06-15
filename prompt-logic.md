# Prompt Logic Documentation

This document explains, in simple words, **how and why the prompt system works** the way it does for CarePlus Dental Clinic. It is written so that anyone on the team — even a non-technical person — can understand the thinking behind the content engine. The same logic also powers every other document in this project, so the whole website stays consistent.

The goal of the whole system is simple: help **CarePlus Dental Clinic** (a dental clinic in Bangalore, India) get found on Google, build trust with readers, and turn website visitors into booked appointments. Every rule in the prompt exists to push toward that one outcome.

---

## 1. The Big Idea in One Line

> We do not write random blog articles. We build a connected system of pages that targets what real people in Bangalore are searching for, answers their questions, builds trust, and gently guides them to **Book a dental consultation today**.

Everything below explains the pieces of that idea.

---

## 2. Why Keyword Intent Is Important

A keyword is just the phrase a person types into Google. But not all keywords mean the same thing. Behind every search there is a **reason** — this reason is called **search intent**.

There are three common types of intent:

| Intent type | What the person wants | Example search | What we give them |
|---|---|---|---|
| **Informational** | To learn or understand something | "how often should you visit a dentist" | A helpful, educational blog that answers clearly |
| **Commercial** | To compare options before buying | "dental implant cost in Bangalore" | A guide with costs, pros, cons, and why CarePlus is a good choice |
| **Local + Commercial** | To find and compare a service or business near them | "best dental clinic in Bangalore" | Our pillar page that shows services, trust, and a booking CTA |

**Why this matters:** if we match the wrong intent, we lose the reader. If someone wants to *learn* and we only try to *sell*, they leave. If someone is ready to *book* and we only *teach*, we miss the appointment.

So the prompt always checks: **What does this person actually want?** Then it shapes the page to match. This is why every supporting blog in our spec has a clearly labelled intent (Informational, Commercial, or both).

---

## 3. Why We Use a Pillar Blog

A **pillar blog** is one big, complete page on the most important topic. For CarePlus, the pillar is:

- **Title:** Best Dental Clinic in Bangalore: Services, Cost, and What to Expect
- **Slug:** `/blog/best-dental-clinic-in-bangalore`
- **Primary keyword:** best dental clinic in Bangalore

Think of the pillar as the **trunk of a tree**. It covers the whole subject at a high level — all the main services, a rough idea of costs, what to expect on a visit, and why to trust CarePlus.

**Why a pillar helps:**

- It targets our **most valuable keyword** (people searching this are often ready to choose a clinic).
- It gives Google one strong, clear page to rank for the main topic.
- It acts as a **central hub** that links out to all the detailed blogs.
- It lets a reader start broad and then click deeper into whatever they care about (implants, root canal, whitening, etc.).

One strong pillar is much more powerful than ten scattered, unrelated posts.

---

## 4. Why We Create Supporting Blogs

The pillar cannot explain *everything* in deep detail — it would become too long and unfocused. So we create **supporting blogs**. Each one takes a single sub-topic and goes deep.

These are the **branches** growing out of the trunk:

| # | Supporting blog | Slug | Intent |
|---|---|---|---|
| 1 | Dental Implant Cost in Bangalore: Complete Guide | `/blog/dental-implant-cost-in-bangalore` | Commercial |
| 2 | Teeth Whitening in Bangalore: Is It Safe and Worth It? | `/blog/teeth-whitening-in-bangalore` | Commercial / Informational |
| 3 | How Often Should You Visit a Dentist? | `/blog/how-often-should-you-visit-a-dentist` | Informational |
| 4 | Root Canal Treatment in Bangalore: Process, Cost, and Recovery | `/blog/root-canal-treatment-in-bangalore` | Commercial |
| 5 | How to Choose the Right Dentist in Bangalore | `/blog/how-to-choose-the-right-dentist-in-bangalore` | Informational / Commercial |

**Why supporting blogs help:**

- Each blog can rank for its **own specific keyword** (for example, "root canal treatment in Bangalore").
- Together they cover the full topic, so Google sees CarePlus as an **expert** on dental care in Bangalore. This grouping of one pillar plus many supporting blogs is called a **topic cluster**.
- They catch readers at **different stages** — some are just learning, some are ready to pay.
- More quality pages = more doors into the website = more chances to book an appointment.

---

## 5. Why Internal Linking Matters

**Internal linking** means connecting our own pages to each other with links. In our system:

- The **pillar links down** to each supporting blog.
- Each **supporting blog links back up** to the pillar.
- Blogs link **sideways** to related service pages (like `/services/dental-implants` or `/services/root-canal`).
- Almost every page links to the **booking page** `/book-appointment`.

**Why this matters:**

1. **For readers:** they can easily find the next helpful page instead of leaving the site. A person reading about implant cost can jump straight to the implants service page, then to booking.
2. **For Google:** links show how pages relate. They pass "ranking strength" around the site and help Google understand that all these pages belong to one strong topic cluster.
3. **For the business:** every link is a path that can lead a curious reader toward the CTA. Internal linking quietly turns "just reading" into "booking a visit."

This is why the prompt always tells the writer to add internal links using the **exact slugs** from the spec. Consistent slugs mean links never break and the cluster stays tightly connected.

---

## 6. Why Local SEO Helps Local Businesses

CarePlus is a **physical clinic in Bangalore**. It can only treat people who can actually come to the clinic. So ranking for the whole world is useless — we need to rank for **people in Bangalore**.

This is what **local SEO** does. Notice that almost every keyword in our spec includes the city:

- best dental clinic in **Bangalore**
- dentist in **Bangalore**
- teeth whitening **Bangalore**
- root canal treatment **Bangalore**

**Why local SEO is so powerful for a clinic:**

- People searching "**dentist in Bangalore**" are usually **nearby and ready to act**. They are not casual browsers — they often want an appointment soon.
- Local searches have **less competition** than huge general terms, so it is easier to rank.
- Local intent matches the business perfectly: a real clinic, real services, real bookings.

By tying content to Bangalore again and again (naturally, not by stuffing), we attract exactly the people who can become real patients.

---

## 7. How the Prompt Creates Business-Focused Content (Not Random Articles)

This is the heart of the system. A normal AI prompt might produce a nice but **generic** article that could belong to any clinic anywhere. Our prompt is built to avoid that. It forces every piece of content to tie three things together: **services, trust, and the CTA.**

**a) Services — always point to what CarePlus actually offers.**
The prompt locks in a fixed list of services (checkups, cleaning, braces, implants, whitening, root canal). When a blog explains a topic, it connects that topic to a real CarePlus service page. The reader never wonders "okay, but where do I get this done?" — the answer is always CarePlus.

**b) Trust — show why CarePlus is safe and reliable.**
Dental care is personal and a little scary for many people. So the tone is fixed as **professional, helpful, trustworthy, simple, and beginner-friendly**. Content uses honest cost *ranges* in Indian Rupees (₹), clearly says costs are approximate and vary, explains what to expect, and avoids hype. Honesty itself builds trust — and trust is what makes someone choose a clinic.

**c) CTA — always invite the next step.**
Every document ends the journey the same way: with one clear call to action, **"Book a dental consultation today,"** linking to `/book-appointment`. The wording never changes, so the brand feels consistent and the path to booking is always obvious.

Because the **business profile and SEO spec are baked into the prompt**, the AI cannot drift into random topics. It is always writing *for CarePlus, about CarePlus services, for people in Bangalore, ending in a CarePlus booking.* That is what makes the content **business-focused, not just informative**.

---

## 8. How the Framework Can Be Reused for Other Businesses

The best part: this whole system is a **reusable template**. Nothing in the logic is locked to dentistry — only the **input block** is.

To use this framework for a completely different business, you only swap the input block at the top:

- **Business profile** (name, type, location, services, audience, goal, tone, CTA)
- **Canonical SEO spec** (primary keyword, secondary keywords, pillar blog, supporting blogs, key site pages)

The **logic stays exactly the same**:

> Find the keywords → group them into a cluster → build one pillar → add supporting blogs → link everything → end with a CTA.

For example, swap the input and the *same machine* now serves:

| Business | Pillar keyword example | Local angle |
|---|---|---|
| A yoga studio in Pune | best yoga studio in Pune | Pune |
| A car repair garage in Delhi | best car service in Delhi | Delhi |
| A bakery in Mumbai | best custom cakes in Mumbai | Mumbai |

Same framework, new business. This is why we keep the input block clearly separated from the logic — it makes the system **portable and repeatable**.

---

## 9. How the Inputs Flow Into Outputs

Here is the full pipeline, from raw input to a finished, link-rich, booking-focused page. Each step feeds the next.

```
INPUT (business profile + SEO spec)
        │
        ▼
KEYWORD (pick the phrase + its search intent)
        │
        ▼
CLUSTER (group keywords → 1 pillar + supporting blogs)
        │
        ▼
OUTLINE (headings shaped to match the intent)
        │
        ▼
CONTENT (simple, trustworthy text tied to CarePlus services)
        │
        ▼
LINKS (internal links to pillar, services, booking)
        │
        ▼
CTA ("Book a dental consultation today" → /book-appointment)
```

**Step by step:**

1. **Input → Keyword.** We start with the business profile and SEO spec. From these we choose the right keyword and identify its intent (informational, commercial, or local).
2. **Keyword → Cluster.** The keyword is placed into the topic cluster — either as the pillar or as a supporting blog under it.
3. **Cluster → Outline.** Based on intent, we build an outline. A learning topic gets explanations; a buying topic gets costs, comparisons, and reasons to choose CarePlus.
4. **Outline → Content.** We write simple, honest, beginner-friendly content in the fixed brand tone, using ₹ ranges where costs appear.
5. **Content → Links.** We add internal links using the exact slugs — up to the pillar, across to service pages, and toward booking.
6. **Links → CTA.** Every page lands on the same clear action: **"Book a dental consultation today"** linking to `/book-appointment`.

The result is not a random article. It is a **business-focused page** that fits into a larger, connected system — built to rank locally in Bangalore, earn trust, and convert readers into CarePlus patients.

---

### Summary

- **Intent** keeps content matched to what readers truly want.
- **Pillar** gives one strong central page for the main keyword.
- **Supporting blogs** go deep and form a topic cluster that builds authority.
- **Internal links** connect everything and guide readers toward booking.
- **Local SEO** attracts the Bangalore people who can actually become patients.
- **Services + trust + CTA** keep every page business-focused, not generic.
- **Swap the input block** and the same framework works for any local business.

**Book a dental consultation today** → `/book-appointment`