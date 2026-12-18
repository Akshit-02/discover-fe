import type { BlogPost } from "./types";

export const maintainInfluencerDatabase: BlogPost = {
  slug: "how-to-maintain-influencer-database",
  category: "Creator Discovery",
  title: "How to Refresh an Influencer Database and Remove Outdated Creator Prospects",
  seoTitle: "How to Maintain an Influencer Database: Cleanup Guide",
  excerpt: "Your creator sheet has 600 names and nobody trusts it. A practical way to triage, merge, recheck and retire records, so the next shortlist starts from names you can actually use.",
  metaDescription: "Learn how to maintain an influencer database: triage old records, merge duplicates, recheck niche, location and contacts, set review dates and remove prospects.",
  author: { name: "Kudozz Strategy Team", url: "https://www.kudozz.in/about" },
  publishedAt: "2026-12-17",
  readingTime: "9 min read",
  primaryKeyword: "how to maintain an influencer database",
  keywords: [
    "how to maintain an influencer database",
    "influencer database management",
    "creator database cleanup",
    "update influencer contact information",
    "influencer research data quality",
    "creator prospect management",
  ],
  hero: {
    src: "/blog/how-to-maintain-influencer-database.svg",
    alt: "Four passes for cleaning an influencer database: merge duplicate creators, triage records by how soon they will be used, recheck the important facts on the live profile, and retire outdated prospects with a reason",
    width: 1600,
    height: 700,
  },
  related: [
    "influencer-database-for-agencies",
    "organise-influencer-lists-for-agencies",
    "influencer-research-sop-for-agencies",
    "how-to-contact-influencers-for-collaboration",
  ],
  endCta: {
    headline: "Replace the Gaps With Creators You Can Check Today",
    body: "When cleanup leaves a niche or city short, search Instagram creators in India by niche, location, language, follower range and engagement, and save the ones that fit to a named list. You get 30 free credits on signup, valid for 30 days.",
    ctaLabel: "Find replacement creators",
  },
  body: [
    {
      type: "paragraph",
      text: "Someone on your team built a creator sheet two years ago. It has 600 rows. The fitness creator in row 14 now posts about parenting. Row 88 changed her handle and appears again in row 340. Three email addresses belong to managers who have moved on. So when a new campaign starts, everyone ignores the sheet and searches from zero.",
    },
    { type: "paragraph", text: "You don't need to recheck 600 people. You need to find the ones worth rechecking." },
    { type: "heading", text: "Quick answer", id: "quick-answer" },
    {
      type: "paragraph",
      text: "To maintain an influencer database, merge duplicates first, then sort records by how likely you are to use them. Recheck the likely ones against the live Instagram profile: handle, activity, niche, location, recent views and contact details. Give every record a last-checked date, retire prospects that no longer fit with a reason, and repeat on a schedule based on use.",
    },
    { type: "heading", text: "What goes out of date, and how fast", id: "what-goes-stale" },
    {
      type: "paragraph",
      text: "Records don't all age at the same speed. Split the fields by how quickly they tend to change, and you'll know what to check.",
    },
    {
      type: "table",
      headers: ["Field", "How it goes wrong", "Check it"],
      rows: [
        ["Recent views and engagement", "Formats, posting habits and reach shift", "Before every shortlist"],
        ["Availability and fee", "Depends on season and demand", "Before every booking"],
        ["Activity", "The creator pauses or stops posting", "Before every shortlist"],
        ["Contact details", "New manager, new email, new number", "Before outreach"],
        ["Handle", "The creator renames the account", "Every review"],
        ["Niche and style", "Fitness becomes parenting; comedy becomes ads", "Every review"],
        ["City", "The creator moves", "Every review, and before any visit"],
        [
          "Your own notes on working together",
          "They don't expire, but need a date",
          "Add after each campaign",
        ],
      ],
    },
    {
      type: "paragraph",
      text: "The last row is the valuable one. Follower counts can be found again in seconds. 'Delivered two days early, needed one revision' can't. Protect those notes through every cleanup.",
    },
    { type: "heading", text: "Pass 1: Merge duplicates before checking anything", id: "merge-duplicates" },
    {
      type: "paragraph",
      text: "Start here, or you'll check the same creator twice. Clean the handle column: remove the @ sign, spaces, full links and capital letters. Sort it and look for repeats.",
    },
    {
      type: "paragraph",
      text: "Then look for the duplicates a handle won't catch: the same email or phone number on two rows, the same full name and city, or an old and a new handle. A shared email can also mean a shared manager, so open both profiles before merging.",
    },
    {
      type: "list",
      items: [
        "Keep the row with the most campaign history.",
        "Copy across notes, past rates and dates before deleting the other row.",
        "Put the old handle in a 'previous handles' column.",
        "If the two rows disagree, keep the newer fact and its date.",
        "Keep a creator's separate accounts as separate rows, linked by name.",
      ],
    },
    { type: "heading", text: "Pass 2: Triage by use, not by age", id: "triage" },
    {
      type: "paragraph",
      text: "Now sort what remains into four groups. You can do this quickly, without opening a single profile.",
    },
    {
      type: "table",
      headers: ["Group", "Who belongs", "What to do"],
      rows: [
        [
          "A: Active",
          "Worked with you in the last 12 months, or planned for this quarter",
          "Full recheck now",
        ],
        ["B: Likely", "Strong fit for a niche or city you sell to", "Full recheck before the next search"],
        [
          "C: Maybe",
          "Once looked interesting; no clear use",
          "Quick check only: live, active, still on topic",
        ],
        ["D: No reason", "Nobody remembers why the row exists", "Retire"],
      ],
    },
    {
      type: "paragraph",
      text: "If group D feels wasteful, ask who would contact these creators and for what. No answer means the row is only making the sheet slower to use.",
    },
    { type: "heading", text: "Pass 3: Recheck against the live profile", id: "recheck" },
    {
      type: "paragraph",
      text: "Open the Instagram profile itself. It takes a few minutes per creator if you go in this order and stop at the first failure.",
    },
    {
      type: "list",
      items: [
        "Does the handle open? If not, search the creator's name and check whether they renamed the account.",
        "When was the last post? A short break is normal. A long one moves them to 'inactive', not to the bin.",
        "Do the latest 10 to 12 posts still match the niche you recorded?",
        "Does the bio or recent content show a new city or language?",
        "What do typical recent Reels get in views? Use the middle value and ignore the one viral post.",
        "Are there new competitor partnerships?",
        "Does the public contact detail still match yours?",
      ],
    },
    {
      type: "paragraph",
      text: "Audience information is different. If you hold an old Insights screenshot, label it with its date and ask for a new one before booking. You can't confirm a creator's audience city, age or gender from their public profile.",
    },
    { type: "heading", text: "How Discover can help, and what it won't do", id: "using-discover" },
    {
      type: "paragraph",
      text: "Kudozz Influencer Discovery is useful in two parts of this job. You can look up creators to review metrics such as followers, engagement, average views and average likes. You can also find replacements by niche, city, language and follower range, then save them in named lists. Opening a profile costs 1 credit.",
    },
    {
      type: "paragraph",
      text: "It doesn't connect to your spreadsheet, merge your duplicates or alert you when a creator changes niche. The figures you see are also a snapshot, so check the live profile before you commit money. Cleanup remains a human job. The tool mainly shortens the search for new names.",
    },
    {
      type: "cta",
      headline: "Lost a Niche in the Cleanup?",
      body: "Search by niche, city, language and follower range to find Instagram creators who fit the gap, then save them to a new list with today's date in the name.",
      ctaLabel: "Search for creators",
    },
    { type: "heading", text: "Contact details need extra care", id: "contact-details" },
    {
      type: "paragraph",
      text: "An old phone number isn't only useless. It may now belong to someone else. Creators' personal contact details are also personal data, and India's Digital Personal Data Protection Act, 2023 sets rules on how businesses handle such data, with duties being phased in. Take advice on how it applies to you. Good practice is simple either way.",
    },
    {
      type: "list",
      items: [
        "Record where each contact came from and when.",
        "Delete details you have no current reason to keep.",
        "If a creator asks you to stop contacting them, remove their details and keep only a 'do not contact' note against the handle.",
        "Limit who can see phone numbers.",
        "When a message bounces, mark it the same day.",
      ],
    },
    {
      type: "paragraph",
      text: "If a contact has gone stale, use the approaches in our guide to contacting influencers rather than guessing an email address.",
      links: [
        { text: "guide to contacting influencers", href: "/blog/how-to-contact-influencers-for-collaboration" },
      ],
    },
    { type: "heading", text: "Pass 4: Retire records with a reason", id: "retire" },
    {
      type: "paragraph",
      text: "Deleting everything means someone will add the same unsuitable creator again next month. Keeping everything brings the mess back. Use one of these outcomes.",
    },
    {
      type: "table",
      headers: ["Outcome", "Use it when", "Keep"],
      rows: [
        ["Inactive", "No recent posts, but a good past fit", "Full record; review in six months"],
        ["Archived", "Niche, location or style no longer fits", "Handle, reason and date"],
        ["Do not use", "Serious delivery or brand-safety problem", "Handle, factual reason, who decided"],
        [
          "Delete",
          "No relationship, no reason, or a deletion request",
          "Nothing, or a minimal do-not-contact note",
        ],
      ],
    },
    {
      type: "paragraph",
      text: "Write reasons you'd be comfortable showing the creator. 'Missed two agreed dates in March' is a fact. 'Unprofessional' is an opinion that will outlive the person who typed it.",
    },
    { type: "heading", text: "The five columns that keep it clean", id: "columns" },
    {
      type: "paragraph",
      text: "A cleanup lasts only if the sheet can show its own age. If you're building the structure from the beginning, use our influencer database guide. To keep an existing one healthy, make sure it has these.",
      links: [{ text: "influencer database guide", href: "/blog/influencer-database-for-agencies" }],
    },
    {
      type: "template",
      label: "Maintenance columns",
      text: "Last checked (date) | Checked by | Status (active / likely / maybe / inactive / archived / do not use) | Next review (date) | Change found (handle / niche / city / contact / performance / none)",
    },
    {
      type: "paragraph",
      text: "The final column earns its place after a few months. If most changes are to contact details, check those more often. If hardly anything changes in a group, check it less.",
    },
    { type: "heading", text: "How often to review", id: "frequency" },
    {
      type: "table",
      headers: ["Trigger", "What to check"],
      rows: [
        ["A creator goes on a shortlist", "Everything except past notes"],
        ["Before outreach", "Contact details and recent activity"],
        ["After a campaign", "Add results, delivery notes and a new date"],
        ["Every quarter", "Groups A and B"],
        ["Every six months", "Group C and inactive records"],
        ["Once a year", "Retire anything unused for 12 months, unless someone makes a case for it"],
      ],
    },
    {
      type: "paragraph",
      text: "These intervals are a sensible start, not an industry standard. A team booking creators weekly will need shorter ones. Put a real name against the quarterly review. A job owned by 'the team' isn't owned.",
    },
    { type: "heading", text: "A worked example", id: "worked-example" },
    {
      type: "paragraph",
      text: "This example is hypothetical. A Jaipur home-décor brand has 420 rows. Merging removes 48 duplicates, leaving 372. Triage gives 30 active, 90 likely, 140 maybe and 112 with no reason to keep.",
    },
    {
      type: "paragraph",
      text: "The team retires the 112 straight away. It fully rechecks the 120 in the first two groups at about five minutes each, which is ten hours shared between two people over a week. Of those, 85 still fit, 20 are inactive and 15 have moved to another niche. The 'maybe' group waits.",
    },
    {
      type: "paragraph",
      text: "The sheet has gone from 420 doubtful names to 85 that can be used today. It also reveals that only four of them post in Gujarati, although Gujarat is the brand's second-largest market. That gap becomes the next search.",
    },
    { type: "heading", text: "A quality standard for new records", id: "quality-standard" },
    {
      type: "paragraph",
      text: "Don't let the next 400 names in without a check. A new record should have all of these before it counts as a prospect.",
    },
    {
      type: "list",
      items: [
        "A handle in the agreed format, checked against existing rows.",
        "One main niche from your fixed list.",
        "City and language, marked confirmed or assumed.",
        "Typical recent views, with the date.",
        "One sentence on why you'd use this creator.",
        "The name of the person who added them.",
      ],
    },
    { type: "paragraph", text: "The sentence is the best filter. If nobody can write it, the creator isn't a prospect yet." },
    { type: "heading", text: "Database maintenance checklist", id: "checklist" },
    {
      type: "template",
      label: "Influencer database maintenance checklist",
      text: "BEFORE YOU START\n[ ] Back up the file\n[ ] Agree statuses and one owner\n\nCLEAN\n[ ] Standardise handles and merge duplicates\n[ ] Keep previous handles and campaign notes\n[ ] Sort into active / likely / maybe / no reason\n[ ] Retire the 'no reason' group\n\nRECHECK (active and likely)\n[ ] Profile opens and is active\n[ ] Niche, city and language still correct\n[ ] Typical recent views updated\n[ ] Contact detail confirmed, with source\n[ ] New competitor work noted\n[ ] Last checked and next review dates added\n\nFINISH\n[ ] Contact details you no longer need deleted\n[ ] Gaps by niche, city and language listed\n[ ] Next quarterly review in the calendar",
    },
    { type: "heading", text: "Common mistakes", id: "common-mistakes" },
    {
      type: "list",
      items: [
        "Updating follower counts for everyone and calling it a refresh.",
        "Checking records alphabetically instead of by likely use.",
        "Overwriting a date without checking the facts behind it.",
        "Deleting a creator with their delivery history.",
        "Keeping separate 'final' and 'final new' copies of the sheet.",
      ],
    },
    { type: "heading", text: "Where to start", id: "conclusion" },
    {
      type: "paragraph",
      text: "Back up the file, then sort the handle column and merge duplicates. That single step usually shows how far the sheet has drifted. Next, put the cleaned names into lists your team can follow; our guide to organising creator lists covers naming and review dates.",
      links: [{ text: "organising creator lists", href: "/blog/organise-influencer-lists-for-agencies" }],
    },
  ],
  faqs: [
    {
      question: "How often should an influencer database be updated?",
      answer: "Check a creator whenever they're shortlisted and before outreach. Beyond that, review active and likely creators every quarter and the rest every six months, then adjust based on how often you find changes.",
    },
    {
      question: "Should I delete inactive influencers from my database?",
      answer: "Not if they were a good fit. Mark them inactive and look again in six months. Delete records when there is no relationship, no reason to keep them, or the creator asks for removal.",
    },
    {
      question: "How do I find duplicate creators in a spreadsheet?",
      answer: "Standardise handles by removing links, the @ sign, spaces and capitals, then sort or highlight duplicates. Also compare email addresses, phone numbers and name with city, because a renamed account won't match by handle.",
    },
    {
      question: "What should I recheck before contacting a creator again?",
      answer: "Confirm the account is active, the content still fits, the contact detail is current and there's no recent competitor work. Ask for fresh Insights before you agree a booking.",
    },
    {
      question: "Does Kudozz Influencer Discovery clean my database automatically?",
      answer: "No. You can use it to search Indian Instagram creators, review profile metrics and save creators to lists. Merging duplicates and updating your own spreadsheet remains a manual process.",
    },
  ],
};
