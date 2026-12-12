import type { BlogPost } from "./types";

export const influencerResearchSop: BlogPost = {
  slug: "influencer-research-sop-for-agencies",
  category: "Agency Resources",
  title: "How to Create an Influencer Research SOP for Your Marketing Agency",
  seoTitle: "Influencer Research SOP for Agencies (With Templates)",
  excerpt:
    "A ready-to-adapt influencer research SOP for small and mid-sized agencies: ten steps from brief intake to client presentation, a responsibility matrix, a creator research checklist, an evaluation format and a repeatable kickoff process for new campaigns.",
  metaDescription:
    "Build an influencer research SOP for your agency: 10 steps from brief intake to client approval, a RACI matrix, a creator checklist and an evaluation template.",
  author: { name: "Kudozz Strategy Team", url: "https://www.kudozz.in/about" },
  publishedAt: "2026-12-12",
  readingTime: "11 min read",
  primaryKeyword: "influencer research SOP",
  keywords: [
    "influencer research SOP",
    "influencer research process",
    "agency influencer marketing workflow",
    "influencer sourcing SOP",
    "creator discovery checklist",
    "influencer research standard operating procedure",
  ],
  hero: {
    src: "/blog/influencer-research-sop-for-agencies.svg",
    alt: "An influencer research SOP for agencies in ten steps: brief intake, search criteria, creator discovery, profile evaluation, contact check, shortlist preparation, internal review, client presentation, record maintenance and data handling, with owners for each stage",
    width: 1600,
    height: 700,
  },
  endCta: {
    headline: "Put the discovery step of your SOP on rails",
    body: "Filter Instagram creators in India by niche, city, language, follower range, engagement rate, average views and posting frequency, check whether an email or phone is on file before spending credits, and save shortlists into named lists per campaign. You get 30 free credits on signup, no card required.",
    ctaLabel: "Start discovering creators",
  },
  body: [
    {
      type: "paragraph",
      text: "Most agencies have an influencer research process. Few have it written down. It lives in the head of the senior executive who has done it for three years, and every new joiner learns it slightly differently. An influencer research SOP fixes that: one documented way of turning a client brief into a vetted, client-ready creator shortlist.",
    },
    {
      type: "paragraph",
      text: "This guide gives you an SOP you can adapt this week. It is written for agencies of three to ten people, where one person often wears several hats. You'll get the ten steps, a responsibility matrix, a creator research checklist, a sample evaluation format and a short kickoff routine to reuse for every new campaign.",
    },
    { type: "heading", text: "Quick answer", id: "quick-answer" },
    {
      type: "paragraph",
      text: "An influencer research SOP is a written procedure for how your agency finds, evaluates and shortlists creators for clients. It should define who does what, how a brief becomes search criteria, which checks every creator must pass, how contact details are verified and handled, how shortlists are reviewed internally, how clients approve them, and how research records are maintained.",
    },
    { type: "heading", text: "Purpose and scope of the SOP", id: "purpose-and-scope" },
    {
      type: "paragraph",
      text: "Start the document with two short paragraphs. The purpose: to produce consistent, accurate creator shortlists for every client, whoever does the research. The scope: what the SOP covers and what it doesn't.",
    },
    {
      type: "template",
      label: "SOP header",
      text: "Title: Influencer Research SOP\nVersion: 1.0 | Owner: (strategist / lead) | Last reviewed: (date)\n\nPurpose\nTo turn client briefs into consistent, accurate and client-ready creator shortlists, regardless of who does the research.\n\nScope\nCovers: brief intake, search criteria, creator discovery, profile evaluation, contact availability checks, shortlist preparation, internal review, client presentation, research records and data handling.\nDoes not cover: outreach and negotiation, contracts, content approvals, payments and campaign reporting (see separate SOPs).\n\nPlatforms: Instagram (add others only when the process for them is defined).",
    },
    {
      type: "paragraph",
      text: "Keeping outreach and negotiation out of this SOP is deliberate. Research and outreach are different skills with different risks, and mixing them produces a document nobody reads. When you write the outreach SOP, our guides on contacting influencers for collaborations and negotiating influencer rates are good starting points.",
      links: [
        { text: "contacting influencers for collaborations", href: "/blog/how-to-contact-influencers-for-collaboration" },
        { text: "negotiating influencer rates", href: "/blog/how-to-negotiate-influencer-rates" },
      ],
    },
    { type: "heading", text: "Roles and responsibilities", id: "roles" },
    {
      type: "paragraph",
      text: "Agency research usually involves four roles. In a small agency, one person may hold two of them, which is fine as long as the reviewer is never the person who did the research.",
    },
    {
      type: "list",
      items: [
        "Account manager: owns the client relationship, collects the brief, presents the shortlist and records client feedback.",
        "Researcher or influencer marketing executive: runs discovery, evaluates profiles, checks contact availability and builds the shortlist.",
        "Strategist or team lead: sets search criteria with the account manager, reviews shortlists internally and owns the SOP.",
        "Client approver: the person on the client side who approves or rejects creators. Name them in the brief so approvals don't stall.",
      ],
    },
    {
      type: "paragraph",
      text: "The matrix below uses RACI: Responsible (does the work), Accountable (signs it off), Consulted (gives input) and Informed (kept updated).",
    },
    {
      type: "table",
      headers: ["SOP step", "Account manager", "Researcher", "Strategist / lead", "Client approver"],
      rows: [
        ["1. Brief intake", "R / A", "I", "C", "C"],
        ["2. Search criteria", "C", "R", "A", "I"],
        ["3. Creator discovery", "I", "R / A", "C", "-"],
        ["4. Profile evaluation", "I", "R", "A", "-"],
        ["5. Contact availability check", "I", "R / A", "-", "-"],
        ["6. Shortlist preparation", "C", "R", "A", "-"],
        ["7. Internal review", "C", "C", "R / A", "-"],
        ["8. Client presentation", "R", "C", "A", "C"],
        ["9. Client approval", "R", "I", "I", "A"],
        ["10. Research records", "C", "R", "A", "-"],
      ],
    },
    { type: "heading", text: "The influencer research SOP, step by step", id: "sop-steps" },
    { type: "subheading", text: "Step 1: Brief intake" },
    {
      type: "paragraph",
      text: "The account manager logs the request in the agency's intake tracker and confirms the essentials with the client: objective, product, target customer, cities and languages, budget range, deliverables, timeline, competitor exclusions and who approves creators. If any of these are missing, research doesn't start. Our influencer marketing brief template lists the questions to ask.",
      links: [{ text: "influencer marketing brief template", href: "/blog/influencer-marketing-brief-template" }],
    },
    { type: "subheading", text: "Step 2: Search criteria definition" },
    {
      type: "paragraph",
      text: "The researcher and lead translate the brief into criteria: niches, creator state and city, content language, follower range, minimum average views or engagement rate, minimum posts per month, exclusions and the number of primary and backup creators. Write them at the top of the shortlist so the reviewer can check the list against them.",
    },
    { type: "subheading", text: "Step 3: Creator discovery" },
    {
      type: "paragraph",
      text: "Build a longlist of roughly three to four times the number of creators needed. Sources can include a discovery tool, Instagram search and hashtags, creators tagged by competitors and the agency's own prospect records. Record where each creator came from. For audience-led searching, see our guide to finding Instagram influencers who match a target audience.",
      links: [{ text: "finding Instagram influencers who match a target audience", href: "/blog/how-to-find-instagram-influencers-for-target-audience" }],
    },
    { type: "subheading", text: "Step 4: Profile evaluation" },
    {
      type: "paragraph",
      text: "Every longlisted creator gets the same checks: niche fit, recent content quality, followers, average views and likes, engagement rate using the agency's agreed formula, posting frequency, previous brand collaborations, disclosure practice and brand-safety concerns. Watch at least the last ten to twelve posts or Reels rather than relying on numbers. A healthy engagement rate is not proof that an audience is genuine, so note anything suspicious for the reviewer. Our guide on how agencies evaluate influencers has a weighted scorecard.",
      links: [{ text: "how agencies evaluate influencers", href: "/blog/how-agencies-evaluate-influencers" }],
    },
    {
      type: "paragraph",
      text: "Check disclosure specifically. ASCI's guidelines for influencer advertising require any post with a material connection to carry an upfront, prominent label such as \"Ad\", \"Collaboration\" or Instagram's \"Paid partnership\" tag, and non-compliance is common: in ASCI's Half-Yearly Complaints Report 2025-26, 76% of Forbes India's Top 100 Digital Stars 2024 failed to disclose paid collaborations. Past behaviour doesn't decide a shortlist, but it tells you who will need closer briefing.",
      links: [
        { text: "ASCI's guidelines for influencer advertising", href: "https://www.ascionline.in/wp-content/uploads/2023/08/GUIDELINES-FOR-INFLUENCER-ADVERTISING-IN-DIGITAL-MEDIA.pdf" },
        { text: "ASCI's Half-Yearly Complaints Report 2025-26", href: "https://www.ascionline.in/wp-content/uploads/2025/11/ASCI-Half-Yearly-Complaints-Report-2025-26.pdf" },
      ],
    },
    { type: "subheading", text: "Step 5: Contact availability verification" },
    {
      type: "paragraph",
      text: "Before a creator goes to the client, confirm there is a workable way to reach them: a business email in the bio, a management contact, an email or phone number from a discovery tool, or Instagram DMs. Record the channel and when it was checked. A shortlist full of creators the agency can't reach wastes the client's approval time.",
    },
    { type: "subheading", text: "Step 6: Shortlist preparation" },
    {
      type: "paragraph",
      text: "Cut the longlist to primary picks and backups, using the evaluation format below. Give each creator a one-line rationale tied to the campaign objective. Balance the list across tiers, cities and content styles where the brief calls for it.",
    },
    { type: "subheading", text: "Step 7: Internal review" },
    {
      type: "paragraph",
      text: "The lead checks the shortlist against the criteria and the quality control checklist further down. This step catches the expensive errors: a creator who posted for a direct competitor last month, a city mismatch, numbers that are two months old.",
    },
    { type: "subheading", text: "Step 8: Client presentation" },
    {
      type: "paragraph",
      text: "The account manager presents the shortlist with selection criteria, creator details, rationale, concerns and backups. Present public metrics as research inputs, not promised results. Our influencer shortlist template for agencies shows a client-ready format.",
      links: [{ text: "influencer shortlist template for agencies", href: "/blog/influencer-shortlist-template-for-agencies" }],
    },
    { type: "subheading", text: "Step 9: Client approval" },
    {
      type: "paragraph",
      text: "The named client approver marks each creator approved, rejected or on hold, ideally with a reason. The account manager records the decisions and reasons in the research records the same day.",
    },
    { type: "subheading", text: "Step 10: Research record maintenance" },
    {
      type: "paragraph",
      text: "Save the final shortlist, rejected creators with reasons and useful creators who didn't fit, each with the research date. Set a review window, for example 90 days, after which metrics and recent content must be rechecked before reuse.",
    },
    {
      type: "cta",
      headline: "Find Instagram creators by niche, location and engagement",
      body: "Kudozz Influencer Discovery covers steps 3 to 5 of this SOP for Instagram creators in India: advanced filters for niche, state, city, language, engagement rate, average views and posting frequency, creator profiles with performance metrics, contact availability shown before you spend credits, and named lists for each shortlist.",
      ctaLabel: "Try it free",
    },
    { type: "heading", text: "Data privacy and responsible handling of creator contacts", id: "data-privacy" },
    {
      type: "paragraph",
      text: "Creator emails and phone numbers are personal data. India's Digital Personal Data Protection Act, 2023 governs how digital personal data is processed, and the government notified the DPDP Rules, 2025 on 14 November 2025 with a phased compliance period of eighteen months. What the law requires of your agency depends on your situation, so take legal advice. As good practice, the SOP should say:",
      links: [
        { text: "Digital Personal Data Protection Act, 2023", href: "https://www.meity.gov.in/static/uploads/2024/06/2bf1f0e9f04e6fb4f8fef35e82c42aa5.pdf" },
        { text: "notified the DPDP Rules, 2025", href: "https://static.pib.gov.in/WriteReadData/specificdocs/documents/2025/nov/doc20251117695301.pdf" },
      ],
    },
    {
      type: "list",
      items: [
        "Collect only the contact details you need for a specific collaboration enquiry.",
        "Store them in one access-controlled place, not in client decks, chats or personal phones.",
        "Don't include creator phone numbers or emails in shortlists sent to clients unless there is a clear reason.",
        "Use contact details only to discuss collaborations, and respect a creator's request not to be contacted again.",
        "Delete contact records that are no longer needed, on the same review cycle as the research data.",
      ],
    },
    { type: "heading", text: "Creator research checklist", id: "research-checklist" },
    {
      type: "template",
      label: "Creator research checklist (per creator)",
      text: "[ ] Matches the brief's niche; recent posts are in the client's category\n[ ] Creator location and content language match the brief\n[ ] Followers within the agreed range\n[ ] Average views, average likes and engagement rate recorded (agency formula, date noted)\n[ ] Posting frequency meets the minimum over the last 2-3 months\n[ ] Last 10-12 posts or Reels reviewed for quality and tone\n[ ] Previous brand collaborations noted; no competitor deal within the exclusion window\n[ ] Paid posts carry clear disclosure labels (or flagged for briefing)\n[ ] No brand-safety concerns found, or concerns written down\n[ ] Authenticity signals checked (sudden follower jumps, comment quality, views vs followers)\n[ ] Contact channel confirmed and date recorded\n[ ] Audience location and demographics marked 'to request from creator's Insights'\n[ ] One-line rationale written",
    },
    {
      type: "paragraph",
      text: "Note the audience line. Public profile data and discovery tools show where a creator is based, not where their followers are. Audience location, age and gender come from the creator's Instagram Insights, which you request once a creator is shortlisted.",
      links: [{ text: "Instagram Insights", href: "https://www.facebook.com/help/instagram/788388387972460" }],
    },
    { type: "heading", text: "Sample creator evaluation format", id: "evaluation-format" },
    {
      type: "paragraph",
      text: "Use one row per creator. The figures below are hypothetical, for a Kochi millet-snacks brand's Kerala launch.",
    },
    {
      type: "table",
      headers: ["Creator (hypothetical)", "Followers", "Avg views", "Eng. rate", "Posts / month", "Fit (1-5)", "Content (1-5)", "Concerns", "Contact", "Recommendation"],
      rows: [
        ["Kochi food creator, Malayalam", "42,000", "18,000", "4.1%", "14", "5", "4", "None found", "Email on file", "Primary"],
        ["Bengaluru lifestyle creator, English and Malayalam", "1,20,000", "26,000", "2.2%", "9", "3", "5", "Snack-brand competitor deal 5 weeks ago", "Management email", "Hold: check exclusivity"],
        ["Thrissur nano creator, Malayalam", "7,500", "5,200", "7.8%", "18", "5", "3", "Paid posts lack labels", "DM only", "Backup, brief on disclosure"],
      ],
    },
    { type: "heading", text: "Quality control checklist for internal review", id: "quality-control" },
    {
      type: "list",
      items: [
        "Every creator meets the written search criteria, or the exception is explained.",
        "Metrics are dated and no older than the agreed window.",
        "One engagement formula is used throughout.",
        "No competitor conflicts within the exclusion period.",
        "Backups are named for each primary slot.",
        "Contact channels are confirmed; no personal contact details appear in the client version.",
        "Rationale is written in client language, without promised results.",
      ],
    },
    { type: "heading", text: "A repeatable process for every new campaign", id: "repeatable-process" },
    {
      type: "list",
      ordered: true,
      items: [
        "Kickoff (15 minutes): account manager and researcher go through the brief and the client's past approvals and rejections.",
        "Criteria sign-off: the lead approves the written search criteria before discovery starts.",
        "Longlist, evaluation and contact checks against the checklist.",
        "Internal review against the quality control list.",
        "Client presentation, approval and same-day recording of decisions.",
        "Retro (10 minutes, after approval): what the client rejected and why, and whether the SOP needs a change.",
      ],
    },
    {
      type: "paragraph",
      text: "If you're running several clients in parallel, pair this routine with an intake queue and per-client workspaces, as described in our guide to managing influencer research across multiple client accounts.",
      links: [{ text: "managing influencer research across multiple client accounts", href: "/blog/influencer-research-for-agencies-multiple-clients" }],
    },
    { type: "heading", text: "Common mistakes when writing a research SOP", id: "common-mistakes" },
    {
      type: "list",
      items: [
        "Writing a 20-page document nobody opens. Keep the core to two pages plus templates.",
        "Letting the researcher review their own shortlist.",
        "Leaving contact checks until after client approval.",
        "Treating follower count or engagement rate as the whole evaluation.",
        "Copying creator phone numbers into decks and chats.",
        "Never updating the SOP after client rejections reveal a gap.",
      ],
    },
    { type: "heading", text: "Final thoughts", id: "conclusion" },
    {
      type: "paragraph",
      text: "A good influencer research SOP is short, owned by one person and used on every campaign. Start with the ten steps, the RACI matrix and the checklist, run them on your next brief, and revise after each client retro. Research is usually the first process an agency standardises; our guide on how to scale an influencer marketing agency covers the rest. For the discovery and shortlisting steps, Kudozz Influencer Discovery gives your team filtered Instagram creator search for India and named lists to hold each shortlist.",
      links: [
        { text: "how to scale an influencer marketing agency", href: "/blog/how-to-scale-influencer-marketing-agency" },
        { text: "Kudozz Influencer Discovery", href: "/" },
      ],
    },
  ],
  faqs: [
    {
      question: "What is an influencer research SOP?",
      answer:
        "It is a written standard operating procedure that describes how an agency finds, evaluates and shortlists creators for clients: who is responsible for each step, which checks every creator must pass, how shortlists are reviewed and approved, and how research records and contact details are handled.",
    },
    {
      question: "How long should an influencer research SOP be?",
      answer:
        "Two to four pages for the procedure, plus templates such as the research brief, checklist and evaluation sheet. If it grows much longer, split outreach, contracting and reporting into their own SOPs.",
    },
    {
      question: "Who should own the SOP in a small agency?",
      answer:
        "The strategist or team lead who reviews shortlists. They see where research goes wrong and can update the document after client feedback. Review it at least once a quarter.",
    },
    {
      question: "How many creators should be on a longlist?",
      answer:
        "A practical rule is three to four times the number you need. Evaluation, conflict checks and contact checks usually remove a good share, and you still need backups for each primary slot.",
    },
    {
      question: "Should creator contact details go into the client shortlist?",
      answer:
        "Usually not. Clients need to judge fit, metrics and rationale. Keep emails and phone numbers in your access-controlled records and share them only when there is a clear reason, such as a client handling outreach directly.",
    },
    {
      question: "Can a discovery tool replace the SOP's evaluation step?",
      answer:
        "No. A tool speeds up finding creators and recording metrics, but someone still has to watch recent content, judge brand fit, check conflicts and disclosure, and request audience Insights from shortlisted creators.",
    },
  ],
  related: [
    "influencer-research-for-agencies-multiple-clients",
    "how-agencies-evaluate-influencers",
    "influencer-shortlist-template-for-agencies",
    "influencer-marketing-campaign-checklist",
  ],
};
