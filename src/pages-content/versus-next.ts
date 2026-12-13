import type { Versus } from "./types";

const READ = "2026-12-13";

/** Two CRMs people leave or look past: one large, one small. */
export const nextVersus: Versus[] = [
  {
    kind: "versus",
    path: "/compare/leadsquared-alternative",
    name: "LUME and LeadSquared",
    them: "LeadSquared",
    title: "LeadSquared alternative for small sales teams",
    description:
      "LUME and LeadSquared compared: a large sales platform with workflows and field sales, or a small team's lead list with WhatsApp inside. Prices and an honest verdict.",
    keyword: "LeadSquared alternative",
    h1: "Looking for a LeadSquared alternative?",
    lede: "LeadSquared is a sales platform for companies with many leads, many salespeople and processes to match. LUME is for a team of two to twenty that wants to be working by next week, with WhatsApp at the centre.",
    updated: READ,
    checked: READ,
    short:
      "Choose LeadSquared if you have a large sales team, field staff or strict processes, and someone to run the system. Choose LUME if a small team follows up enquiries on WhatsApp and wants owners, dates and the conversation in one place without a project to set it up.",
    rows: [
      {
        what: "Built around",
        them: "High-volume sales: lead distribution, workflows, opportunities and field teams",
        lume: "A shared list, a Today screen for each person, and WhatsApp beside each lead",
      },
      {
        what: "Published price",
        them: "₹2,500 or ₹5,000 per user a month, billed yearly, for its Sales CRM",
        lume: "By team size, discussed on the demo",
      },
      {
        what: "WhatsApp and chatbot",
        them: "Its Converse and chatbot sessions are listed as an add-on, with a number included by plan",
        lume: "Part of the product. Connect your WhatsApp Business number, or open your own WhatsApp in one tap",
      },
      {
        what: "Automation",
        them: "A process designer and workflow automation, deeper on the higher plan",
        lume: "Follow-up dates, runs on leads you choose, and LUME AI inside your rules on the plans that include it",
      },
      {
        what: "Certifications",
        them: "Lists ISO 27001 and SOC 2 Type 2",
        lume: "No certificate to show. Your own server, two-step sign-in, roles and a record of every export",
      },
      {
        what: "Where data sits",
        them: "Its data centres in India, the US and Singapore",
        lume: "Your business's own server, with its own database",
      },
    ],
    theyWin: [
      [
        "Large teams with real processes",
        "Lead quotas, territories, approval steps and field visits are what it's made for. LUME keeps all of that simple on purpose.",
      ],
      [
        "Building on top of it",
        "It offers APIs, webhooks and a developer platform for your own apps. LUME takes leads in through a webhook and doesn't have an app marketplace.",
      ],
      [
        "Procurement questions",
        "If your buyer needs ISO 27001 or SOC 2 on paper, LeadSquared lists both. LUME doesn't claim either.",
      ],
    ],
    lumeWins: [
      [
        "A small team can run it alone",
        "No administrator needed. Your stages, fields and roles are set up with you, and everyday changes are yours to make.",
      ],
      [
        "The sale happens in the chat",
        "Replies, photos and PDFs from WhatsApp sit on the lead, and LUME AI can write to the ones you hand it.",
      ],
      [
        "One business, one server",
        "Your leads sit in their own database on a server that's yours, not beside other companies' records.",
      ],
    ],
    choose: {
      them: [
        "You have thirty or more salespeople, or staff in the field.",
        "Leads must move through fixed steps with checks on the way.",
        "You have a person whose job includes running the CRM.",
      ],
      lume: [
        "Two to twenty people share the leads.",
        "Customers write on WhatsApp before they talk.",
        "You want to spend an afternoon learning it, not a quarter.",
      ],
    },
    move: [
      "Export your leads from LeadSquared with their stage, owner and last activity. The old source comes in as a field you add.",
      "Decide which stages you really used. Most teams keep five or six.",
      "Import the open leads into LUME first. It matches the columns, finds duplicates and fixes phone numbers.",
      "Give each open lead an owner and a next date, then bring in the old ones.",
      "Check the end date of your yearly plan before you book the move.",
    ],
    faq: [
      [
        "Is there a cheaper LeadSquared alternative for a small team?",
        "Several. Zoho Bigin starts at ₹400 per user a month and TeleCRM at ₹799, both billed yearly. They do less, which may be what you want. LUME is priced by team size, so ask for the figure for your own team.",
      ],
      [
        "Why do small businesses look for a LeadSquared alternative?",
        "Usually because of the set-up and the price per user. It's a deep system, and depth takes time to configure. If you use the list, the reminders and little else, a smaller tool does the same work.",
      ],
      [
        "Does LUME have lead scoring and workflows?",
        "LUME doesn't score leads with a model or have a process designer. It shows who's waiting, who's late and who has replied, and you decide. Teams that need branching workflows should stay with a larger CRM.",
      ],
      [
        "Can LUME be used for admissions, as LeadSquared is?",
        "For coaching classes, institutes and consultants, yes. [Here's how that works](/for/coaching-institutes). A university with application forms, document checks and hundreds of counsellors needs a larger system.",
      ],
    ],
    related: [
      "/compare/telecrm-alternative",
      "/compare/zoho-bigin-alternative",
      "/for/coaching-institutes",
      "/lead-management-software",
      "/for/insurance-and-loans",
    ],
    sources: [
      { label: "LeadSquared sales CRM pricing", url: "https://www.leadsquared.com/sales-crm-pricing/" },
      {
        label: "LeadSquared marketing pricing, with its questions on hosting",
        url: "https://www.leadsquared.com/marketing-automation-pricing/",
      },
      { label: "Bigin pricing", url: "https://www.bigin.com/pricing.html" },
      { label: "TeleCRM pricing", url: "https://telecrm.in/pricing" },
    ],
    demo: "See your own leads in LUME.",
  },
  {
    kind: "versus",
    path: "/compare/zoho-bigin-alternative",
    name: "LUME and Zoho Bigin",
    them: "Bigin",
    title: "Zoho Bigin alternative for WhatsApp sales",
    description:
      "LUME and Bigin by Zoho compared: a low-cost pipeline for any small business, or a lead list built around WhatsApp and follow-up. Prices in rupees and a fair verdict.",
    keyword: "Zoho Bigin alternative",
    h1: "Looking for a Zoho Bigin alternative?",
    lede: "Bigin is Zoho's small CRM: pipelines, a phone app and a price that's hard to argue with. LUME takes a demo and a conversation to buy, and is built for one thing Bigin treats as an integration: selling on WhatsApp.",
    updated: READ,
    checked: READ,
    short:
      "Choose Bigin if you want a tidy pipeline at a low price, or already use other Zoho apps. Choose LUME if most of your selling happens on WhatsApp, several people share the follow-up, and you'd like AI to write to the leads you choose, from a server that belongs to you.",
    rows: [
      {
        what: "Built around",
        them: "Pipelines for any kind of customer work, with Zoho's other apps beside it",
        lume: "Leads and follow-ups, with the WhatsApp chat on each one",
      },
      {
        what: "Published price",
        them: "Free for one user and 500 records. Then ₹400, ₹720 or ₹1,080 per user a month, billed yearly",
        lume: "By team size, discussed on the demo. No free plan",
      },
      {
        what: "WhatsApp",
        them: "WhatsApp Business integration from the first paid plan",
        lume: "Part of the product, with the Business app still working on your phone",
      },
      {
        what: "AI",
        them: "From the second paid plan: helps write emails, sums up records and suggests email replies",
        lume: "LUME AI talks on WhatsApp to the leads you hand it, inside your prices, times and rules, on the plans that include it",
      },
      {
        what: "Phone app",
        them: "iOS, iPadOS, Android and macOS apps",
        lume: "Runs in the phone's browser. No app to install",
      },
      {
        what: "Where data sits",
        them: "In Zoho's cloud",
        lume: "Your business's own server, with its own database",
      },
    ],
    theyWin: [
      [
        "Price, plainly",
        "Five people on the first paid plan is ₹2,000 a month, billed yearly. If price decides it, stop reading and try Bigin.",
      ],
      [
        "Apps for your phone",
        "Bigin has proper mobile apps and a built-in phone. LUME works in the browser and logs calls without recording them.",
      ],
      [
        "The rest of Zoho",
        "If you use Zoho Books, Forms or Campaigns, Bigin connects to them. LUME doesn't.",
      ],
    ],
    lumeWins: [
      [
        "WhatsApp isn't an extra",
        "Replies, photos and voice notes land on the lead, and whoever picks it up next can read the whole conversation.",
      ],
      [
        "The morning starts itself",
        "Each person sees who's due, who's late and who replied overnight. Nobody has to build a view for it.",
      ],
      [
        "AI that has the conversation",
        "It doesn't only suggest words. LUME AI writes to the leads you hand it, quotes from your price list, books a call and passes the rest to a person.",
      ],
    ],
    choose: {
      them: [
        "You want to start today, free or close to it.",
        "Your sales happen on calls and email.",
        "You already pay for Zoho.",
      ],
      lume: [
        "Your customers message you, and the sale happens there.",
        "Two or more people share a WhatsApp number.",
        "You want lead data on a server that's yours.",
      ],
    },
    move: [
      "Export contacts and deals from Bigin as CSV files.",
      "Name the stages the way you'll have them in LUME, in a column of their own. The old source comes in as a field you add.",
      "Import the file into LUME, which matches the columns and catches duplicates.",
      "Set the next follow-up on every open lead before you switch over.",
    ],
    faq: [
      [
        "What is the difference between Zoho Bigin and Zoho CRM?",
        "Both are made by Zoho. Bigin is the smaller one, for small businesses that want simple pipelines. Zoho CRM is the larger one, with more automation, modules and settings, at a higher price.",
      ],
      [
        "Is there a Zoho Bigin alternative with a free plan?",
        "Privyr lists a free plan for up to three team members, and [a lead tracker in Google Sheets](/guides/google-sheets-lead-tracker) costs nothing. LUME has no free plan. It starts with a demo.",
      ],
      [
        "Does Bigin work with WhatsApp?",
        "Yes, from its first paid plan, through a WhatsApp Business integration. Meta's message charges apply, as they do with every tool on the WhatsApp Business Platform.",
      ],
      [
        "Can I use LUME with Zoho Books?",
        "There's no direct connection. You can export won deals from LUME as a file. If one set of Zoho apps is important to you, that's a good reason to choose Bigin.",
      ],
    ],
    related: [
      "/crm-for-small-business",
      "/guides/best-whatsapp-crm-india",
      "/compare/privyr-alternative",
      "/compare/leadsquared-alternative",
    ],
    sources: [{ label: "Bigin pricing", url: "https://www.bigin.com/pricing.html" }],
    demo: "See your own leads in LUME.",
  },
];
