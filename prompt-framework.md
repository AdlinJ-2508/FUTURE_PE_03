# Master Prompt Framework

A reusable system for generating SEO blogs and full content clusters for **any** business website. Fill in one input block, paste the master prompt into your favourite AI tool, and get back a complete, ready-to-edit content plan — pillar topic, supporting blogs, on-page SEO, long-form content, FAQs, internal links, local SEO keywords, and a CTA.

This framework is beginner-friendly. You do not need to be an SEO expert. You just need to know your business and your main keyword.

---

## How to Use It (3 Steps)

1. **Copy the Input Block** below and replace every `[PLACEHOLDER]` with your real business details. The more specific you are, the better the output.
2. **Paste the Master Prompt** (the fenced code block) into an AI tool, then paste your filled-in Input Block at the bottom where it says `--- INPUT ---`.
3. **Review and edit** the output. Always fact-check costs, claims, and local details before publishing. AI gives you a strong first draft — you give it the final polish.

> Tip: Run the prompt once to get the **content cluster plan** (pillar + supporting topics), then run it again on each individual blog to get the **full long-form article**.

---

## The Input Block (Fill in the Blanks)

Copy this template and replace everything inside the brackets.

```text
Business name: [BUSINESS NAME]
Business type: [BUSINESS TYPE / INDUSTRY]
Location: [CITY, COUNTRY]
Main services: [SERVICE 1, SERVICE 2, SERVICE 3, ...]
Target audience: [WHO YOUR CUSTOMERS ARE + WHAT THEY WANT]
Primary keyword: [MAIN KEYWORD YOU WANT TO RANK FOR]
Secondary keywords: [KEYWORD 1, KEYWORD 2, KEYWORD 3, ...]
Search intent: [Informational / Commercial / Transactional / Navigational]
Content goal: [e.g. local SEO traffic, leads, sales, sign-ups, trust]
Brand tone: [e.g. professional, friendly, simple, trustworthy]
CTA: [EXACT CALL-TO-ACTION TEXT] linking to [CTA PAGE URL]
Competitor / reference style (optional): [URL OR BRAND TO MATCH IN STYLE]
```

---

## The Master Prompt (Copy-Paste This)

Paste the entire block below into your AI tool. Then paste your filled-in Input Block under `--- INPUT ---`.

```text
You are an expert SEO content strategist and copywriter. Your job is to create a complete, search-optimized content cluster and long-form blog content for the business described in the INPUT section at the end of this prompt.

Follow these rules at all times:
- Write in simple, clear, beginner-friendly English. Avoid jargon.
- Use the brand tone provided in the INPUT.
- Use the primary and secondary keywords naturally. Do NOT keyword-stuff.
- Make all content genuinely helpful and practical, not theory-heavy.
- Include the location naturally for local SEO where relevant.
- Use the local currency for any costs. Always present costs as approximate ranges, clearly state they vary, and say they are illustrative, not a quote.
- Use clean Markdown: clear headings, short paragraphs, bullet points, tables, and examples.
- Use the exact CTA text and CTA link provided in the INPUT.
- Never invent fake reviews, fake statistics, or fake credentials.

Produce the output in this exact order, using clear Markdown headings for each section:

1. CONTENT CLUSTER PLAN
   - One PILLAR BLOG topic (broad, high-level, covers the primary keyword).
   - 4 to 6 SUPPORTING BLOG topics that link back to the pillar. For each supporting topic give: title, suggested URL slug, target primary keyword, and search intent.

2. SEO TITLE
   - One compelling, click-worthy title (under ~60 characters) containing the primary keyword.

3. META DESCRIPTION
   - One meta description (under ~155 characters) with the primary keyword and a reason to click.

4. SUGGESTED URL SLUG
   - One short, lowercase, hyphenated slug containing the primary keyword.

5. HEADING OUTLINE (H1/H2/H3)
   - A full outline using one H1, multiple H2s, and supporting H3s.
   - Map secondary keywords to specific headings where natural.

6. LONG-FORM BLOG CONTENT
   - Write the complete article following the outline above.
   - Aim for thorough, well-structured, scannable content.
   - Include at least one table (e.g. cost ranges, comparison, or checklist) where it adds value.
   - Use real-world examples relevant to the audience and location.

7. FAQs
   - 5 to 8 frequently asked questions with concise, helpful answers.
   - Target question-style and long-tail keywords.

8. INTERNAL LINKING SUGGESTIONS
   - List 5 to 8 internal links: anchor text + the target page (pillar blog, service pages, booking/CTA page, contact, about).
   - Explain in one line why each link helps the reader and SEO.

9. LOCAL SEO KEYWORDS
   - 8 to 12 location-based and "near me" style keywords to target across the site.

10. CTA SECTION
    - A short, persuasive closing section that ends with the exact CTA text linking to the exact CTA URL from the INPUT.

After the output, add a one-line note reminding the user to fact-check costs, claims, and local details before publishing.

--- INPUT ---
Business name: [BUSINESS NAME]
Business type: [BUSINESS TYPE / INDUSTRY]
Location: [CITY, COUNTRY]
Main services: [SERVICE 1, SERVICE 2, SERVICE 3, ...]
Target audience: [WHO YOUR CUSTOMERS ARE + WHAT THEY WANT]
Primary keyword: [MAIN KEYWORD YOU WANT TO RANK FOR]
Secondary keywords: [KEYWORD 1, KEYWORD 2, KEYWORD 3, ...]
Search intent: [Informational / Commercial / Transactional / Navigational]
Content goal: [e.g. local SEO traffic, leads, sales, sign-ups, trust]
Brand tone: [e.g. professional, friendly, simple, trustworthy]
CTA: [EXACT CALL-TO-ACTION TEXT] linking to [CTA PAGE URL]
Competitor / reference style (optional): [URL OR BRAND TO MATCH IN STYLE]
```

