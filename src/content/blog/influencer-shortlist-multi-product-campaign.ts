import type { BlogPost } from "./types";

export const influencerShortlistMultiProduct: BlogPost = {
  slug: "influencer-shortlist-multi-product-campaign",
  category: "Creator Discovery",
  title: "How to Build a Creator Shortlist for a Multi-Product Brand Campaign",
  seoTitle: "Influencer Shortlist for a Multi-Product Brand Campaign",
  excerpt: "One brand, several products, different buyers. How to turn a product range into separate creator searches, avoid booking the same kind of creator five times, and present one balanced shortlist.",
  metaDescription: "Build an influencer shortlist for a brand campaign with several products: group products by buyer, run separate searches, control overlap and compare creators.",
  author: { name: "Kudozz Strategy Team", url: "https://www.kudozz.in/about" },
  publishedAt: "2026-12-17",
  readingTime: "8 min read",
  primaryKeyword: "influencer shortlist for brand campaign",
  keywords: [
    "influencer shortlist for brand campaign",
    "creator shortlist",
    "multi-product influencer campaign",
    "creator selection for product campaigns",
    "Instagram creator shortlist",
    "influencer research for brands",
  ],
  hero: {
    src: "/blog/influencer-shortlist-multi-product-campaign.svg",
    alt: "A product range split into three buyer groups, each with its own creator search and list, then combined into one balanced shortlist after checking for overlap",
    width: 1600,
    height: 700,
  },
  related: [
    "how-to-find-instagram-influencers-for-target-audience",
    "how-to-choose-influencers-by-follower-count",
    "how-to-find-influencers-for-ecommerce-brands",
    "influencer-marketing-brief-template",
  ],
  endCta: {
    headline: "Build One List for Each Product Group",
    body: "Filter Instagram creators in India by niche, city, language, follower range and engagement, then save your picks into a named list for each product group. You get 30 free credits on signup, valid for 30 days.",
    ctaLabel: "Start your first list",
  },
  body: [
    {
      type: "paragraph",
      text: "A kitchen brand wants to promote a cast-iron tawa, a kids' lunchbox and a steel bottle in one campaign. Someone searches for 'food creators', saves thirty, and gives each of them whichever product is left. The tawa does well. The lunchbox goes to a street-food reviewer with no children in sight.",
    },
    {
      type: "paragraph",
      text: "The creators weren't bad. The search was built around the brand when it should have been built around three different buyers.",
    },
    { type: "heading", text: "Quick answer", id: "quick-answer" },
    {
      type: "paragraph",
      text: "To build a shortlist for a multi-product campaign, group products by buyer, not by category. Write one creator profile for each group, run a separate search for each, and keep separate lists with primary picks and backups. Then combine the lists to check audience overlap, repeated styles, locations and budget. Finish with one table showing why each creator fits their product.",
    },
    { type: "heading", text: "First decide which products deserve creators", id: "choose-products" },
    {
      type: "paragraph",
      text: "Not every product needs to be in the campaign. Favour those that are in stock, easy to show on camera, good enough to earn repeat orders and profitable after a creator fee. If you haven't decided yet, use our parent site's product prioritisation scorecard first.",
      links: [
        {
          text: "product prioritisation scorecard",
          href: "https://www.kudozz.in/blog/which-products-to-promote-with-influencers",
        },
      ],
    },
    {
      type: "paragraph",
      text: "Then give each one a role. A lead product gets most of the creators. A support product gets a smaller group. A range product appears naturally beside the others and needs no creators of its own.",
    },
    { type: "heading", text: "Step 1: Group products by buyer", id: "group-by-buyer" },
    {
      type: "paragraph",
      text: "Two products belong in the same group when the same person would buy both for a similar reason. Catalogue categories often get this wrong.",
    },
    {
      type: "table",
      headers: ["Product", "Catalogue category", "Who buys it and why", "Creator group"],
      rows: [
        ["Cast-iron tawa", "Cookware", "Home cooks who want better rotis and dosas", "A: home cooking"],
        ["Cast-iron kadhai", "Cookware", "The same home cooks, same reason", "A: home cooking"],
        ["Kids' lunchbox", "Storage", "Parents packing school tiffin", "B: parenting"],
        ["Steel bottle", "Storage", "Office commuters and gym-goers", "C: daily routine and fitness"],
      ],
    },
    {
      type: "paragraph",
      text: "The lunchbox and the bottle sit on the same shelf in the warehouse and need completely different creators. The tawa and kadhai can share. Aim for two to four groups. Beyond that, most budgets get too thin to learn anything.",
    },
    { type: "heading", text: "Step 2: Write a creator profile for each group", id: "creator-profile" },
    {
      type: "paragraph",
      text: "Keep each profile short enough to turn into search filters. Separate what you can filter from what you must judge yourself.",
    },
    {
      type: "template",
      label: "Creator profile (one per product group)",
      text: "GROUP: [A: home cooking]\nPRODUCTS: [tawa, kadhai]\nBUYER: [home cooks, 25-45, cook daily]\nCREATOR'S JOB: [show the pan in use; explain seasoning]\n\nFILTER FOR\nNiche:\nState / city:\nLanguage:\nFollower range:\nMinimum engagement / average views:\nPosting frequency:\n\nJUDGE BY WATCHING\nDoes the product fit what they already post?\nAre comments from likely buyers?\nCan they demonstrate clearly?\nRecent competitor partnerships?\n\nASK THE CREATOR\nAudience city, age and gender from Insights:\nAvailability and fee:\n\nNOT SUITABLE IF:",
    },
    {
      type: "paragraph",
      text: "The third block matters because public profiles don't show who follows a creator. Filters tell you about the creator. Only their Insights tell you about the audience. For the full check, see how to find influencers for your target audience.",
      links: [
        {
          text: "how to find influencers for your target audience",
          href: "/blog/how-to-find-instagram-influencers-for-target-audience",
        },
      ],
    },
    { type: "heading", text: "Step 3: Run one search per group", id: "search-per-group" },
    {
      type: "paragraph",
      text: "Resist the single broad search. Here is how the kitchen brand's three groups become three searches.",
    },
    {
      type: "table",
      headers: ["Filter", "A: home cooking", "B: parenting", "C: daily routine"],
      rows: [
        ["Niche", "Food & Beverages", "Parenting & Family", "Health & Fitness, Fashion & Lifestyle"],
        ["Languages", "Hindi, Tamil, Marathi", "Hindi, English", "English, Hindi"],
        [
          "Locations",
          "Cities with strong cookware orders",
          "Metros and large cities",
          "Bengaluru, Pune, Gurugram",
        ],
        ["Follower range", "10K to 100K", "5K to 100K", "10K to 100K"],
        [
          "Look for while watching",
          "Real cooking on a home stove",
          "Actual tiffin routines",
          "Commute, desk or gym content",
        ],
      ],
    },
    {
      type: "paragraph",
      text: "In Kudozz Influencer Discovery you can combine several niches, languages and cities in one search, set follower ranges and minimum engagement, and sort by average views or likes. The filters are kept in the page address, so you can send a search to a colleague who has an account. Opening a profile costs 1 credit and an advanced filter set costs 2, so it pays to write the profile before you search.",
    },
    {
      type: "cta",
      headline: "Search by Product Group, Not by Brand",
      body: "Set the niche, language, city and follower range for one group of buyers, review the creators that fit, and save them before you move on to the next group.",
      ctaLabel: "Try a creator search",
    },
    { type: "heading", text: "Step 4: Keep a separate list for each group", id: "separate-lists" },
    {
      type: "paragraph",
      text: "Name lists so that anyone can understand them in three months: 'Mar27 | Tawa | Home cooks | Primary'. Keep primary picks and backups apart. Longlist about two to three times the number you need, then cut.",
    },
    {
      type: "paragraph",
      text: "Lists in Discovery hold up to 50 creators each and belong to your own account. To share a final shortlist with people who don't use the tool, copy your picks into the table in Step 7. Add your notes on fit and quotes there too.",
    },
    { type: "heading", text: "Step 5: Compare creators within a group first", id: "compare" },
    {
      type: "paragraph",
      text: "A parenting creator and a fitness creator shouldn't compete for the same slot. Rank each group on its own, then compare groups. Within a group, use recent typical views, engagement, content fit, audience evidence and quoted fee. Work out cost per thousand views as fee divided by typical views, multiplied by 1,000.",
    },
    {
      type: "paragraph",
      text: "Use that number to question a quote, not to predict a result. Past views are no guarantee of the next post. More on this is in choosing influencers by follower count and the Kudozz guide to comparing multiple influencers.",
      links: [
        { text: "choosing influencers by follower count", href: "/blog/how-to-choose-influencers-by-follower-count" },
        { text: "comparing multiple influencers", href: "https://www.kudozz.in/blog/influencer-ranking" },
      ],
    },
    { type: "heading", text: "Step 6: Check the mix across groups", id: "check-mix" },
    { type: "paragraph", text: "Now place the lists side by side. Problems appear here that can't be seen within one list." },
    {
      type: "list",
      items: [
        "Overlap: do creators in different groups share an audience? Reaching one parent with two products may be useful. Paying twice for it by accident is not. The Kudozz guide to audience overlap shows how to check.",
        "Repetition: are five creators making the same overhead recipe video? Keep the best two and look for a different setting.",
        "Location: does every group lean towards Mumbai and Delhi because those creators were easier to find?",
        "Language: is each important market covered by someone who speaks naturally to it?",
        "Concentration: would the campaign collapse if your one large creator dropped out?",
        "Crossover: could one creator honestly use two products? A parent who cooks may suit the tawa and the lunchbox. Book them for one main story and let the other appear naturally.",
      ],
    },
    {
      type: "paragraph",
      text: "For a fuller method, see audience overlap between influencers.",
      links: [
        { text: "audience overlap between influencers", href: "https://www.kudozz.in/blog/influencer-audience-overlap" },
      ],
    },
    { type: "heading", text: "Step 7: Fit the shortlist to the budget", id: "budget" },
    {
      type: "paragraph",
      text: "Split the budget by product role before quotes arrive. Otherwise the creator who replies first gets the money. The figures below are invented for illustration and are not market rates.",
    },
    {
      type: "table",
      headers: ["Group", "Role", "Creators", "Backups", "Creator budget"],
      rows: [
        ["A: home cooking", "Lead", "8", "4", "₹2,20,000"],
        ["B: parenting", "Support", "6", "3", "₹1,50,000"],
        ["C: daily routine", "Support", "4", "2", "₹80,000"],
        ["Cross-range creators", "Link the range", "2", "1", "₹50,000"],
        ["Total", "", "20", "10", "₹5,00,000"],
      ],
    },
    {
      type: "paragraph",
      text: "If quotes come in high, cut a group before you cut every group. Eight good creators for two products will teach you more than three for each of four. Remember product cost, shipping and usage rights, which sit outside these creator fees.",
    },
    { type: "heading", text: "The final shortlist template", id: "template" },
    {
      type: "paragraph",
      text: "One row for each creator and product. This is the version you share with your product, finance and brand teams.",
    },
    {
      type: "template",
      label: "Multi-product creator shortlist",
      text: "Product group | Product | Creator | Handle | City | Language | Followers | Typical views (last 10-12 Reels) | Engagement | Audience evidence (seen / requested / none) | Why this product | Content idea | Quoted fee | Cost per 1,000 views | Overlap or conflict | Status (primary / backup / rejected) | Reviewer | Decision\n\nSUMMARY\nProducts covered:\nCreators per product:\nCities and languages covered:\nBudget used / remaining:\nBackups per product:\nOpen questions:",
    },
    {
      type: "paragraph",
      text: "The 'Why this product' column does the heavy lifting. If the reason would fit any product in the range, the creator is probably in the wrong group.",
    },
    { type: "heading", text: "How to share it without endless feedback", id: "sharing" },
    {
      type: "list",
      items: [
        "Send the creator profile for approval before anyone sees names.",
        "Ask each product owner to comment only on their own group.",
        "Offer two decisions: approve or replace, with a reason.",
        "Set one date for feedback, then close the list.",
        "Record rejections so the same creator isn't suggested next quarter.",
      ],
    },
    { type: "heading", text: "When a product changes mid-campaign", id: "changes" },
    {
      type: "paragraph",
      text: "Products go out of stock and launch dates slip. For each group, note which creators could switch to another product without looking odd. A home cook can move from the tawa to the kadhai. A fitness creator can't suddenly endorse a lunchbox. Where no switch makes sense, pause and reschedule instead of forcing a fit.",
    },
    { type: "heading", text: "Common mistakes", id: "common-mistakes" },
    {
      type: "list",
      items: [
        "Building one large list, then assigning products at the end.",
        "Giving every product the same number of creators, whatever its role.",
        "Asking one creator to feature four products in a single Reel.",
        "Judging all groups on sales when one product is new and another is well known.",
        "Using the same brief for every group. Each needs its own message and demonstration.",
      ],
    },
    {
      type: "paragraph",
      text: "Our influencer brief template can be copied once for each group.",
      links: [{ text: "influencer brief template", href: "/blog/influencer-marketing-brief-template" }],
    },
    { type: "heading", text: "Where to start", id: "conclusion" },
    {
      type: "paragraph",
      text: "Write your products in one column and the buyer's reason in the next. Draw a line around the rows that share a reason. Those are your creator groups, and you can begin the first search today. If you'd rather have a team handle creator selection, contracts and coordination across the range, Kudozz offers managed influencer marketing separately from this tool.",
      links: [{ text: "managed influencer marketing", href: "https://www.kudozz.in/services/influencer-marketing" }],
    },
  ],
  faqs: [
    {
      question: "Can one influencer promote several products from the same brand?",
      answer: "Yes, when they would plausibly use all of them. Give each post one main product and let the others appear naturally. Several separate products in one video usually leave viewers remembering none.",
    },
    {
      question: "How many creators do I need for each product?",
      answer: "It depends on budget, role and how much you need to learn. Give lead products more creators than support products, and avoid relying on a single creator per product, since you can't tell whether the creator or the product caused the result.",
    },
    {
      question: "Should I group creators by product or by audience?",
      answer: "Group products by the audience that buys them, then find creators for each group. Products from different categories can share a creator group, and products on the same shelf may need different ones.",
    },
    {
      question: "What should an influencer shortlist include?",
      answer: "Include the product, creator, location, language, typical views, engagement, audience evidence, reason for fit, quoted fee, conflicts and status. Add a backup for each important slot.",
    },
    {
      question: "Can Kudozz Influencer Discovery show me a creator's audience demographics?",
      answer: "It helps you filter and review Instagram creators by details such as niche, location, language, followers and engagement. Ask the creator for Insights screenshots to confirm audience age, gender and city.",
    },
  ],
};
