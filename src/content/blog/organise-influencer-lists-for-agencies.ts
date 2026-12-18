import type { BlogPost } from "./types";

export const organiseInfluencerListsForAgencies: BlogPost = {
  slug: "organise-influencer-lists-for-agencies",
  category: "Agency Resources",
  title: "How to Organise Creator Lists by Client, Campaign, Niche and Location",
  seoTitle: "How to Organise Influencer Lists by Client and Campaign",
  excerpt:
    "A practical system for agencies to organise influencer lists: separate lists by client, campaign, niche, city and language, a naming convention your whole team can follow, and simple rules for duplicates, review dates and approved creators.",
  metaDescription:
    "Organise influencer lists by client, campaign, niche, city and language: naming rules, prospect vs approved lists, duplicates and review dates for agencies.",
  author: { name: "Kudozz Strategy Team", url: "https://www.kudozz.in/about" },
  publishedAt: "2026-12-12",
  readingTime: "10 min read",
  primaryKeyword: "organise influencer lists",
  keywords: [
    "organise influencer lists",
    "influencer shortlist management",
    "creator list management",
    "organise Instagram influencers",
    "influencer database organisation",
    "creator research management",
    "influencer list naming convention",
  ],
  hero: {
    src: "/blog/organise-influencer-lists-for-agencies.svg",
    alt: "Creator lists organised in three layers: client and campaign lists such as Cafe Chain Bengaluru Launch, reusable niche and city pools such as Food creators Bengaluru, and a separate approved list, all following one naming convention with a review date",
    width: 1600,
    height: 700,
  },
  endCta: {
    headline: "Keep Every Client's Creators in Their Own List",
    body: "Search Instagram creators in India by niche, city, state, language and engagement, then save them into up to 100 named lists of 50 creators each, one per client, campaign, niche or city. Add a short description to each list and share filtered searches with colleagues as links. You get 30 free credits on signup, no card required.",
    ctaLabel: "Build organised shortlists",
  },
  body: [
    {
      type: "paragraph",
      text: "Most agencies don't lose good creators because they failed to find them. They lose them because the research is buried: a handle in someone's notes, a sheet named \"final list v3\", a WhatsApp forward from last Diwali. If you organise influencer lists with a simple, shared structure, every piece of research becomes something the next campaign can reuse.",
    },
    {
      type: "paragraph",
      text: "This guide sets out a list structure that works for agencies running several clients at once: which lists to create, how to name them, how to keep prospects apart from approved creators, how to handle duplicates and stale data, and when one creator should sit in more than one list. It also explains where a discovery tool fits and where your own tracker has to take over.",
    },
    { type: "heading", text: "Quick answer", id: "quick-answer" },
    {
      type: "paragraph",
      text: "Organise influencer lists in three layers. Create one list per client campaign for active work, keep reusable pools by niche, city or language for future briefs, and maintain a separate list of client-approved creators. Name every list with the same pattern, such as \"Client: Cafe Chain — Bengaluru Launch\", record a review date, and check for duplicates by Instagram handle before adding anyone.",
    },
    { type: "heading", text: "Why one massive creator spreadsheet stops working", id: "why-one-sheet-fails" },
    {
      type: "paragraph",
      text: "A single master sheet feels tidy until it holds a few hundred creators across several clients. Then the problems show up:",
    },
    {
      type: "list",
      items: [
        "Filters become fragile. One person sorts by followers and another loses the client grouping they were working in.",
        "Client context disappears. A creator who suits a skincare launch sits next to one rejected for a fintech brief, with nothing to tell them apart.",
        "Confidentiality slips. Anyone working on Client A can see Client B's planned creators.",
        "Stale numbers spread. Follower counts copied six months ago end up in a new deck.",
        "Nobody owns it, so nobody cleans it.",
      ],
    },
    {
      type: "paragraph",
      text: "Smaller lists with a clear purpose fix most of this. Keep the master record of creators and decisions in your agency database (we cover the fields in our guide to building an influencer database for a marketing agency) and use lists as the working layer on top.",
      links: [{ text: "building an influencer database for a marketing agency", href: "/blog/influencer-database-for-agencies" }],
    },
    { type: "heading", text: "The three layers of creator lists", id: "three-layers" },
    { type: "subheading", text: "Layer 1: Lists by client and campaign" },
    {
      type: "paragraph",
      text: "Each active campaign gets its own list. This is where research for a specific brief lands, and it is the list the account manager works from when preparing the client shortlist. Separate lists by client first, then by campaign, because a client's festive campaign and its summer collection usually need different creators even in the same niche.",
    },
    { type: "subheading", text: "Layer 2: Reusable pools by niche, city and language" },
    {
      type: "paragraph",
      text: "Pools are for creators you want to remember beyond one campaign: \"Pool: Food — Bengaluru\", \"Pool: Beauty — Hindi\", \"Pool: Fitness — Pune\". When a new brief arrives, the researcher starts from the relevant pool before running a fresh search. Organise pools by the dimension your clients brief on most. A restaurant-heavy agency may organise by city first; a D2C-heavy agency by niche first. Language pools matter for regional work, and our guide to building regional influencer shortlists across India goes deeper on that.",
      links: [{ text: "building regional influencer shortlists across India", href: "/blog/regional-influencer-shortlists-india" }],
    },
    {
      type: "paragraph",
      text: "Remember that a city pool is based on where the creator is located, not where their audience is. A Bengaluru creator may have a large audience outside Karnataka. Confirm audience geography with the creator's Insights screenshots before treating them as a local pick.",
    },
    { type: "subheading", text: "Layer 3: Approved creators, kept separate from prospects" },
    {
      type: "paragraph",
      text: "A prospect is someone your team found and thinks could fit. An approved creator is someone the client has signed off on. Mixing them is how agencies end up contacting a creator the client never approved, or showing a client a creator who was rejected last month. Keep approved creators in their own list per campaign, and record the approval date and approver in your tracker.",
    },
    { type: "heading", text: "A naming convention your team can actually follow", id: "naming-conventions" },
    {
      type: "paragraph",
      text: "The best naming convention is the one everybody uses. Keep it short, put the most important sorting word first, and avoid personal names in list titles.",
    },
    {
      type: "template",
      label: "List naming convention",
      text: "Campaign lists:   Client: [Client name] — [Campaign or city/season]\nApproved lists:   Approved: [Client name] — [Campaign]\nReusable pools:   Pool: [Niche] — [City, state or language]\nPitch lists:      Pitch: [Prospect client] — [Month Year]\n\nDescription field (every list):\nBrief: [one line on objective and creator profile]\nOwner: [role, e.g. Account Manager]\nCreated: [date]   Review by: [date]\nStatus: Research / Presented / Closed",
    },
    {
      type: "paragraph",
      text: "Here is how that looks for four hypothetical clients:",
    },
    {
      type: "table",
      headers: ["List name", "Type", "What goes in it"],
      rows: [
        ["Client: Beauty Brand — Festive Campaign", "Campaign", "Hindi and English beauty creators for a Diwali gifting push, 10K–100K followers"],
        ["Client: Cafe Chain — Bengaluru Launch", "Campaign", "Food creators based in Bengaluru for a new outlet opening"],
        ["Client: Fashion Brand — Summer Collection", "Campaign", "Fashion and lifestyle creators with strong Reel views for a summer drop"],
        ["Client: Fitness Brand — Regional Campaign", "Campaign", "Fitness creators in Marathi, Tamil and Gujarati for a state-by-state rollout"],
        ["Approved: Cafe Chain — Bengaluru Launch", "Approved", "Only creators the client signed off on"],
        ["Pool: Food — Bengaluru", "Reusable pool", "Strong food creators worth reconsidering for future briefs"],
      ],
    },
    {
      type: "paragraph",
      text: "Use real client names internally if your access controls allow it. If lists live in a tool where people outside the account team can see them, use an internal client code instead.",
    },
    {
      type: "cta",
      headline: "Build organised creator shortlists for your campaigns",
      body: "In Kudozz Influencer Discovery you can save Instagram creators into named lists per client, campaign, niche or city, add a description to hold the brief and review date, and keep the same creator in several lists. Filters live in the page URL, so a colleague can open the same search.",
      ctaLabel: "Start a creator list",
    },
    { type: "heading", text: "Managing duplicates", id: "duplicates" },
    {
      type: "paragraph",
      text: "Duplicates are inevitable when several people research at once. The rules that keep them under control are simple:",
    },
    {
      type: "list",
      ordered: true,
      items: [
        "Treat the Instagram handle as the unique ID. Names repeat and change; handles are the reliable key.",
        "Search existing lists and pools before adding someone new.",
        "Within one campaign list, a creator appears once. Across lists, the same creator can appear many times, and that is fine.",
        "If a creator changes handle, update every list and note the old handle in your tracker.",
        "When two researchers evaluated the same creator differently, settle it in the agency database, not by keeping two copies.",
      ],
    },
    { type: "heading", text: "When a creator should appear in more than one list", id: "multiple-lists" },
    {
      type: "paragraph",
      text: "A Mumbai-based food creator who makes content in Marathi might sensibly sit in \"Pool: Food — Mumbai\", \"Pool: Food — Marathi\" and \"Client: Cafe Chain — Mumbai Launch\". That is not duplication; each list answers a different question.",
    },
    {
      type: "paragraph",
      text: "Be careful with competing clients, though. If a creator sits in active campaign lists for two clients in the same category, flag it before outreach. One may have exclusivity terms, and the creator may not accept both deals. Our guide to managing influencer research across multiple client accounts covers these conflicts in more detail.",
      links: [{ text: "managing influencer research across multiple client accounts", href: "/blog/influencer-research-for-agencies-multiple-clients" }],
    },
    { type: "heading", text: "Review dates and data freshness", id: "review-dates" },
    {
      type: "paragraph",
      text: "Creator metrics change constantly. A list built in March can be misleading by August. Put a review date in each list description and stick to a few rules:",
    },
    {
      type: "list",
      items: [
        "Campaign lists: recheck every creator's followers, average views and recent content just before presenting to the client.",
        "Reusable pools: review every quarter. Remove creators who stopped posting, changed niche or no longer fit.",
        "Pitch lists: close or delete them once the pitch is won or lost, so they don't clutter the system.",
        "Approved lists: keep them as a record, but recheck creators before reusing them for a new campaign.",
      ],
    },
    {
      type: "paragraph",
      text: "For the recheck itself, including what to retire and why, see how to clean up outdated creator records.",
      links: [{ text: "clean up outdated creator records", href: "/blog/how-to-maintain-influencer-database" }],
    },
    { type: "heading", text: "Access and collaboration inside the agency", id: "access-and-collaboration" },
    {
      type: "paragraph",
      text: "Decide who can see what. Researchers need pools and campaign lists. Account managers need their clients' campaign and approved lists. Freelancers usually need only the specific campaign they work on, and should not see contact details for every creator.",
    },
    {
      type: "paragraph",
      text: "Be honest about where each tool's job ends. In Kudozz Influencer Discovery, you can keep up to 100 named lists, each holding up to 50 creators, with an optional description of up to 300 characters, and the same creator can be saved to several lists. You can also search within a list. Lists belong to the account that created them; there are no shared team lists or export, and there are no per-creator notes or statuses. Kudozz is not a project management tool or an influencer CRM. Use it for discovery and shortlisting, and keep approvals, outreach status and client decisions in your agency's own tracker. Our main-site guide to an influencer marketing CRM covers that side.",
      links: [{ text: "an influencer marketing CRM", href: "https://www.kudozz.in/blog/influencer-marketing-crm" }],
    },
    {
      type: "paragraph",
      text: "Once a list is approved and you move to outreach, turn it into an outreach list with channels and follow-up dates. Our guide on how to contact influencers for brand collaborations explains that step.",
      links: [{ text: "how to contact influencers for brand collaborations", href: "/blog/how-to-contact-influencers-for-collaboration" }],
    },
    { type: "heading", text: "A worked example: one agency, four clients", id: "worked-example" },
    {
      type: "paragraph",
      text: "Imagine a hypothetical 12-person agency in Pune working with a beauty brand, a café chain, a fashion label and a fitness brand. Here is how its lists might look in December:",
    },
    {
      type: "list",
      items: [
        "Four campaign lists, one per client, each with a one-line brief and a review date in the description.",
        "Two approved lists for campaigns already signed off.",
        "Six reusable pools: Beauty — Hindi, Food — Bengaluru, Food — Pune, Fashion — Mumbai, Fitness — Marathi, Fitness — Tamil.",
        "One pitch list for a prospective skincare client, to be closed after the pitch.",
        "A shared tracker, outside the discovery tool, with approvals, outreach status and contact records.",
      ],
    },
    {
      type: "paragraph",
      text: "When the café chain asks for a Pune launch next quarter, the researcher opens \"Pool: Food — Pune\" first, rechecks those creators, then runs a fresh filtered search to fill gaps. Nothing from the earlier research is lost.",
    },
    {
      type: "paragraph",
      text: "Before anyone moves from a list to a client deck, the brief should already define the creator profile. Our influencer marketing brief template gives you a structure to copy.",
      links: [{ text: "influencer marketing brief template", href: "/blog/influencer-marketing-brief-template" }],
    },
    { type: "heading", text: "Common mistakes", id: "common-mistakes" },
    {
      type: "list",
      items: [
        "Naming lists after people (\"Priya's list\") instead of clients and campaigns.",
        "Keeping prospects and approved creators in the same list.",
        "Never closing pitch lists, so the system fills with dead research.",
        "Copying metrics into lists without a date, then presenting them months later.",
        "Treating a city pool as proof of local audience.",
        "Missing that a creator is active in two competing clients' lists.",
        "Expecting a discovery tool to run approvals and outreach it was not built for.",
      ],
    },
    { type: "heading", text: "Final thoughts", id: "conclusion" },
    {
      type: "paragraph",
      text: "Organising creator lists is less about software and more about agreeing a structure: campaign lists for active work, pools for reuse, approved lists kept apart, one naming pattern and a review date on everything. Set it up once, write it into your research process, and use a discovery tool such as Kudozz Influencer Discovery to fill each list with current, filtered research.",
      links: [{ text: "Kudozz Influencer Discovery", href: "/" }],
    },
  ],
  faqs: [
    {
      question: "What is the best way to organise influencer lists in an agency?",
      answer:
        "Use three layers: one list per client campaign, reusable pools by niche, city or language, and separate lists of client-approved creators. Follow one naming pattern, add a review date to each list and treat the Instagram handle as the unique ID.",
    },
    {
      question: "Should the same influencer appear in several lists?",
      answer:
        "Yes, when each list serves a different purpose, such as a city pool, a language pool and a campaign list. Avoid duplicates within one list, and flag creators who appear in active lists for two competing clients.",
    },
    {
      question: "How often should creator lists be reviewed?",
      answer:
        "Recheck campaign lists just before presenting to a client, review reusable pools every quarter and close pitch lists once the pitch is decided. Metrics in any list should carry the date they were checked.",
    },
    {
      question: "How should we name influencer lists?",
      answer:
        "Start with the list type and client, then the campaign, for example \"Client: Cafe Chain — Bengaluru Launch\" or \"Pool: Food — Pune\". Avoid personal names and version numbers, and keep the brief and review date in the description.",
    },
    {
      question: "Can my whole team share lists in Kudozz Influencer Discovery?",
      answer:
        "Not currently. Lists belong to the account that created them, and there is no export. Colleagues can open the same filtered search through its link. Keep shared approvals and outreach status in your agency's own tracker.",
    },
    {
      question: "How many creators should one campaign list hold?",
      answer:
        "Enough to give the client real choice after your evaluation removes weaker fits, typically more than the final number of creators needed plus backups. In Kudozz, each list holds up to 50 creators, so split very large research sets by city or tier.",
    },
  ],
  related: [
    "influencer-database-for-agencies",
    "influencer-research-for-agencies-multiple-clients",
    "influencer-shortlist-for-agencies",
    "how-to-contact-influencers-for-collaboration",
  ],
};