---

## Filled Example (CarePlus Dental Clinic, Bangalore)

Here is the Input Block filled in for a real business so you can see it in action. Paste this under `--- INPUT ---` in the master prompt above.

```text
Business name: CarePlus Dental Clinic
Business type: Dental Clinic
Location: Bangalore, India
Main services: Dental checkups, teeth cleaning, braces, dental implants, teeth whitening, root canal treatment
Target audience: People in Bangalore looking for trusted dental care, cosmetic dental services, and affordable dental treatment
Primary keyword: best dental clinic in Bangalore
Secondary keywords: dental clinic in Bangalore, dentist in Bangalore, dental checkup Bangalore, teeth cleaning Bangalore, dental implants Bangalore, teeth whitening Bangalore, root canal treatment Bangalore, braces treatment Bangalore
Search intent: Local + Commercial (with some Informational supporting blogs)
Content goal: Generate local SEO traffic, build trust, and convert visitors into clinic appointments
Brand tone: Professional, helpful, trustworthy, simple, beginner-friendly
CTA: Book a dental consultation today linking to /book-appointment
Competitor / reference style (optional): Clean, trust-focused local clinic websites with clear service pages and cost guides
```

With this input, the master prompt would produce a cluster led by the pillar blog **"Best Dental Clinic in Bangalore: Services, Cost, and What to Expect"** (`/blog/best-dental-clinic-in-bangalore`), supported by topics like dental implant cost in Bangalore, teeth whitening safety, how often to visit a dentist, root canal treatment, and how to choose the right dentist — each linking back to the pillar and out to the relevant service and booking pages.

---

## Tips for Best Results

- **Be specific in the INPUT.** Vague inputs give vague blogs. Real services, real location, real audience = better output.
- **One keyword per blog.** Give each supporting blog its own primary keyword so they do not compete with each other.
- **Run it twice.** First pass for the cluster plan, second pass for each full article. This keeps the AI focused and the quality high.
- **Always fact-check.** Verify all costs, claims, timelines, and local details. AI can sound confident while being wrong.
- **Keep costs as ranges.** Use the local currency, label them approximate, and never present them as a fixed quote.
- **Link on purpose.** Use the internal linking suggestions to connect supporting blogs to the pillar and to your booking/CTA page.
- **Edit for your voice.** Trim repetition, add a local example or two, and make sure it sounds like your brand before publishing.
- **Reuse the framework.** Swap in a new Input Block any time you start a new business, service line, or location — the master prompt stays the same.
