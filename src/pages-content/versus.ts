import type { Versus } from "./types";
import { moreVersus } from "./versus-more";
import { nextVersus } from "./versus-next";

const UPDATED = "2026-12-13";

/**
 * LUME beside the tools people compare it with. Everything said about another product was read on its own pages on
 * the `checked` day; what those pages didn't say is said to be unknown, never guessed. Each page says plainly where
 * the other one is the better choice. No LUME price: that's the demo's conversation.
 */
export const versus: Versus[] = [
  {
    kind: "versus",
    path: "/compare/privyr-alternative",
    name: "LUME and Privyr",
    them: "Privyr",
    title: "Privyr alternative for teams that share leads",
    description:
      "LUME and Privyr compared fairly: solo phone app or shared team workspace, WhatsApp and AI replies, data on your own server, and when Privyr is the better pick.",
    keyword: "Privyr alternative",
    h1: "Looking for a Privyr alternative?",
    lede: "Privyr is a light, phone-first way to message new leads from your own WhatsApp. LUME is for the point after that, when several people share the leads and replies have to happen even while everyone is busy.",
    updated: UPDATED,
    checked: UPDATED,
    short:
      "Choose Privyr if you work mostly alone, from your phone, and want to start today on a free plan. Choose LUME if a team shares your leads, you want WhatsApp replies inside the system, with AI for the leads you hand it, and you want the data on a server that belongs to your business.",
    rows: [
      {
        what: "Built around",
        them: "Reaching new leads quickly from a phone, for one person or a team",
        lume: "A team's shared list, with a Today screen for each person",
      },
      {
        what: "How it runs",
        them: "Web, plus iOS and Android apps",
        lume: "In the browser, on computer and phone. No app to install",
      },
      {
        what: "WhatsApp",
        them: "Messages open in your own WhatsApp Business app",
        lume: "Opens your own WhatsApp, or connects your WhatsApp Business number so replies land in LUME",
      },
      {
        what: "AI",
        them: "Reads lead details out of emails",
        lume: "LUME AI talks on WhatsApp to the leads you hand it, inside your prices, times and rules, and hands back to a person",
      },
      {
        what: "Booking calls",
        them: "Not described on its pricing page",
        lume: "LUME AI books the times you offer. Calendly and Google Calendar show on the same week",
      },
      {
        what: "Where data sits",
        them: "Not stated on its pages",
        lume: "Your business's own server, with its own database",
      },
      {
        what: "Trying it",
        them: "Free plan with up to 3 team members, and a 14-day trial of Pro",
        lume: "A demo shaped on your own leads. No free plan",
      },
    ],
    theyWin: [
      [
        "You can start in the next ten minutes",
        "There's a free plan and an app in both stores. LUME begins with a demo and a setup.",
      ],
      [
        "It suits one person very well",
        "If nobody else touches your leads, a shared workspace is more than you need.",
      ],
      [
        "A real mobile app",
        "LUME works in the phone's browser. If a native app matters to you, Privyr has one.",
      ],
    ],
    lumeWins: [
      [
        "The conversation is in the system",
        "With your WhatsApp Business number connected, each reply lands on its lead. A colleague can read what was said and carry on.",
      ],
      [
        "Help with the writing",
        "Hand LUME AI the day's leads. It writes to them, quotes from your list, follows up and books a call, then stops at anything a person should handle.",
      ],
      [
        "A manager can see the day",
        "Who's been answered, what's late, which source brings buyers. Each role sees only what it should.",
      ],
    ],
    choose: {
      them: [
        "You're an agent or adviser working mostly alone.",
        "You want a free tool on your phone this afternoon.",
        "Getting in touch fast matters more to you than a shared record.",
      ],
      lume: [
        "Two or more people follow up the same leads.",
        "More enquiries arrive than your team has time to write to.",
        "You want lead data on a server that's yours.",
      ],
    },
    move: [
      "Export your contacts from Privyr as a CSV. Its free plan limits an export to 100 rows, so check your plan first.",
      "Import the file into LUME. It matches the columns, finds duplicates and fixes phone numbers.",
      "Set your stages, share the leads between your people, and give each open lead its next follow-up date.",
    ],
    faq: [
      [
        "When is it worth looking for a Privyr alternative?",
        "Look for a Privyr alternative when several people share the same leads, when you want the WhatsApp conversation itself kept on the lead, or when the data has to sit on your own server. If you work alone from your phone and alerts are all you need, staying is sensible.",
      ],
      [
        "Is LUME cheaper than Privyr?",
        "Privyr has a free plan, so for one person it costs less. LUME is priced for a team and discussed on the demo, because it depends on how many people will use it.",
      ],
      [
        "Can I use Privyr and LUME together?",
        "You could, but both would be asking you to follow up the same person. Most teams pick one place for leads and keep it there.",
      ],
      [
        "Does LUME have an Android or iPhone app?",
        "No. LUME opens in the phone's browser with screens made for a small display, so there's nothing to install or update.",
      ],
    ],
    related: [
      "/compare/telecrm-alternative",
      "/whatsapp-lead-management",
      "/for/coaches-and-nutritionists",
      "/own-server",
    ],
    sources: [
      { label: "Privyr pricing", url: "https://www.privyr.com/pricing" },
      { label: "Privyr home page", url: "https://www.privyr.com/" },
    ],
    demo: "See your own leads in LUME.",
  },
  {
    kind: "versus",
    path: "/compare/telecrm-alternative",
    name: "LUME and TeleCRM",
    them: "TeleCRM",
    title: "TeleCRM alternative for WhatsApp-first teams",
    description:
      "LUME and TeleCRM side by side: calling floor or WhatsApp conversations, what each one includes, where data sits, published prices, and who should pick which.",
    keyword: "TeleCRM alternative",
    h1: "Looking for a TeleCRM alternative?",
    lede: "TeleCRM is built for people who sell by phone, with a dialler and call recording at its centre. LUME is built for people who sell in messages. The right one depends on what your team does for most of the day.",
    updated: UPDATED,
    checked: UPDATED,
    short:
      "Choose TeleCRM if your team calls through lists all day and you need every call recorded. Choose LUME if your leads write on WhatsApp, the sale happens in the chat, and you want AI to talk to the leads you choose and a person to take over at the right moment.",
    rows: [
      {
        what: "Built around",
        them: "Calling: one-click dialler and call recording",
        lume: "Messages: WhatsApp beside the lead, with calls logged",
      },
      {
        what: "WhatsApp",
        them: "Set up as an add-on for a one-time ₹1,999, with chat sync at ₹200 per user a month",
        lume: "Part of the product. Connect your WhatsApp Business number, or open your own WhatsApp in one tap",
      },
      {
        what: "Call recording",
        them: "Yes, except calls made from a personal SIM",
        lume: "No. Calls are logged with a note and an outcome",
      },
      {
        what: "AI replies on WhatsApp",
        them: "Describes WhatsApp automation",
        lume: "LUME AI talks to the leads you hand it, inside your rules, and hands back to a person",
      },
      {
        what: "Published price",
        them: "₹1,099 per user a month billed quarterly, or ₹799 billed yearly",
        lume: "By team size, discussed on the demo",
      },
      {
        what: "Where data sits",
        them: "Not stated on its pricing page",
        lume: "Your business's own server, with its own database",
      },
    ],
    theyWin: [
      [
        "A calling team's day",
        "If your people make a hundred calls each, a dialler saves hours. LUME doesn't have one.",
      ],
      [
        "Recorded calls",
        "For training or disputes, you may need the recording. LUME keeps notes and outcomes, not audio.",
      ],
      ["A price on the page", "You can work out TeleCRM's cost before speaking to anyone."],
    ],
    lumeWins: [
      [
        "The whole chat, on the lead",
        "Replies, photos, PDFs and voice notes from WhatsApp sit on the person they came from, for whoever picks it up next.",
      ],
      [
        "AI for the part nobody has time for",
        "Choose the leads and LUME AI writes to them, answers what you've given it answers for, offers your free times, and stops at anything else.",
      ],
      [
        "An installation of your own",
        "Your LUME runs on its own server. Your leads aren't a row in a shared system.",
      ],
    ],
    choose: {
      them: [
        "Your team sells by phone from a list.",
        "Call recordings are part of how you train or check quality.",
        "You want to pay per seat and sign up online.",
      ],
      lume: [
        "Your leads prefer to write, and many don't pick up calls.",
        "Enquiries come from Instagram, ads and your website into WhatsApp.",
        "You want to decide where the lead data lives.",
      ],
    },
    move: [
      "Export your leads from TeleCRM with their stage, owner and last note.",
      "Import the file into LUME and map the columns to your own fields and stages.",
      "Connect your WhatsApp Business number so new conversations land on the leads you brought over.",
    ],
    faq: [
      [
        "Who should look for a TeleCRM alternative?",
        "Teams whose customers would rather write than talk. If your day is a hundred calls, a TeleCRM alternative without a dialler will slow you down. If your day is WhatsApp messages, booked calls and follow-ups, you're paying for a dialler you don't use.",
      ],
      [
        "Can LUME record calls?",
        "No. You can log a call, its outcome and a note on the lead, and set what happens next. If recordings are essential, TeleCRM is the better fit.",
      ],
      [
        "Does LUME work for a team that calls and messages?",
        "Yes, if messaging leads. The Today screen holds calls and messages together, and a lead's history shows both in order.",
      ],
      [
        "How long does it take to move?",
        "The import itself takes minutes. Deciding on your stages, fields and who owns what is the real work, and that's done with you during setup.",
      ],
    ],
    related: [
      "/compare/privyr-alternative",
      "/for/real-estate",
      "/lead-management-software",
      "/guides/how-fast-to-reply-to-a-lead",
    ],
    sources: [{ label: "TeleCRM pricing", url: "https://telecrm.in/pricing" }],
    demo: "See your own leads in LUME.",
  },
  {
    kind: "versus",
    path: "/compare/wati-alternative",
    name: "LUME and WATI",
    them: "WATI",
    title: "WATI alternative for following up leads",
    description:
      "LUME and WATI compared: a WhatsApp platform for support and campaigns, or a lead list with WhatsApp inside. Published prices, strengths and who should pick which.",
    keyword: "WATI alternative",
    h1: "Looking for a WATI alternative?",
    lede: "WATI is a WhatsApp platform: a team inbox, campaigns, bots and AI agents across channels. LUME starts from the other end, with the lead. Every person has an owner, a stage and a next step, and WhatsApp is where the conversation happens.",
    updated: UPDATED,
    checked: UPDATED,
    short:
      "Choose WATI if you run support or campaigns on WhatsApp for a large audience and want several channels in one inbox. Choose LUME if you sell something people think about, where each lead needs an owner, a follow-up date and a record of what happened.",
    rows: [
      {
        what: "Built around",
        them: "Conversations: an inbox, campaigns and bots",
        lume: "Leads: a list, stages, owners and follow-ups, with the chat inside",
      },
      {
        what: "When a chat goes quiet",
        them: "Not described on its pricing page",
        lume: "The lead comes back on somebody's Today on the date you set",
      },
      {
        what: "AI",
        them: "AI agents: 1, 2 or unlimited depending on the plan",
        lume: "LUME AI with your price list, your times and a hand-over to a named person",
      },
      {
        what: "Campaigns to many people",
        them: "A strength, with high sending speed on the top plan",
        lume: "Runs on leads you choose, paced and inside your working hours",
      },
      {
        what: "Published price",
        them: "Billed quarterly: ₹2,699 a month for exactly 3 users; ₹5,799 or ₹16,799 for 5, with extra users at ₹1,299 or ₹2,199",
        lume: "By team size, discussed on the demo",
      },
      {
        what: "Where data sits",
        them: "Not stated on its pricing page",
        lume: "Your business's own server, with its own database",
      },
    ],
    theyWin: [
      [
        "Large campaigns and support desks",
        "If thousands of customers write to you about orders, WATI is made for that volume and LUME isn't.",
      ],
      [
        "More than one channel",
        "WATI's inbox covers several messaging channels. LUME's conversations are on WhatsApp.",
      ],
      ["A price on the page", "You can work out WATI's cost before speaking to anyone."],
    ],
    lumeWins: [
      [
        "Nobody falls out of the list",
        "In any inbox, silence looks like a finished chat. In LUME, you put a date on the next step and the lead comes back that morning.",
      ],
      [
        "You see the sale, not the ticket",
        "Which source brought them, how long they waited, where they stopped, who closed. With the leads one click behind every number.",
      ],
      [
        "Your own installation",
        "One business, one server, one database. Nothing shared with anybody else's leads.",
      ],
    ],
    choose: {
      them: [
        "You answer customer support on WhatsApp at scale.",
        "You send frequent campaigns to a large opted-in list.",
        "You need many channels in one inbox.",
      ],
      lume: [
        "You sell a service or a high-value product in conversations.",
        "A small team shares the leads and follow-up decides the sale.",
        "You want the lead's whole story in one place.",
      ],
    },
    move: [
      "Export your contacts and tags from WATI.",
      "Put each person's stage in a column of its own, using your LUME stage names, then import. Other tags come in as tags.",
      "Plan the WhatsApp number's move carefully: a number already on the WhatsApp Business API has to be released by one provider before another can connect it. LUME goes through this with you before anything is switched.",
    ],
    faq: [
      [
        "What should I check before choosing a WATI alternative?",
        "Check three things in any WATI alternative: what happens to your WhatsApp number while you move, whether Meta's message charges carry a mark-up, and how the tool brings back someone who stopped replying. Ask to see all three on your own leads, not in a slide.",
      ],
      [
        "Is LUME a WhatsApp Business API provider?",
        "LUME connects your number through Meta's official connection, but it isn't sold as an API or a bulk sender. It's the place your leads and their follow-ups live.",
      ],
      [
        "Do WhatsApp charges still apply with LUME?",
        "Meta charges businesses for certain WhatsApp messages whichever tool they use. LUME adds no markup of its own to a message. See [what each kind of message means](/guides/whatsapp-business-app-vs-api).",
      ],
      [
        "Can LUME replace a support helpdesk?",
        "No. There are no tickets or service levels. LUME is for people who haven't bought yet, or might buy again.",
      ],
    ],
    related: [
      "/compare/aisensy-alternative",
      "/compare/gallabox-alternative",
      "/whatsapp-crm",
      "/guides/whatsapp-coexistence",
    ],
    sources: [{ label: "WATI pricing", url: "https://www.wati.io/pricing/" }],
    demo: "See your own leads in LUME.",
  },
  {
    kind: "versus",
    path: "/compare/aisensy-alternative",
    name: "LUME and AiSensy",
    them: "AiSensy",
    title: "AiSensy alternative for one-to-one selling",
    description:
      "LUME and AiSensy compared: WhatsApp marketing and chatbots, or lead follow-up with AI inside your rules. What each is for, add-on prices, and an honest verdict.",
    keyword: "AiSensy alternative",
    h1: "Looking for an AiSensy alternative?",
    lede: "AiSensy is built for WhatsApp marketing: campaigns, chatbots and automation on the WhatsApp Business API. LUME is built for what comes after someone replies, when a real person has a question and a decision to make.",
    updated: UPDATED,
    checked: UPDATED,
    short:
      "Choose AiSensy if your main job is sending WhatsApp campaigns and building chatbots for a large audience. Choose LUME if your main job is turning enquiries into customers one conversation at a time, with a team that shares the follow-up.",
    rows: [
      {
        what: "Built around",
        them: "WhatsApp campaigns, chatbots and automation",
        lume: "A shared lead list with stages, owners and follow-ups",
      },
      {
        what: "Chat automation",
        them: "Chatbot flow builder, sold as an add-on at ₹2,500 a month",
        lume: "LUME AI talks in plain language within the rules you set. No flow to draw",
      },
      {
        what: "AI",
        them: "AI agent add-on at ₹1,350 a month for 1,000 AI messages",
        lume: "LUME AI with a price list, offered times and a hand-over to a person",
      },
      {
        what: "Follow-up with a date",
        them: "Through campaigns and automation",
        lume: "On every lead, with a name beside it, on that person's Today",
      },
      {
        what: "Security",
        them: "States SOC 2 and ISO 27001",
        lume: "No certificate to show. Your own server, two-step sign-in, roles and a record of every export",
      },
      {
        what: "Where data sits",
        them: "Not stated on its pricing page",
        lume: "Your business's own server, with its own database",
      },
    ],
    theyWin: [
      [
        "Marketing to a large list",
        "Festive offers, restock alerts and reminders to thousands of people who opted in. That's AiSensy's home ground.",
      ],
      [
        "Ready-made chatbots",
        "If you want a menu of buttons that answers the same five questions, its builder and templates get you there.",
      ],
      [
        "Formal certifications",
        "If your buyer's procurement team asks for SOC 2 or ISO 27001, AiSensy lists them. LUME doesn't claim either.",
      ],
    ],
    lumeWins: [
      [
        "It remembers people, not campaigns",
        "What they asked, what they were quoted, when to write next, who is looking after them.",
      ],
      [
        "AI that stops",
        "LUME AI won't quote an amount that isn't on your list or promise a time you haven't offered. Those go to a person.",
      ],
      [
        "The server is yours",
        "Each business runs its own LUME. Your leads never sit beside another company's.",
      ],
    ],
    choose: {
      them: [
        "You run an online store or a brand with a big customer list.",
        "Most of your messages go out to many people at once.",
        "You want button menus and chatbot templates.",
      ],
      lume: [
        "People ask you questions before they buy.",
        "Each sale is worth several messages from a person.",
        "Your team needs to know whose turn it is to reply.",
      ],
    },
    move: [
      "Export your contacts from AiSensy with their tags and attributes.",
      "Import them into LUME. Keep only people who could still buy, so your list starts clean.",
      "If your number is on the WhatsApp Business API with AiSensy, it has to be released before it can connect anywhere else. LUME plans that with you so no message is missed.",
    ],
    faq: [
      [
        "Is there an AiSensy alternative for small service teams?",
        "Yes. If you sell appointments, courses or projects, you need an AiSensy alternative that starts with the person and not with the campaign: an owner, a stage and a date for the next message. LUME is built that way. For broadcasts to a large list, AiSensy remains the better fit.",
      ],
      [
        "Can LUME send a WhatsApp campaign?",
        "You can start a run on leads you choose, with your approved templates, paced and inside your hours. It's meant for hundreds of warm leads, not a cold list of lakhs.",
      ],
      [
        "Does LUME have a chatbot builder?",
        "LUME AI doesn't follow a tree of buttons. You give it your prices, your times and what it may talk about, and it answers in normal language.",
      ],
      [
        "Which is better for a small clinic or institute?",
        "If enquiries need a conversation and several follow-ups, LUME. If you mainly send appointment reminders and offers to existing patients or students, AiSensy.",
      ],
    ],
    related: [
      "/compare/doubletick-alternative",
      "/compare/interakt-alternative",
      "/compare/wati-alternative",
      "/for/travel-agencies",
      "/whatsapp-lead-management",
    ],
    sources: [{ label: "AiSensy pricing", url: "https://aisensy.com/pricing" }],
    demo: "See your own leads in LUME.",
  },
  {
    kind: "versus",
    path: "/compare/interakt-alternative",
    name: "LUME and Interakt",
    them: "Interakt",
    title: "Interakt alternative for service businesses",
    description:
      "LUME and Interakt compared: WhatsApp and Instagram automation for online stores, or lead follow-up for service businesses. Published prices and honest advice.",
    keyword: "Interakt alternative",
    h1: "Looking for an Interakt alternative?",
    lede: "Interakt does a lot for online stores: WhatsApp and Instagram automation, order messages and plenty of integrations. LUME is for businesses where nobody adds to cart, because they want to talk to someone first.",
    updated: UPDATED,
    checked: UPDATED,
    short:
      "Choose Interakt if you sell products online and want order updates, Instagram automation and unlimited agents at a published price. Choose LUME if you sell a service in conversations, and your problem is enquiries that nobody followed up.",
    rows: [
      {
        what: "Built around",
        them: "WhatsApp and Instagram automation, with over 60 integrations",
        lume: "Leads and follow-ups, with WhatsApp beside each one",
      },
      {
        what: "Pipeline and stages",
        them: "A Sales CRM add-on at ₹2,499 a month for 5 agents, ₹499 for each extra",
        lume: "The centre of the product, with your own stages and fields",
      },
      {
        what: "Instagram messages",
        them: "Automation for Instagram, on a plan of its own from ₹999 a month",
        lume: "Leads come in through your WhatsApp link, a form, or the sheet your message tool fills",
      },
      {
        what: "AI on WhatsApp",
        them: "An add-on, shown at ₹2,499 a month in one place and ₹3,000 in another",
        lume: "LUME AI inside your prices, times and rules, on the plans that include it",
      },
      {
        what: "Published price",
        them: "₹2,799 or ₹3,799 a month plus tax, with unlimited agents",
        lume: "By team size, discussed on the demo",
      },
      {
        what: "Where data sits",
        them: "Not stated on its pricing page",
        lume: "Your business's own server, with its own database",
      },
    ],
    theyWin: [
      [
        "Online stores",
        "WhatsApp and Instagram automation with over 60 integrations suits a shop that sells without a conversation.",
      ],
      [
        "Instagram automation",
        "If automating Instagram is what you need, Interakt has a plan for exactly that.",
      ],
      [
        "Many agents, one price",
        "Unlimited agents on the main plans is good value for a large support team.",
      ],
    ],
    lumeWins: [
      [
        "Follow-up is the main thing, not an add-on",
        "Owners, stages and next dates are the centre of LUME, not something you buy on top.",
      ],
      [
        "Calls and meetings on the same week",
        "Calendly, Google Calendar and the times LUME AI books sit together, with what happened after each one.",
      ],
      [
        "One business, one server",
        "Your own LUME, your own database. Integrations stay off until you switch them on.",
      ],
    ],
    choose: {
      them: [
        "You run a store and most customers buy without speaking to you.",
        "Instagram automation is the thing you need this month.",
        "A large team answers support messages.",
      ],
      lume: [
        "You sell a service, a course, a treatment or a project.",
        "Each enquiry needs two to ten messages before a yes.",
        "You want to know exactly where enquiries go quiet.",
      ],
    },
    move: [
      "Export your contacts and, if you use it, your Sales CRM leads from Interakt.",
      "Import them into LUME and match your stages.",
      "If your WhatsApp number is connected to the API through Interakt, plan its release first. LUME sets the date with you.",
    ],
    faq: [
      [
        "What's a good Interakt alternative if I don't run a shop?",
        "Look for an Interakt alternative that has follow-ups and stages at its centre, instead of carts and order updates. A clinic, an institute or a designer needs to know who to write to today. LUME is made for that, and so are some of the other tools in [LUME's comparisons](/compare).",
      ],
      [
        "Can LUME reply to Instagram comments?",
        "That isn't something to choose LUME for today. LUME's work starts when a person has asked you something and needs a reply and a follow-up.",
      ],
      [
        "Is LUME good for an online shop?",
        "Usually not. If people buy on your website without a conversation, a store-focused tool will do far more for you.",
      ],
      [
        "What does LUME cost next to Interakt?",
        "Interakt publishes its prices. LUME is priced by team size and discussed on the demo. If price per agent is your main question, Interakt's unlimited agents are hard to beat.",
      ],
    ],
    related: [
      "/compare/aisensy-alternative",
      "/compare/wati-alternative",
      "/whatsapp-crm",
      "/for/salons-and-spas",
    ],
    sources: [{ label: "Interakt pricing", url: "https://www.interakt.shop/pricing/" }],
    demo: "See your own leads in LUME.",
  },
  ...moreVersus,
  ...nextVersus,
];
