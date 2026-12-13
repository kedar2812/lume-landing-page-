import type { Article } from "./types";

const UPDATED = "2026-12-13";

/** Guides chosen from what people in India type into Google: the phrase first, then the page. */
export const nextGuides: Article[] = [
  {
    kind: "guide",
    path: "/guides/best-whatsapp-crm-india",
    name: "Best WhatsApp CRM in India",
    title: "Best WhatsApp CRM in India: 9 tools compared",
    description:
      "Nine WhatsApp CRM tools sold in India, with the prices on their own pages, what each is best at and who should skip it. Written by LUME, which is one of them.",
    keyword: "best WhatsApp CRM",
    h1: "The best WhatsApp CRM in India depends on what you sell",
    lede: "Most lists like this are written by one of the tools on it, and so is this one. LUME is number nine. The other eight are described from their own pages, with prices, and with the cases where they're the better choice.",
    published: UPDATED,
    updated: UPDATED,
    blocks: [
      { h2: "Which is the best WhatsApp CRM in India?" },
      {
        answer:
          "There isn't one winner. For campaigns to a large list, look at AiSensy, WATI or DoubleTick. For online stores, Interakt. For a calling team, TeleCRM. For one person on a phone, Privyr. For a low price per user, Zoho Bigin. For a small team that follows up enquiries on WhatsApp, LUME.",
      },
      { h2: "The nine, side by side" },
      {
        table: {
          head: ["Tool", "Best at", "Published price", "Think twice if"],
          rows: [
            [
              "[WATI](/compare/wati-alternative)",
              "A team inbox with campaigns and AI agents",
              "₹2,699 a month for exactly 3 users, then ₹5,799 or ₹16,799 for 5, billed quarterly",
              "Your team is about to grow from three to four: the first plan can't take another user",
            ],
            [
              "[AiSensy](/compare/aisensy-alternative)",
              "WhatsApp campaigns to a large list",
              "A free plan, then from ₹1,500 a month. Chatbot flows at ₹2,500 and an AI agent at ₹1,350 a month are extra",
              "Your sales need a person and several follow-ups",
            ],
            [
              "[Interakt](/compare/interakt-alternative)",
              "Online stores, with WhatsApp and Instagram automation",
              "₹2,799 or ₹3,799 a month plus tax, unlimited agents",
              "You want stages and follow-ups: the Sales CRM is an add-on",
            ],
            [
              "[Gallabox](/compare/gallabox-alternative)",
              "Bots and AI that answer new chats at any hour",
              "From ₹2,399 a month for up to 3 users, billed yearly",
              "You have more old leads to chase than new chats to answer",
            ],
            [
              "[DoubleTick](/compare/doubletick-alternative)",
              "Catalogues, orders and broadcasts",
              "From ₹3,000 a month with 5 seats, billed yearly, before GST",
              "You sell a service, not stock",
            ],
            [
              "[Privyr](/compare/privyr-alternative)",
              "One person answering new leads from a phone",
              "A free plan with up to 3 team members",
              "You want replies kept inside the system for the whole team",
            ],
            [
              "[TeleCRM](/compare/telecrm-alternative)",
              "Teams that call all day, with recording",
              "₹799 per user a month billed yearly. WhatsApp is an add-on",
              "Your customers write more than they talk",
            ],
            [
              "[Zoho Bigin](/compare/zoho-bigin-alternative)",
              "A simple, low-cost pipeline",
              "Free for one user, then from ₹400 per user a month billed yearly. WhatsApp starts on the paid plans",
              "WhatsApp is where nearly all your selling happens",
            ],
            [
              "[LUME](/whatsapp-crm)",
              "Small teams that follow up enquiries on WhatsApp",
              "By team size, discussed on the demo. LUME AI comes with the larger plans",
              "You run a shop, a support desk or mass campaigns",
            ],
          ],
          note: "Read on each company's own pricing page on 13 December 2026. Meta's message charges are extra with every tool that uses the WhatsApp Business Platform.",
        },
      },
      { h2: "Three questions that shorten the list" },
      {
        ol: [
          "**Who writes first?** If you message thousands, you need a campaign tool. If they message you, you need something that remembers them.",
          "**How long does a sale take?** If it's the same day, an inbox is enough. If it's weeks, you need follow-up dates with a name beside them.",
          "**How many people share the number?** One person can live with the free app. From three people, you need to see who answered whom.",
        ],
      },
      { h2: "What a price per month leaves out" },
      {
        ul: [
          "**Users.** Some plans stop at three, and the fourth person moves you to the next plan.",
          "**Add-ons.** A chatbot, an AI agent and a pipeline can each be billed on their own.",
          "**Messages.** Meta charges for what you send, and some tools publish a higher rate than Meta's. [Here are the rates](/guides/whatsapp-business-api-pricing-india).",
          "**The billing period.** A monthly figure is often a yearly price divided by twelve.",
        ],
      },
      {
        note: "Work out your own message bill before you compare plans. [The WhatsApp cost calculator](/tools/whatsapp-cost-calculator) uses Meta's current rates.",
      },
      { h2: "How to test any of them in one afternoon" },
      {
        ol: [
          "Take twenty real enquiries from last month, including five who went quiet.",
          "Put them in the tool and give each a next step.",
          "Ask a colleague who's never seen it to say who needs a message today. Time them.",
          "Write to your own number from another phone, and see how long it takes to show.",
          "Export everything and open the file. If it's hard to get out on day one, it'll be worse in year three.",
        ],
      },
      { h2: "Where LUME fits" },
      {
        p: "LUME is [lead management with WhatsApp inside](/whatsapp-lead-management). Each enquiry can carry an owner, a stage and a next date, the chat sits beside it, and on the plans that include it, [LUME AI](/lume-ai) writes to the leads you hand it. Each business runs [its own LUME on its own server](/own-server). It isn't a broadcast tool, and it has no free plan.",
      },
    ],
    faq: [
      [
        "What is the best WhatsApp CRM for a small business?",
        "The best WhatsApp CRM for a small business is the one your team will open every morning. If you work alone, try a free plan first. If two or more people share the enquiries, choose one where each lead has an owner and a next date, and test it on your own leads.",
      ],
      [
        "Is there a free WhatsApp CRM in India?",
        "AiSensy, Privyr and Zoho Bigin list free plans, each with limits. Bigin's is for one user, and WhatsApp starts on its paid plans. The WhatsApp Business app, with labels, is free as well.",
      ],
      [
        "Can I use a WhatsApp CRM without the WhatsApp Business API?",
        "With some. Privyr opens messages in your own WhatsApp, and LUME can work that way from the first day. Past the app's own greeting and away messages, automatic replies, AI and a shared inbox need a number on Meta's WhatsApp Business Platform.",
      ],
      [
        "Are browser extensions that turn WhatsApp Web into a CRM safe?",
        "Be careful. WhatsApp says its apps aren't meant for automated or bulk messaging, and it acts against accounts that do it. If an extension sends messages for you, your number carries the risk.",
      ],
    ],
    related: [
      "/whatsapp-crm",
      "/crm-for-small-business",
      "/guides/wati-vs-aisensy-vs-interakt",
      "/guides/whatsapp-business-api-pricing-india",
    ],
    sources: [
      { label: "WATI pricing", url: "https://www.wati.io/pricing/" },
      { label: "AiSensy pricing", url: "https://aisensy.com/pricing" },
      { label: "Interakt pricing", url: "https://www.interakt.shop/pricing/" },
      { label: "Gallabox pricing", url: "https://gallabox.com/pricing" },
      { label: "DoubleTick pricing", url: "https://doubletick.io/pricing" },
      { label: "Privyr pricing", url: "https://www.privyr.com/pricing" },
      { label: "TeleCRM pricing", url: "https://telecrm.in/pricing" },
      { label: "Bigin pricing", url: "https://www.bigin.com/pricing.html" },
      {
        label: "WhatsApp Help Center: unauthorised automated or bulk messaging",
        url: "https://faq.whatsapp.com/5957850900902049",
      },
    ],
    demo: "Add LUME to your shortlist.",
  },
  {
    kind: "guide",
    path: "/guides/whatsapp-business-api-pricing-india",
    name: "WhatsApp API pricing in India",
    title: "WhatsApp Business API pricing in India, 2026",
    description:
      "What Meta charges per WhatsApp message in India since October 2026, from its own rate card: 86 paise for marketing, 11.5 for utility, 1,000 free replies a month.",
    keyword: "WhatsApp Business API pricing",
    h1: "WhatsApp Business API pricing in India, from Meta's own rate card",
    lede: "There are two bills: what Meta charges for each message, and what your tool charges on top. This page has the first one, read from Meta's rate card, and shows you how to find the second.",
    published: UPDATED,
    updated: UPDATED,
    blocks: [
      { h2: "How much does a WhatsApp Business API message cost in India?" },
      {
        answer:
          "Since 1 October 2026, Meta charges ₹0.8631 for a marketing message delivered in India, and ₹0.115 for a utility, authentication or service message, before tax. Each business number gets 1,000 free service messages a month, and receiving messages is free. Your software provider may charge more than Meta's rate.",
      },
      { h2: "Meta's rates for messages to India" },
      {
        table: {
          head: ["Kind of message", "Rate each", "What it is"],
          rows: [
            ["Marketing", "₹0.8631", "Offers, launches and most first messages you start"],
            ["Utility", "₹0.115", "About something they already did: a booking, a receipt, a reminder"],
            ["Authentication", "₹0.115", "One-time passwords. From businesses abroad it's ₹2.4971"],
            [
              "Service",
              "₹0.115 after the first 1,000 a month",
              "Your replies, in the 24 hours after a customer writes",
            ],
          ],
          note: "From Meta's rupee rate card effective 1 October 2026, before tax. The card it has published for 1 January 2027 keeps the same rates for India.",
        },
      },
      { h2: "What changed in October 2026" },
      {
        ul: [
          "**Replies are counted again.** Service messages had been free since November 2024. Now the first 1,000 a month on each business number are free, and the rest are charged.",
          "**Utility messages inside an open chat are charged too.** They had been free since July 2025.",
          "**Unused free replies don't carry over.** The count starts again each month.",
        ],
      },
      { h2: "When Meta charges nothing" },
      {
        ul: [
          "A customer writes to you. Incoming messages are free.",
          "Your first 1,000 service messages in the month, on each number.",
          "Someone taps a click-to-WhatsApp ad on their phone and you answer in time. That opens a free period of up to 7 days with that person, for every kind of message in the table above.",
          "The message wasn't delivered. Meta charges on delivery.",
        ],
      },
      { h2: "Three examples" },
      {
        table: {
          head: ["Business", "Messages in a month", "Meta's charge, before tax"],
          rows: [
            ["A clinic", "300 reminders, 900 replies", "₹34.50. The replies are inside the free 1,000"],
            [
              "A coaching institute in season",
              "1,000 invitations, 3,000 replies",
              "₹1,093.10: ₹863.10 for the invitations and ₹230 for the 2,000 replies past the free ones",
            ],
            ["A shop with a festive offer", "10,000 offers", "₹8,631"],
          ],
          note: "Try your own numbers in [the WhatsApp cost calculator](/tools/whatsapp-cost-calculator).",
        },
      },
      { h2: "What tools charge for each message" },
      {
        p: "Some providers pass Meta's rate on as it is. Others publish their own. These are the per-message rates on two well-known pricing pages, beside Meta's:",
      },
      {
        table: {
          head: ["", "Marketing", "Utility", "Replies after the free ones"],
          rows: [
            ["Meta's rate card", "₹0.8631", "₹0.115", "₹0.115"],
            ["AiSensy", "₹1.09", "₹0.145", "₹0.145"],
            ["Interakt, by plan", "₹0.949 to ₹0.958", "₹0.140 to ₹0.150", "₹0.127 to ₹0.128"],
          ],
          note: "Read on their own pages on 13 December 2026. Ask whether a rate includes GST before you compare it.",
        },
      },
      {
        p: "On 10,000 marketing messages, a difference of 10 paise is ₹1,000. It matters if you send campaigns, and hardly at all if you mostly reply. LUME adds nothing to Meta's charges.",
      },
      { h2: "Four ways to keep the bill small" },
      {
        ol: [
          "**Answer while the chat is open.** A reply costs a fraction of a marketing message, and the first 1,000 are free.",
          "**Say it in one message.** Meta counts each one. “Hi”, “Sure” and “Sending now” are three.",
          "**Let people write first.** [A WhatsApp link](/tools/whatsapp-link-generator) on your website or your Instagram makes their message the first one.",
          "**Don't chase everyone.** Writing to 200 people who asked last month costs about ₹173. An offer to 10,000 costs ₹8,631.",
        ],
      },
    ],
    faq: [
      [
        "Is the WhatsApp Business API free?",
        "Getting access through Meta's Cloud API is, and so are incoming messages and the first 1,000 replies a month on each number. Meta charges for the rest, and the software you use it through usually has its own price.",
      ],
      [
        "Is the WhatsApp Business app free as well?",
        "Yes. Ordinary chats in the WhatsApp Business app cost nothing. In some countries it also offers business broadcasts, which are paid per delivered message.",
      ],
      [
        "Is WhatsApp Business API pricing per message or per conversation?",
        "Per message, since July 2025. Older articles still describe 24-hour conversations as the unit. The 24 hours now decide which kind of message you may send, not how many are charged.",
      ],
      [
        "Does GST apply to WhatsApp messages?",
        "Meta's rate card is before tax. What's added depends on your billing country and your registration, so ask your accountant how it's treated for your business.",
      ],
      [
        "What does a WhatsApp message to the UAE cost?",
        "On Meta's dirham card, AED 0.2115 for marketing and AED 0.0576 for utility and authentication messages, and for service messages after the free ones. The rate follows the customer's country, not yours.",
      ],
    ],
    related: [
      "/tools/whatsapp-cost-calculator",
      "/guides/whatsapp-broadcast-limit",
      "/guides/whatsapp-business-app-vs-api",
      "/guides/whatsapp-coexistence",
    ],
    sources: [
      {
        label: "Meta: pricing on the WhatsApp Business Platform, with rate cards",
        url: "https://developers.facebook.com/documentation/business-messaging/whatsapp/pricing",
      },
      { label: "AiSensy pricing", url: "https://aisensy.com/pricing" },
      { label: "Interakt pricing", url: "https://www.interakt.shop/pricing/" },
      {
        label: "WhatsApp Help Center: pricing for business broadcasts",
        url: "https://faq.whatsapp.com/1356785542323967",
      },
    ],
    demo: "See WhatsApp inside LUME, with no mark-up on messages.",
  },
  {
    kind: "guide",
    path: "/guides/whatsapp-broadcast-limit",
    name: "WhatsApp broadcast limits",
    title: "WhatsApp broadcast limit and charges, explained",
    description:
      "How many people a WhatsApp broadcast can reach: 256 per list, 35 free a month where the limit applies, and 250 a day to start on the API. With the charges.",
    keyword: "WhatsApp broadcast limit",
    h1: "WhatsApp broadcast limit: how many, how often, and what it costs",
    lede: "“Broadcast” means three different things on WhatsApp, and each has its own limit. Find yours first, because the advice for one is wrong for the others.",
    published: UPDATED,
    updated: UPDATED,
    blocks: [
      { h2: "What is the WhatsApp broadcast limit?" },
      {
        answer:
          "A broadcast list in the app holds up to 256 contacts, and only people who saved your number receive it. Where WhatsApp has switched on a monthly limit, you can send up to 35 free broadcast messages a month. On the WhatsApp Business Platform, a new business can start chats with 250 people in 24 hours.",
      },
      { h2: "The three kinds, side by side" },
      {
        table: {
          head: ["", "Broadcast list", "Business broadcast", "WhatsApp Business Platform (API)"],
          rows: [
            ["Where", "In the app", "In the WhatsApp Business app, in some countries", "Through a tool"],
            [
              "Who receives it",
              "Only people who saved your number",
              "Contacts you choose, even if they haven't saved you",
              "People who agreed to hear from you",
            ],
            [
              "Limit",
              "256 in each list, as many lists as you like. In some countries, a monthly limit too",
              "The app shows yours",
              "250 people in 24 hours, then 2,000, 10,000, 100,000 and unlimited",
            ],
            ["Cost", "Free", "Paid for each delivered message", "Paid for each delivered message"],
            ["Checked by Meta first", "No", "Yes", "Yes, as a template"],
          ],
          note: "From WhatsApp's Help Center and Meta's documentation, read on 13 December 2026.",
        },
      },
      { h2: "Why only some people get your broadcast" },
      {
        p: "A broadcast list reaches only people who have your number in their phone's contacts. If you sent it to 200 and 40 saw it, that's usually the reason. Ask new customers to save your number when you send them something useful, such as a price list or a booking.",
      },
      { h2: "How to check your own limit" },
      {
        ol: [
          "**In the WhatsApp app:** open **Settings**, then **Broadcasts**. If there's no limit there, it hasn't reached you yet.",
          "**In the WhatsApp Business app:** open **Tools**, then **Business broadcasts**.",
          "**On the API:** open **WhatsApp Manager**, then **Account tools**, then **Messaging limits**.",
        ],
      },
      { h2: "How to raise the limit on the API" },
      {
        ol: [
          "Verify your business with Meta, or send 2,000 good-quality template messages to different people within 30 days. If Meta is happy with your message quality, you move to 2,000 people in 24 hours.",
          "Use at least half of your limit within 7 days, with messages people don't block or report.",
          "Meta then moves you up a step by itself, within 6 hours. There's no form to fill.",
        ],
      },
      {
        note: "The limit counts people you write to first. Replies to someone who messaged you in the last 24 hours don't count. It belongs to your whole business account, so two numbers share one limit.",
      },
      { h2: "What a WhatsApp broadcast costs in India" },
      {
        p: "A list in the app is free. On the API, Meta charges ₹0.8631 for each marketing message delivered in India, before tax, so a thousand people come to about ₹863. Some tools charge more than Meta's rate. [All the rates are here](/guides/whatsapp-business-api-pricing-india), with [a calculator](/tools/whatsapp-cost-calculator).",
      },
      { h2: "Before you send one to everybody" },
      {
        ul: [
          "**Would they be glad to get it?** Blocks and reports lower your quality rating, and then the limit stops rising.",
          "**Split it.** People who asked about bridal packages shouldn't get the haircut offer.",
          "**Give them something to answer.** “Are you still planning for January?” starts a conversation. “Flat 20% off” ends one.",
          "**Be ready.** A thousand messages can bring fifty replies in an hour. Decide who answers before you press send.",
        ],
      },
      {
        p: "If your list is people who asked you about something, writing to them one at a time does better. [These follow-up messages](/guides/whatsapp-follow-up-messages) are a start, and [LUME](/whatsapp-lead-management) keeps track of whose turn it is.",
      },
    ],
    faq: [
      [
        "Can I send a WhatsApp broadcast to more than 256 contacts?",
        "Yes, with more than one list. Each list holds 256. The monthly limit, where you have one, counts the broadcast messages you send and not your lists.",
      ],
      [
        "Why do I see a limit of 35 broadcasts?",
        "WhatsApp is introducing a monthly limit in stages. Where it applies, you can send up to 35 free broadcast messages a month, and WhatsApp tells you when you're close. It suggests Status and channels for reaching more people.",
      ],
      [
        "How do I increase the WhatsApp broadcast limit?",
        "In the app, you can't make a list bigger than 256. Businesses can use paid business broadcasts where they're offered, or the WhatsApp Business Platform, where the WhatsApp broadcast limit grows as you send messages people want.",
      ],
      [
        "Are bulk WhatsApp senders safe to use?",
        "Not the unofficial ones. WhatsApp says its apps aren't meant for bulk or automated messaging, and it acts against accounts that do it. Official tools connect through Meta and use approved templates.",
      ],
    ],
    related: [
      "/guides/whatsapp-business-api-pricing-india",
      "/guides/whatsapp-auto-reply-messages",
      "/guides/whatsapp-business-app-vs-api",
      "/guides/whatsapp-follow-up-messages",
    ],
    sources: [
      { label: "WhatsApp Help Center: broadcast lists", url: "https://faq.whatsapp.com/861663048350950" },
      { label: "WhatsApp Help Center: broadcast limits", url: "https://faq.whatsapp.com/1176325363861991" },
      {
        label: "WhatsApp Help Center: business broadcasts",
        url: "https://faq.whatsapp.com/1711086883148106",
      },
      {
        label: "Meta: messaging limits on the WhatsApp Business Platform",
        url: "https://developers.facebook.com/documentation/business-messaging/whatsapp/messaging-limits",
      },
      {
        label: "WhatsApp Help Center: unauthorised automated or bulk messaging",
        url: "https://faq.whatsapp.com/5957850900902049",
      },
    ],
    demo: "For the people who reply, there's LUME.",
  },
  {
    kind: "guide",
    path: "/guides/whatsapp-auto-reply-messages",
    name: "WhatsApp auto-reply messages",
    title: "24 WhatsApp auto-reply messages for business",
    description:
      "Copy-ready WhatsApp auto-reply messages for a business: greetings, away messages, holidays and busy days, for clinics, classes, property, salons and shops.",
    keyword: "WhatsApp auto-reply messages",
    h1: "24 WhatsApp auto-reply messages for a business, ready to copy",
    lede: "A good automatic reply does two things: it says when a person will answer, and it asks the one question that person will need answered. Copy one, change the brackets, and test it from a second phone.",
    published: UPDATED,
    updated: UPDATED,
    blocks: [
      { h2: "How do you set an auto-reply on WhatsApp Business?" },
      {
        answer:
          "Open the WhatsApp Business app and tap Tools. Choose Greeting message for people who write for the first time or after 14 quiet days, or Away message for when you're closed. Turn it on, write your text, choose who receives it and tap Save. Your phone must be online for either to be sent.",
      },
      {
        p: "The ordinary WhatsApp app has no automatic replies. The WhatsApp Business app is free, and [this setup guide](/guides/whatsapp-business-app-setup) covers the rest of it.",
      },
      { h2: "Greeting messages, by trade" },
      {
        messages: [
          {
            when: "Any business",
            text: "Hello, and thank you for writing to [business]. What are you looking for, and when do you need it? [Name] will reply by [time].",
          },
          {
            when: "Dental or skin clinic",
            text: "Hello from [clinic]. Is this for a new appointment or a follow-up visit? Please send the treatment and a day that suits you. For anything urgent, call [number].",
          },
          {
            when: "Coaching institute",
            text: "Namaste from [institute]. Which class is the student in, and which subject or exam is it for? The fees and batch timings will reach you today.",
          },
          {
            when: "Estate agent",
            text: "Hello, thank you for asking [business]. Are you looking to buy or to rent, in which area, and what is your budget? [Name] will send matching homes by [time].",
          },
          {
            when: "Interior designer",
            text: "Hello from [studio]. Is it a full home or a few rooms, and when do you get possession? If you have a floor plan, please send it here.",
          },
          {
            when: "Salon or bridal make-up",
            text: "Hello from [salon]. Which service, and for what date? For weddings, please add the city and the number of people. Dates are confirmed by [name].",
          },
          {
            when: "Gym or studio",
            text: "Hi, thanks for writing to [gym]. What would you like to work on, and are mornings or evenings better? There's a free trial on [day]. Shall I keep a place for you?",
          },
          {
            when: "Travel agent",
            text: "Hello from [agency]. Where would you like to go, on which dates, and how many are travelling? With those three, [name] can send you a first idea today.",
          },
          {
            when: "Shop",
            text: "Hello from [shop]. Send a photo or the name of what you need, and you'll hear the price and whether it's here. Open [hours], at [address].",
          },
          {
            when: "Event or wedding planner",
            text: "Hello, and congratulations if it's a wedding. What's the date, the city and the rough guest count? [Name] will tell you today whether the date is free.",
          },
        ],
      },
      { h2: "Away messages for evenings and Sundays" },
      {
        messages: [
          {
            when: "After hours",
            text: "Hello, [business] is closed for today. Please leave your question and you'll have an answer by [time] tomorrow. Prices and photos: [link].",
          },
          {
            when: "After hours, with a question",
            text: "Thank you for writing. The desk opens at [time]. To save you a message, what do you need and for when? Yours will be among the first answered.",
          },
          {
            when: "Sunday",
            text: "Today is [business]'s day off. Please send your question, and it will be answered on Monday morning after [time].",
          },
          {
            when: "Lunch",
            text: "The desk is at lunch until [time]. Your message is safe here, and you'll have a reply by [time].",
          },
          {
            when: "Clinic, closed",
            text: "[Clinic] is closed until [time]. This number can't help in an emergency: please call [emergency number] or go to the nearest hospital. For appointments, leave your name and a day that suits you.",
          },
        ],
      },
      { h2: "Busy days, holidays and special cases" },
      {
        messages: [
          {
            when: "More messages than usual",
            text: "Thank you for your patience. There are many messages today and they're being answered in order. You should hear from [name] by [time].",
          },
          {
            when: "Admission season",
            text: "Hello, it's admission week and the desk is busy. Please send the student's class and subject, and a counsellor will write to you before [time] today.",
          },
          {
            when: "Diwali or another festival",
            text: "Happy Diwali from everyone at [business]. The office is closed from [date] to [date] and answers again on [date]. For something that can't wait, call [number].",
          },
          {
            when: "Out of station",
            text: "I'm travelling until [date] and may be slow to reply. [Name] can help you today on [number].",
          },
          {
            when: "Moved or renovating",
            text: "Please note that [business] is now at [new address]. Here's the map: [link]. The hours are the same.",
          },
          {
            when: "After an ad",
            text: "Thank you for asking about [offer]. It's open until [date]. Which branch is nearer to you, [A] or [B]?",
          },
        ],
      },
      { h2: "Three stock phrases, and what to send instead" },
      {
        messages: [
          {
            when: "Instead of “Your message is important”",
            text: "Got it. [Name] looks after this and will reply by [time].",
          },
          {
            when: "Instead of “Kindly wait for the executive”",
            text: "Thank you. While you wait, what's the best time to call you?",
          },
          {
            when: "Instead of a menu with nine options",
            text: "Are you asking about a price, a booking, or something else?",
          },
        ],
      },
      { h2: "Four rules for a good one" },
      {
        ul: [
          "**Name a time you can keep.** “By 11 am” is better than “shortly”, and worse than nothing if you miss it.",
          "**Ask one question.** Three at most, for a trip or a property. Nobody fills in a form on WhatsApp.",
          "**Keep it short.** People read the first two lines in the notification.",
          "**Don't answer health, legal or money questions automatically.** Say who will, and when.",
        ],
      },
      { h2: "When an automatic message isn't enough" },
      {
        p: "A greeting goes out once, and then the chat waits for a person. If twenty chats are waiting by evening, the trouble isn't the greeting. Either share the chats between people, [as described here](/guides/whatsapp-business-multiple-users), or let [an AI that knows your prices](/lume-ai) talk to the enquiries you hand it. WhatsApp's app sends your words to whoever writes. LUME AI works only on leads a person has chosen.",
      },
    ],
    faq: [
      [
        "Can I set an automatic reply on normal WhatsApp?",
        "No. Greeting messages, away messages and quick replies are part of the free WhatsApp Business app. You'd register your number there instead.",
      ],
      [
        "Why are my WhatsApp auto-reply messages not sending?",
        "Check four things: the phone is online, the recipients setting includes that person, they haven't written in the last 14 days if it's a greeting, and Meta Business Agent is off, because greetings stop while it's connected.",
      ],
      [
        "What is the difference between a greeting and an away message?",
        "A greeting goes to someone writing for the first time, or after 14 quiet days, at any hour. An away message goes to people who write while you're closed, on a schedule you set.",
      ],
      [
        "Can a WhatsApp auto-reply include a price list?",
        "Put a link in it: to your price list, your map or your booking page. Keep the page on your website, so you can change a price without changing the message.",
      ],
    ],
    related: [
      "/guides/whatsapp-business-app-setup",
      "/guides/whatsapp-follow-up-messages",
      "/lume-ai",
      "/tools/whatsapp-link-generator",
    ],
    sources: [
      { label: "WhatsApp Help Center: greeting messages", url: "https://faq.whatsapp.com/501866148528310" },
      { label: "WhatsApp Help Center: away messages", url: "https://faq.whatsapp.com/2565868990219715" },
    ],
    demo: "After the greeting comes the conversation.",
  },
];
