import type { Article } from "./types";

const UPDATED = "2026-12-13";

/** LUME AI on its own page, and LUME for businesses in the UAE. */
export const moreProducts: Article[] = [
  {
    kind: "product",
    path: "/lume-ai",
    name: "LUME AI",
    title: "WhatsApp AI agent for business, on your rules",
    description:
      "LUME AI talks to the leads you choose on WhatsApp: your prices, your free times, the lead's own language. It hands over to a person when it should. How it works.",
    keyword: "WhatsApp AI agent",
    topic: "LUME AI, a WhatsApp AI agent for follow-up",
    h1: "An AI that follows up, and knows when to stop.",
    lede: "You pick the leads and the goal. LUME AI writes to them on WhatsApp, answers from what you've told it, follows up on your days and books the call. When a question needs a person, it stops and tells you.",
    published: UPDATED,
    updated: UPDATED,
    blocks: [
      { h2: "What is LUME AI?" },
      {
        answer:
          "LUME AI is the part of LUME that talks to leads on WhatsApp for you. You choose the leads and a goal, such as booking a call. It sends a first message Meta has approved, answers replies using your own price list and free times, follows up, and hands the chat to a person when it should.",
      },
      { h2: "How a day with it goes" },
      {
        ol: [
          "**You choose who.** The week's website leads, everyone who went quiet last month, or the twelve people from yesterday's reel.",
          "**You choose the goal.** Get a reply, reach a stage such as “Visit booked”, or something in your own words.",
          "**It writes the first message** from a template you and Meta have approved, spread across your working hours.",
          "**It answers** from your price list, your files and what you've written about the business.",
          "**It follows up** on the days you set, and stops when the goal is reached.",
          "**You get a short list:** who's ready for you, and who needs you, each with the whole chat.",
        ],
      },
      { h2: "You decide how far it goes" },
      {
        p: "Every kind of action has its own setting: **Go ahead**, **Ask me** or **Never**. Start careful and loosen it as you see how it does.",
      },
      {
        table: {
          head: ["", "Careful", "Balanced", "Hands-off"],
          rows: [
            ["First messages and follow-ups", "Go ahead", "Go ahead", "Go ahead"],
            ["Replies and files", "Ask me", "Go ahead", "Go ahead"],
            ["Booking calls", "Ask me", "Go ahead", "Go ahead"],
            ["Quoting prices", "Never", "Ask me", "Go ahead"],
            ["Marking a lead lost", "Never", "Ask me", "Go ahead"],
          ],
          note: "Every row can be changed by itself.",
        },
      },
      { h2: "What's checked before a message goes" },
      {
        ul: [
          "**Prices.** An amount that isn't in your price list is held back, and the lead comes to you.",
          "**Times.** It only says yes to a call inside the hours you opened, and looks at the calendar again as it books.",
          "**Stop.** Someone who asks to be left alone gets one short goodbye, then nothing more from anyone until an admin lifts it.",
          "**Your number's health.** If WhatsApp lowers the number's quality rating, LUME AI pauses and tells you.",
        ],
      },
      {
        p: "It's also told to leave health, legal and money advice, complaints, and anyone who asks for a person to your team. An AI can misread a message, so keep an eye on the chats, especially in the first week. They're all there to read.",
      },
      { h2: "In the language they wrote in" },
      {
        p: "LUME AI answers in the lead's own language and script by default, including Hindi, Hinglish, Marathi and Arabic, or in one language you choose. You set the tone, and how it signs off.",
      },
      { h2: "What it isn't" },
      {
        ul: [
          "**It isn't a bot at the door.** Someone new who writes to your number waits in a short list until your team adds them. LUME AI talks to the leads you hand it.",
          "**It isn't a broadcast tool.** Messages are paced, inside your hours, to people who already know you.",
          "**It isn't a person.** You decide what it says if a lead asks whether they're talking to a bot.",
        ],
      },
      { h2: "Taking a chat back" },
      {
        p: "Reply yourself, from LUME or from your phone, and the conversation is yours. LUME AI steps back and keeps what it had half written, in case it helps. Hand it back when you like, and it carries on from where you both are.",
      },
    ],
    faq: [
      [
        "What is a WhatsApp AI agent?",
        "A WhatsApp AI agent reads what a customer writes and answers in normal language, instead of following a tree of buttons. LUME AI is one made for sales follow-up: it works on the leads you hand it, inside the prices, times and limits you set, and passes the chat to a person when it should.",
      ],
      [
        "Does LUME AI reply to every WhatsApp message by itself?",
        "No. It talks to the leads a person has handed it, and answers them when they write back. Someone new waits for your team to add them first.",
      ],
      [
        "Can it work at night?",
        "Replies can go out at any time if you allow it. First messages and follow-ups always wait for your working hours, because nobody likes a sales message at midnight.",
      ],
      [
        "Where does it get its answers?",
        "From you: your price list, the files you chose, the times you opened and what you wrote about the business. If the answer isn't there, the lead comes to a person.",
      ],
      [
        "Is every LUME plan able to use it?",
        "No. First messages and follow-ups come with one plan and replies with a larger one. The demo covers which one suits the number of leads you have.",
      ],
      [
        "What happens to my leads' messages?",
        "They're kept on your own server. When LUME AI writes, the conversation goes to an AI provider's business service for that purpose. [More about where data goes](/own-server).",
      ],
    ],
    related: [
      "/whatsapp-lead-management",
      "/whatsapp-crm",
      "/for/real-estate",
      "/guides/how-fast-to-reply-to-a-lead",
    ],
    demo: "See LUME AI talk to a lead like yours.",
  },
  {
    kind: "product",
    path: "/uae",
    name: "LUME in the UAE",
    title: "CRM for Dubai and UAE teams, with WhatsApp",
    description:
      "Lead management with WhatsApp built in, for clinics, estate agents and agencies in Dubai and the UAE: dirhams, your working week, Arabic and English replies.",
    keyword: "CRM for Dubai",
    topic: "CRM for Dubai and UAE businesses",
    h1: "For UAE teams whose customers write on WhatsApp.",
    lede: "Your customers write in two languages, at all hours, and they may be asking others too. LUME puts every enquiry in one list, gives it an owner, and brings it back on the day you promised to write.",
    published: UPDATED,
    updated: UPDATED,
    blocks: [
      { h2: "What does LUME do for a business in the UAE?" },
      {
        answer:
          "LUME keeps every enquiry from WhatsApp, forms, ads and sheets in one list, with an owner, a stage and a next step. Deals are in dirhams, LUME AI keeps to your own working week, and your team replies on WhatsApp from inside LUME. It runs on your own server, so your customer list stays yours.",
      },
      { h2: "Set up the way you work here" },
      {
        ul: [
          "**Dirhams.** Set AED as the business's currency and every deal and report uses it.",
          "**Your working week.** Pick your working days and hours, Monday to Friday or any others. LUME AI's first messages and follow-ups keep to them.",
          "**Numbers from everywhere.** A lead from +44 or +966 is saved in full, so a tap opens the right chat.",
          "**Arabic and English.** LUME AI answers in the language and script the lead used. LUME's own screens are in English.",
        ],
      },
      { h2: "Who it suits" },
      {
        table: {
          head: ["Business", "What usually goes wrong", "Read more"],
          rows: [
            [
              "Clinics and aesthetics",
              "The price is asked at 9 pm and answered at noon",
              "[LUME for clinics](/for/clinics)",
            ],
            [
              "Real estate",
              "Portal leads reach five agents and nobody owns them",
              "[LUME for estate agents](/for/real-estate)",
            ],
            [
              "Interiors and fit-out",
              "The quote goes out and nobody asks what they thought",
              "[LUME for interior designers](/for/interior-designers)",
            ],
            [
              "Travel",
              "One family, four options, six weeks of messages",
              "[LUME for travel agencies](/for/travel-agencies)",
            ],
            [
              "Agencies",
              "The client says the leads were poor, and nobody can check",
              "[LUME for agencies](/for/agencies)",
            ],
          ],
        },
      },
      { h2: "Before you message or call people" },
      {
        p: "The UAE has had detailed telemarketing rules since 27 August 2024. They limit marketing calls to between 9 am and 6 pm, require approval from the regulator, and set fines for calling numbers on the Do Not Call Registry. A law firm's summary is linked below. It describes phone calls and doesn't mention WhatsApp.",
      },
      {
        p: "The habit that keeps you out of trouble is the same on every channel: write to people who wrote to you first, say who you are, and stop when they ask. In LUME, a lead who says stop is marked do not contact for everyone on the team.",
      },
      {
        note: "This is general information, not legal advice. The federal data protection law, and the separate rules in DIFC and ADGM, may apply to you. Ask a lawyer who works here.",
      },
      { h2: "Where your data lives" },
      {
        p: "Each business gets its own LUME, on its own server, with its own database. You choose where that server is. [What that means in practice](/own-server).",
      },
    ],
    faq: [
      [
        "What should a CRM for Dubai businesses handle?",
        "A CRM for Dubai teams should price in dirhams, follow your own working week, read numbers from many countries correctly, and cope with customers who switch between English and Arabic. It should also say plainly where the data is kept, because many owners want it on a server they control.",
      ],
      [
        "Does LUME work with a UAE WhatsApp number?",
        "Yes. LUME connects a WhatsApp Business number from any country where Meta offers the connection. If the number is already in use in the WhatsApp Business app, [coexistence](/guides/whatsapp-coexistence) lets you keep the app.",
      ],
      [
        "Can my team use LUME in Arabic?",
        "LUME's screens are in English today. Leads can write in Arabic, your team can reply in Arabic, and LUME AI answers in the language the lead used.",
      ],
      [
        "Is LUME a UAE company?",
        "No. LUME is made in India. Demos and support are online, on WhatsApp and by email.",
      ],
      [
        "Does LUME connect to property portals?",
        "Leads can come in through a webhook, a Google Sheet or a file. If your portal can send to one of those, they land in LUME. Bring an example to the demo and you'll see whether yours fits.",
      ],
    ],
    related: ["/whatsapp-crm", "/lume-ai", "/for/real-estate", "/for/clinics"],
    sources: [
      {
        label: "Clyde & Co: UAE tightens telemarketing regulations (July 2024)",
        url: "https://www.clydeco.com/en/insights/2024/07/uae-tightens-telemarketing-regulations-what-you-ne",
      },
      {
        label: "DLA Piper: data protection in the UAE",
        url: "https://www.dlapiperdataprotection.com/?t=law&c=AE",
      },
    ],
    demo: "See LUME with your own enquiries.",
  },
];
