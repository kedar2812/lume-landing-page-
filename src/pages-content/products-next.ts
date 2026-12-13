import type { Article } from "./types";

const UPDATED = "2026-12-13";

/** Product pages and tools chosen from what people type into Google. */
export const nextProducts: Article[] = [
  {
    kind: "product",
    path: "/crm-for-small-business",
    name: "CRM for small business",
    title: "CRM for small business in India, with WhatsApp",
    description:
      "What a small business in India needs from a CRM, what it doesn't, what it costs, and when a spreadsheet is still enough. Written for teams of two to twenty.",
    keyword: "CRM for small business",
    topic: "CRM for small business in India",
    h1: "You don't need a big system. You need nobody forgotten.",
    lede: "Most CRMs were designed for companies with a sales department and somebody to run the software. A team of five selling on WhatsApp needs far less, and needs it to work from the first morning.",
    published: UPDATED,
    updated: UPDATED,
    blocks: [
      { h2: "What is the best CRM for a small business in India?" },
      {
        answer:
          "The best CRM for a small business is the one the whole team opens every day. In India that usually means WhatsApp beside each customer, one list for leads from every source, an owner and a follow-up date on each, and simple roles. Anything more is worth paying for only when you've missed it.",
      },
      { h2: "What you need, and what can wait" },
      {
        table: {
          head: ["", "From the first day", "Later, if ever"],
          rows: [
            ["Leads", "One list, with the source and no duplicates", "Scoring models"],
            ["Follow-up", "A date and a name on each lead, and a list for today", "Long automated sequences"],
            ["WhatsApp", "The chat beside the person", "Campaigns to thousands"],
            ["Team", "Own sign-ins, and roles for who sees what", "Territories and approval chains"],
            [
              "Reports",
              "How fast you reply, where buyers come from, who's late",
              "Forecasts with three decimals",
            ],
            ["Money", "The value of each deal, in rupees", "Invoicing. Your accounting software does it"],
          ],
        },
      },
      { h2: "What a CRM costs a small business" },
      {
        p: "Prices on the companies' own pages, for an idea of the range:",
      },
      {
        table: {
          head: ["Kind", "Example", "Published price"],
          rows: [
            [
              "Free to start",
              "[Zoho Bigin](/compare/zoho-bigin-alternative), one user",
              "₹0, then from ₹400 per user a month",
            ],
            ["Calling", "[TeleCRM](/compare/telecrm-alternative)", "₹799 per user a month, billed yearly"],
            ["WhatsApp platforms", "[WATI](/compare/wati-alternative)", "₹2,699 a month for exactly 3 users"],
            [
              "Larger sales teams",
              "[LeadSquared](/compare/leadsquared-alternative)",
              "₹2,500 per user a month, billed yearly",
            ],
          ],
          note: "Read on 13 December 2026. LUME is priced by team size and discussed on the demo.",
        },
      },
      {
        p: "The software is rarely the biggest cost. The hours your team spends typing things in twice, and the customers nobody wrote back to, usually are. [Work out yours](/tools/missed-lead-calculator).",
      },
      { h2: "How LUME works for a small team" },
      {
        ul: [
          "**One list.** Import your sheet, connect your website form, or add a walk-in by hand. LUME finds duplicates and fixes phone numbers.",
          "**Today.** Each person opens LUME to the follow-ups due, the ones late, and the people who replied.",
          "**WhatsApp inside.** Connect your WhatsApp Business number and answer from LUME. The app keeps working on your phone.",
          "**Help when you're busy.** Hand a group of leads to [LUME AI](/lume-ai), which writes to them inside your prices and times.",
          "**Plain numbers.** Which source brings buyers, how long people wait, who needs a hand.",
          "**Yours.** Each business runs [its own LUME on its own server](/own-server).",
        ],
      },
      {
        shot: "today",
        caption: "Today in LUME: who to follow up, who replied, what's booked and what's slipping.",
      },
      { h2: "When a spreadsheet is enough" },
      {
        p: "If one person answers fewer than twenty or thirty enquiries a month, stay with a sheet. [This free lead tracker](/guides/google-sheets-lead-tracker) tells you each morning who to write to. Move on when two people message the same customer, or when you find an enquiry from last month that nobody answered.",
      },
      { h2: "How to choose in a week" },
      {
        ol: [
          "**Monday:** write down the last ten customers you lost, and why.",
          "**Tuesday:** pick the two or three tools that would have saved most of them.",
          "**Wednesday and Thursday:** put the same twenty real leads in each.",
          "**Friday:** ask the person who'll use it most. Choose the one they prefer.",
        ],
      },
    ],
    faq: [
      [
        "Is there a free CRM for small business in India?",
        "Yes. Zoho Bigin has a free plan for one user, Privyr has one for up to three team members, and Google Sheets costs nothing. Free plans limit users, records or WhatsApp, so check which limit you'd meet first.",
      ],
      [
        "Does a small business need a CRM or just WhatsApp?",
        "WhatsApp alone is fine while one person can remember everyone. A CRM for small business teams earns its place when leads come from several sources, several people reply, and a sale takes more than one conversation.",
      ],
      [
        "How long does it take to set up a CRM?",
        "With a tidy list, a small team can be working in a few days. LUME is set up with you: your stages, your fields and your existing leads. An untidy list is what takes the time.",
      ],
      [
        "Which CRM works with WhatsApp in India?",
        "Many now do, in different ways. Some open your own WhatsApp, some connect your number through Meta, and some charge for it separately. [Nine of them are compared here](/guides/best-whatsapp-crm-india), with prices.",
      ],
    ],
    related: [
      "/guides/best-whatsapp-crm-india",
      "/lead-management-software",
      "/guides/google-sheets-lead-tracker",
      "/compare/zoho-bigin-alternative",
      "/guides/how-to-convert-leads-into-sales",
    ],
    sources: [
      { label: "Bigin pricing", url: "https://www.bigin.com/pricing.html" },
      { label: "TeleCRM pricing", url: "https://telecrm.in/pricing" },
      { label: "WATI pricing", url: "https://www.wati.io/pricing/" },
      { label: "LeadSquared sales CRM pricing", url: "https://www.leadsquared.com/sales-crm-pricing/" },
      { label: "Privyr pricing", url: "https://www.privyr.com/pricing" },
    ],
    demo: "See LUME with your own small team's leads.",
  },
  {
    kind: "product",
    path: "/tools/whatsapp-cost-calculator",
    name: "WhatsApp cost calculator",
    title: "WhatsApp API cost calculator: India and UAE",
    description:
      "Work out what Meta will charge for your WhatsApp Business messages in a month, in rupees or dirhams, with the October 2026 rates and the free replies counted.",
    keyword: "WhatsApp API cost calculator",
    topic: "WhatsApp API cost calculator",
    h1: "What will your WhatsApp messages cost this month?",
    lede: "Three dials and Meta's current rates. The sum happens in your browser, and LUME keeps none of it.",
    published: UPDATED,
    updated: UPDATED,
    blocks: [
      { h2: "How is the cost worked out?" },
      {
        answer:
          "The calculator multiplies your messages by Meta's published rate for the customer's country. Offers are charged as marketing, reminders and confirmations as utility, and replies as service messages after the first 1,000 a month on each number. The result is Meta's charge before tax, without anything your software adds.",
      },
      { h2: "The rates it uses" },
      {
        table: {
          head: ["Kind of message", "To India", "To the UAE"],
          rows: [
            ["Marketing: offers and most first messages", "₹0.8631", "AED 0.2115"],
            ["Utility: bookings, receipts, reminders", "₹0.115", "AED 0.0576"],
            ["Service: your replies, after 1,000 free a month", "₹0.115", "AED 0.0576"],
            ["Messages customers send you", "Free", "Free"],
          ],
          note: "From Meta's rupee and dirham rate cards effective 1 October 2026, read on 13 December 2026. The cards it has published for 1 January 2027 keep these rates.",
        },
      },
      { h2: "Which kind is my message?" },
      {
        ul: [
          "**Marketing:** you start the conversation and you'd like them to buy, visit or come back. Following up an old enquiry with a template usually counts here.",
          "**Utility:** it's about something they already did, with no offer in it. “Your appointment is tomorrow at 5” is utility. Add “and 10% off facials” and it becomes marketing.",
          "**Service:** you're answering someone who wrote in the last 24 hours.",
        ],
      },
      {
        note: "Meta decides the kind when it reviews your template, and can change it. If a reminder keeps being marked as marketing, look for a word that sells.",
      },
      { h2: "What isn't in the number" },
      {
        ul: [
          "**Tax**, such as GST in India.",
          "**Your tool.** Some providers publish a higher rate per message than Meta's. [Two examples are here](/guides/whatsapp-business-api-pricing-india). LUME adds nothing to Meta's charges.",
          "**Customers in other countries.** Each country has its own rate.",
          "**People who came from a click-to-WhatsApp ad.** They can open a free period of up to 7 days, so your bill may be lower.",
        ],
      },
      { h2: "If the number surprises you" },
      {
        p: "Look at which dial it came from. A large marketing figure means you're writing to people who may have forgotten you. Writing to the two hundred who asked last month costs about ₹173 in India, and more of them will answer. [How to follow them up](/guides/how-to-convert-leads-into-sales).",
      },
    ],
    faq: [
      [
        "Is this WhatsApp API cost calculator up to date?",
        "It uses Meta's rates in force since 1 October 2026. Meta can change rates on the first day of a quarter, with at least a month's notice, and this page is updated when they do.",
      ],
      [
        "Why is my bill higher than the calculator says?",
        "Usually because of the tool's own rate for each message, tax, customers in other countries, or templates counted as marketing that you thought were reminders. Meta's WhatsApp Manager shows what was charged, by kind.",
      ],
      [
        "Do I pay for messages that aren't delivered?",
        "No. Meta charges when a message is delivered. A wrong number or a switched-off phone isn't charged unless the message arrives later.",
      ],
      [
        "Does the WhatsApp Business app cost anything?",
        "Ordinary chats in the free app cost nothing. These charges are for the WhatsApp Business Platform, also called the API, which software such as a CRM uses.",
      ],
    ],
    related: [
      "/guides/whatsapp-business-api-pricing-india",
      "/guides/whatsapp-broadcast-limit",
      "/tools/missed-lead-calculator",
      "/tools/whatsapp-link-generator",
    ],
    sources: [
      {
        label: "Meta: pricing on the WhatsApp Business Platform, with rate cards",
        url: "https://developers.facebook.com/documentation/business-messaging/whatsapp/pricing",
      },
    ],
    demo: "Now see what the messages could bring in.",
  },
];
