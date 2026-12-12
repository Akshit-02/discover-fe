import type { BlogPost } from "./types";

export const influencerReportForClients: BlogPost = {
  slug: "influencer-marketing-report-for-clients",
  category: "Agency Resources",
  title: "How to Create Influencer Marketing Reports for Agency Clients",
  seoTitle: "Influencer Marketing Report for Clients: Agency Template",
  excerpt:
    "A client-facing report structure for agencies: objective recap, executive summary, creator-wise results, budget utilisation, attribution limits, learnings and next-campaign recommendations, with a worked hypothetical example.",
  metaDescription:
    "Build an influencer marketing report for clients: structure, metric definitions, creator-wise table, budget use, attribution limits and an executive summary.",
  author: { name: "Kudozz Strategy Team", url: "https://www.kudozz.in/about" },
  publishedAt: "2026-12-12",
  readingTime: "13 min read",
  primaryKeyword: "influencer marketing report for clients",
  keywords: [
    "influencer marketing report for clients",
    "influencer campaign reporting template",
    "influencer marketing agency reporting",
    "influencer campaign performance report",
    "influencer campaign analytics",
    "creator campaign report format",
    "influencer marketing results presentation",
  ],
  hero: {
    src: "/blog/influencer-marketing-report-for-clients.svg",
    alt: "Structure of a client-facing influencer campaign report: objective recap, executive summary, campaign overview, creator-wise results, content performance, traffic and conversions, budget utilisation, learnings and recommendations, with data sources and dates in an appendix",
    width: 1600,
    height: 700,
  },
  endCta: {
    headline: "Start the next campaign from what the report taught you",
    body: "Search Instagram creators in India by niche, city, language, follower range, engagement rate and average views to find more creators like the ones who performed, and keep each client's candidates in a named list. New accounts get 30 free credits, no card required.",
    ctaLabel: "Research creators for the next round",
  },
  body: [
    {
      type: "paragraph",
      text: "An influencer marketing report for clients is the document that decides whether the next campaign happens. The creators have posted, the client has seen a few Reels in their feed, and now the brand manager has to explain to their founder or finance team what the money bought. Your report either makes that conversation easy or leaves them guessing.",
    },
    {
      type: "paragraph",
      text: "This guide covers the client-facing report an agency sends at the end of a campaign: how to structure it, which metrics to define and how, how to show creator-wise results and budget use, how to be honest about attribution, and how to turn results into recommendations. It includes a report template, a worked example with hypothetical numbers and a presentation checklist.",
    },
    { type: "heading", text: "Quick answer", id: "quick-answer" },
    {
      type: "paragraph",
      text: "A good client report starts with the objective and targets agreed in the proposal, then gives a one-page executive summary, creator-wise results, content performance, tracked traffic and conversions, and budget utilisation against the approved budget. Define every metric, state data sources and dates, explain what attribution cannot capture, and finish with specific learnings and recommendations for the next campaign.",
    },
    { type: "heading", text: "Start with the objective you agreed, not the numbers you got", id: "start-with-the-objective" },
    {
      type: "paragraph",
      text: "The most common reporting mistake is leading with the biggest number. If the proposal promised orders and the report opens with 4 lakh views, the client notices the switch. Open every report by restating the objective, the KPIs and any targets from the signed proposal, word for word if possible. Then report against them, including the ones you missed.",
    },
    {
      type: "paragraph",
      text: "This is also why reporting starts before the campaign. If the proposal did not set a primary KPI, a tracking method and a reporting date, the report has nothing firm to measure against. Our guide to influencer marketing KPIs explains how to match KPIs to objectives, and the proposal template guide shows where they belong in the proposal itself.",
      links: [
        { text: "influencer marketing KPIs", href: "/blog/influencer-marketing-kpis" },
        { text: "proposal template guide", href: "/blog/influencer-marketing-proposal-template-for-agencies" },
      ],
    },
    { type: "heading", text: "Reach, impressions, views, engagement and conversions: define them in the report", id: "metric-definitions" },
    {
      type: "paragraph",
      text: "Clients mix these terms up, and so do many reports. Put a short definitions table near the front so everyone reads the numbers the same way. Instagram's About Instagram insights page defines views as the number of times content was played or displayed, and counts unique accounts separately. Meta's developer blog post of January 2025 says Instagram made views the primary metric in August 2024 and deprecated the older impressions and plays metrics in its API on 21 April 2025. So if a client compares this report with an old one that used impressions, flag that the definitions changed.",
      links: [
        { text: "About Instagram insights", href: "https://www.facebook.com/help/instagram/788388387972460" },
        {
          text: "Meta's developer blog post of January 2025",
          href: "https://developers.facebook.com/blog/post/2025/01/21/making-it-easier-to-build-integrations-across-the-instagram-api-and-marketing-api/",
        },
      ],
    },
    {
      type: "table",
      headers: ["Metric", "What it means", "Where it comes from", "What it does not tell you"],
      rows: [
        ["Reach (accounts reached / viewers)", "Unique accounts that saw the content at least once", "Creator's Instagram Insights", "How many times they saw it, or whether they cared"],
        ["Impressions", "Older term for the number of times content was displayed; Instagram now reports views instead", "Older reports and some third-party tools", "Comparable to today's views without checking the definition"],
        ["Views", "Number of times content was played or displayed, including repeat views", "Creator's Insights", "Unique people; one person can add several views"],
        ["Engagement (interactions)", "Likes, comments, saves and shares", "Creator's Insights or the public post", "Whether the people engaging are potential buyers"],
        ["Engagement rate", "Interactions divided by views, reach or followers; state which one", "Calculated by the agency", "Anything, if the formula changes between creators"],
        ["Link clicks and sessions", "Visits to the client's site from tracked links", "Client's GA4 using UTM parameters", "Visits from people who saw the post but typed the URL"],
        ["Conversions", "Orders, sign-ups or leads you can tie to a creator", "Client's GA4, Shopify or marketplace dashboards, discount code reports", "Every sale the campaign influenced"],
      ],
    },
    { type: "heading", text: "A report structure you can reuse", id: "report-structure" },
    {
      type: "paragraph",
      text: "Keep the same structure across clients and campaigns so your team builds reports faster and clients learn where to look. The executive summary goes first and fits on one page; everything else supports it.",
    },
    {
      type: "template",
      label: "Client influencer campaign report structure",
      text: "1. COVER AND OBJECTIVE RECAP\nClient, campaign name, dates, report date, prepared by\nObjective, primary KPI and targets as agreed in the proposal (version and date)\n\n2. EXECUTIVE SUMMARY (one page)\nResult against each target | Total spend vs approved budget | Top 2-3 learnings | Top 2-3 recommendations\n\n3. CAMPAIGN OVERVIEW\nCreators (role, tier, city, language) | Deliverables planned vs delivered | Go-live dates | Changes during the campaign and why\n\n4. RESULTS VS TARGETS\nTable: KPI | Target | Actual | Status | Comment\n\n5. CREATOR-WISE PERFORMANCE\nFee | Deliverables | Views | Reach | Interactions | Engagement rate (formula stated) | Clicks | Orders or leads | Cost per 1,000 views | Cost per order\n\n6. CONTENT PERFORMANCE\nTop and bottom posts with screenshots | Formats and hooks that worked | Comment themes (questions, objections, buying intent)\n\n7. TRAFFIC AND CONVERSIONS\nUTM sessions by creator | Discount code redemptions | Marketplace or offline signals | Attribution notes\n\n8. BUDGET UTILISATION\nApproved vs spent by line (creator fees, product and shipping, usage rights, agency fee) | Variance and reasons\n\n9. LEARNINGS\nWhat worked, what didn't, what we are unsure about\n\n10. RECOMMENDATIONS FOR THE NEXT CAMPAIGN\nKeep | Change | Test | Indicative budget and timeline\n\nAPPENDIX\nData sources and pull dates | Insights screenshots | Formulas | Tracking links and codes",
    },
    { type: "heading", text: "How to gather the data without chasing it at the end", id: "gathering-data" },
    {
      type: "paragraph",
      text: "Agency reports depend on two sources the agency does not own: the creator's Insights and the client's analytics. Collect both on a schedule.",
    },
    {
      type: "list",
      ordered: true,
      items: [
        "Write the reporting requirement into each creator agreement: Insights screenshots for every post (views, reach, interactions, link clicks, top audience cities) at a fixed point, such as 7 days after go-live.",
        "Agree with the client, before launch, who pulls GA4, Shopify or marketplace data and on which date. Ask for view access where possible.",
        "Give every creator a unique UTM link and a unique discount code, and test both before go-live.",
        "Capture public numbers (likes, comments) on the same day you collect screenshots, so the figures line up.",
        "Log every data pull with its date in the appendix. Numbers keep changing after posting, so dates matter.",
      ],
    },
    {
      type: "paragraph",
      text: "For UTM naming conventions and how GA4 groups creator traffic, see our main-site guide to tracking influencer conversions with UTM parameters, and Google's own help page on GA4 campaign data.",
      links: [
        { text: "tracking influencer conversions with UTM parameters", href: "https://www.kudozz.in/blog/influencer-utm-tracking" },
        { text: "Google's own help page on GA4 campaign data", href: "https://support.google.com/analytics/answer/10917952" },
      ],
    },
    { type: "heading", text: "Worked example: creator-wise performance table", id: "worked-example" },
    {
      type: "paragraph",
      text: "Everything in this example is hypothetical. A Bengaluru agency ran a four-week launch for an Ahmedabad D2C cold-brew coffee brand with five Instagram creators. The primary KPI was orders through creator discount codes; the approved creator budget was ₹3,00,000, separate from the agency fee.",
    },
    {
      type: "table",
      headers: ["Creator (hypothetical)", "Fee", "Views", "Interactions", "Eng. rate by views", "UTM sessions", "Code orders", "Cost per 1,000 views", "Cost per order"],
      rows: [
        ["Creator A: lifestyle, Mumbai", "₹90,000", "1,80,000", "7,200", "4.0%", "2,100", "84", "₹500", "₹1,071"],
        ["Creator B: coffee and food, Bengaluru", "₹45,000", "60,000", "4,200", "7.0%", "1,350", "96", "₹750", "₹469"],
        ["Creator C: home cafe recipes, Pune", "₹30,000", "25,000", "2,000", "8.0%", "640", "52", "₹1,200", "₹577"],
        ["Creator D: fitness, Delhi NCR", "₹60,000", "40,000", "1,200", "3.0%", "380", "12", "₹1,500", "₹5,000"],
        ["Creator E: comedy, Ahmedabad", "₹50,000", "1,00,000", "5,000", "5.0%", "900", "41", "₹500", "₹1,220"],
        ["Total", "₹2,75,000", "4,05,000", "19,600", "4.8%", "5,370", "285", "₹679", "₹965"],
      ],
    },
    { type: "subheading", text: "How the numbers were calculated" },
    {
      type: "list",
      items: [
        "Engagement rate by views = interactions ÷ views × 100. Creator B: 4,200 ÷ 60,000 × 100 = 7.0%.",
        "Cost per 1,000 views = fee ÷ views × 1,000. Creator A: ₹90,000 ÷ 1,80,000 × 1,000 = ₹500.",
        "Cost per order = fee ÷ code orders. Creator C: ₹30,000 ÷ 52 = ₹577 (rounded).",
        "Blended figures use totals: ₹2,75,000 ÷ 285 orders = ₹965 per order; ₹2,75,000 ÷ 4,05,000 × 1,000 = ₹679 per 1,000 views.",
      ],
    },
    {
      type: "paragraph",
      text: "Read the table the way a client would. Creators A and E delivered the cheapest views, but Creator B delivered the most orders at the lowest cost per order, with a third of A's views. Creator D looked fine on followers before the campaign and delivered the weakest result on every measure. A useful report says this plainly and explains why: in this hypothetical, D's audience comments were mostly about workouts, with few questions about the product.",
    },
    {
      type: "paragraph",
      text: "Then be honest about the commercial picture. If the average order value was ₹550, 285 code orders are about ₹1,56,750 in tracked revenue against ₹2,75,000 in creator fees. On tracked first orders alone, the campaign did not pay back. That does not automatically make it a failure: repeat purchases, untracked sales and awareness may change the picture, but say which of those you can show and which you are assuming. Our guide to influencer marketing ROI explains how to calculate return on profit rather than revenue.",
      links: [{ text: "influencer marketing ROI", href: "/blog/influencer-marketing-roi" }],
    },
    { type: "heading", text: "Budget utilisation: approved vs spent", id: "budget-utilisation" },
    {
      type: "paragraph",
      text: "Clients rarely ask for this section and always read it. Show each budget line from the proposal next to what was actually spent, with a reason for every variance. In the hypothetical example, approved creator spend was ₹3,00,000; actual creator fees were ₹2,75,000 plus ₹12,000 for product and shipping, a total of ₹2,87,000, or 95.7% utilisation. The ₹13,000 difference came from replacing one creator with a backup who quoted less. Say whether unspent budget is being returned, carried forward or used elsewhere, as agreed with the client.",
    },
    { type: "heading", text: "Attribution: what UTMs and discount codes cannot capture", id: "attribution-limits" },
    {
      type: "paragraph",
      text: "UTM links and codes are the best tools most agencies have, and both undercount. Name the gaps in the report so nobody reads tracked orders as total impact, and so nobody inflates them either.",
    },
    {
      type: "list",
      items: [
        "Dark social: viewers share Reels in DMs and WhatsApp, and later buy without a tracked link.",
        "Delayed and direct visits: someone sees a Reel, then searches the brand name or types the URL days later.",
        "Code leakage: creator codes end up on coupon sites, so some redemptions are not from that creator's audience.",
        "Marketplace sales: orders on Amazon, Flipkart, Nykaa or quick-commerce apps often cannot be tied to a creator at all.",
        "Offline visits: cafe, store or event footfall rarely carries a code.",
        "Views are not sales: a high view count shows the content was seen, not that it moved anyone to buy.",
      ],
    },
    {
      type: "paragraph",
      text: "If the client wants a fuller picture, suggest a method for next time, such as a holdout city, a before-and-after comparison of branded search, or a post-purchase \"where did you hear about us\" question. Our main-site guide to influencer marketing attribution models compares the options.",
      links: [{ text: "influencer marketing attribution models", href: "https://www.kudozz.in/blog/influencer-marketing-attribution-models" }],
    },
    {
      type: "cta",
      headline: "Turn the report's learnings into a better creator mix",
      body: "When a report shows which creator profiles worked, Kudozz Influencer Discovery helps you find more like them: search Instagram creators in India by niche, city, language, follower range, minimum engagement rate and minimum average views, and save candidates into a named list for the client's next campaign. Kudozz is a discovery tool; campaign reporting stays with your team.",
      ctaLabel: "Find similar creators",
    },
    { type: "heading", text: "Sample executive summary", id: "executive-summary" },
    {
      type: "template",
      label: "Executive summary (hypothetical campaign)",
      text: "CAMPAIGN: Cold-brew launch, 4 weeks, 5 Instagram creators\nOBJECTIVE (from proposal v2): Drive first orders through creator codes. Target: 350 code orders.\n\nRESULT: 285 tracked code orders (81% of target) and 5,370 tracked site sessions from 4,05,000 views.\nSPEND: ₹2,87,000 of ₹3,00,000 approved creator budget (95.7%). Blended cost per tracked order: ₹965 on creator fees.\n\nWHAT WORKED: Food and coffee creators (B, C) drove 52% of orders for 27% of creator fees. Recipe-style Reels outperformed product-showcase Reels.\nWHAT DIDN'T: The fitness creator (D) delivered 12 orders; audience comments showed little interest in the product.\nCAVEATS: Tracked orders exclude marketplace sales and untracked visits; two codes appeared on coupon sites in week 3.\n\nRECOMMENDATIONS: Shift budget to food and home-cafe creators in Bengaluru, Pune and Mumbai; re-license B's and C's Reels as partnership ads; test 6 nano recipe creators in place of one large lifestyle creator.",
    },
    {
      type: "paragraph",
      text: "The figures in that summary come from the table above: Creators B and C delivered 96 + 52 = 148 of 285 orders (52%) for ₹75,000 of ₹2,75,000 in fees (27%).",
    },
    { type: "heading", text: "Learnings and recommendations that clients can act on", id: "recommendations" },
    {
      type: "paragraph",
      text: "\"Engagement was strong\" is not a learning. A learning names a cause and a decision. Structure recommendations as keep, change and test, each with a reason from the data and a rough cost. Separate what the data shows from what your team believes, and label the second as a hypothesis. If you run an internal review before the client meeting, our main-site guide to influencer campaign post-mortems has an agenda you can adapt.",
      links: [{ text: "influencer campaign post-mortems", href: "https://www.kudozz.in/blog/influencer-campaign-post-mortem" }],
    },
    {
      type: "paragraph",
      text: "Reports are also a retention tool. A client who receives the same honest structure every time learns to trust the agency even when a campaign misses. We cover that side in our guide to client retention at an influencer marketing agency.",
      links: [{ text: "client retention at an influencer marketing agency", href: "/blog/client-retention-for-influencer-marketing-agencies" }],
    },
    { type: "heading", text: "Client presentation checklist", id: "presentation-checklist" },
    {
      type: "list",
      items: [
        "The objective, KPIs and targets match the signed proposal version.",
        "Every metric has a definition and every engagement rate states its formula.",
        "Each number has a source and a pull date in the appendix.",
        "Totals add up across the creator table, summary and budget section.",
        "Missed targets are reported as clearly as met ones.",
        "Attribution limits are stated in plain language.",
        "Screenshots are attached for the top and bottom posts.",
        "Recommendations name a creator type, format, budget and timeline.",
        "Any disclosure issues during the campaign are noted with the fix made, in line with ASCI's influencer guidelines.",
        "The summary fits on one page and is readable by someone who skips the rest.",
      ],
    },
    {
      type: "paragraph",
      text: "The disclosure point matters because ASCI's influencer guidelines hold both the advertiser and the influencer responsible for proper labels. Recording that every post carried a clear label is part of the agency's job, not a footnote.",
      links: [
        { text: "ASCI's influencer guidelines", href: "https://www.ascionline.in/wp-content/uploads/2023/08/GUIDELINES-FOR-INFLUENCER-ADVERTISING-IN-DIGITAL-MEDIA.pdf" },
      ],
    },
    { type: "heading", text: "Common mistakes in client-facing influencer reports", id: "common-mistakes" },
    {
      type: "list",
      items: [
        "Opening with the largest vanity number instead of the agreed objective.",
        "Mixing views, reach and impressions, or comparing them across reports with different definitions.",
        "Reporting tracked orders as the campaign's total sales impact, or claiming untracked sales without evidence.",
        "Leaving out the budget section or hiding overspend in a total.",
        "Listing results with no learnings, or learnings with no recommendations.",
        "Sending a 30-slide deck when the client needed a one-page summary and a call.",
      ],
    },
    { type: "heading", text: "Bringing it together", id: "conclusion" },
    {
      type: "paragraph",
      text: "A client report should answer three questions: did we do what we said, what did the money buy, and what should we do next. Restate the agreed objective, define the metrics, show creator-wise results and budget use, be specific about attribution limits, and end with recommendations the client can approve. When those recommendations call for a new creator mix, Kudozz Influencer Discovery can help your team research Instagram creators in India for the next round.",
      links: [{ text: "Kudozz Influencer Discovery", href: "/" }],
    },
  ],
  faqs: [
    {
      question: "What should an influencer campaign report for a client include?",
      answer:
        "The agreed objective and targets, a one-page executive summary, a campaign overview, creator-wise performance, content performance, tracked traffic and conversions, budget utilisation against the approved budget, learnings, and recommendations for the next campaign, with data sources and dates in an appendix.",
    },
    {
      question: "What is the difference between reach and views on Instagram?",
      answer:
        "Reach counts unique accounts that saw the content. Views count the number of times it was played or displayed, so one person watching a Reel three times adds three views but one to reach. Instagram now uses views as its main consumption metric in place of the older impressions.",
    },
    {
      question: "Should engagement rate be calculated by followers or by views in a campaign report?",
      answer:
        "For post-campaign reporting, interactions divided by views or reach is usually more useful, because it reflects the people who actually saw the content. Followers-based rates are fine for pre-campaign comparison. Whichever you choose, state the formula and use it for every creator.",
    },
    {
      question: "How do agencies get campaign data from creators?",
      answer:
        "Only the creator can see their Instagram Insights, so write a reporting requirement into the agreement: screenshots of views, reach, interactions, link clicks and top audience cities for each post at a fixed time after go-live. Collect them for every creator on the same schedule.",
    },
    {
      question: "How should a report handle a campaign that missed its target?",
      answer:
        "State the miss clearly next to the target, explain the likely causes with evidence, separate facts from hypotheses, and propose specific changes or a smaller test. Clients tend to trust an agency more when bad news arrives early, with a plan, than when it is buried.",
    },
    {
      question: "Does Kudozz Influencer Discovery create campaign reports?",
      answer:
        "No. Kudozz is an Instagram creator discovery tool for India. Its profile metrics, such as average views and engagement rate, are research inputs before a campaign. Campaign results come from creators' Insights and the client's analytics, and reporting is done by your team.",
    },
  ],
  related: [
    "client-retention-for-influencer-marketing-agencies",
    "influencer-marketing-kpis",
    "influencer-marketing-roi",
    "influencer-marketing-proposal-template-for-agencies",
  ],
};
