import { moreProducts } from "./products-more";
import { nextProducts } from "./products-next";
import type { Article } from "./types";

const UPDATED = "2026-12-13";

/** What LUME is, one subject a page: the searches that name the category rather than a trade. */
export const products: Article[] = [
  {
    kind: "product",
    path: "/whatsapp-lead-management",
    name: "WhatsApp lead management",
    title: "WhatsApp lead management software for teams",
    description:
      "Keep every WhatsApp lead with an owner, a stage and a next follow-up. Connect your WhatsApp Business number, hand leads to LUME AI, and book calls from the chat.",
    keyword: "WhatsApp lead management",
    topic: "WhatsApp lead management software",
    h1: "Your WhatsApp is full of customers you haven't answered.",
    lede: "WhatsApp is a wonderful place to talk and a terrible place to keep a list. LUME puts the list around it: who each person is, what they want, who's looking after them, and when to write next.",
    published: UPDATED,
    updated: UPDATED,
    blocks: [
      { h2: "What is WhatsApp lead management?" },
      {
        answer:
          "WhatsApp lead management means treating each enquiry on WhatsApp as a lead with an owner, a stage and a next follow-up date, instead of a chat that scrolls away. It usually needs a shared list beside the conversation, so a team can see who has been answered and who is still waiting.",
      },
      {
        p: "The WhatsApp Business app gives you labels and quick replies, and for one person with twenty chats that's enough. It stops being enough when a second person joins, or when you can no longer remember who said “next month”.",
      },
      { h2: "Where WhatsApp leads get lost" },
      {
        ul: [
          "**Under newer chats.** An unanswered message from Tuesday is sixty chats down by Friday, and nothing brings it back up.",
          "**Between two people.** Each thought the other had replied.",
          "**After the price.** You sent it, they read it, and nobody wrote again.",
          "**On one person's phone.** They're on leave, or they've left, and the conversations went with them.",
        ],
      },
      { h2: "How LUME keeps them" },
      {
        ol: [
          "**Connect the number you already use.** Your WhatsApp Business number works inside LUME and the app keeps working on your phone. You can also start without connecting anything: LUME opens your own WhatsApp with the message written.",
          "**Every message lands on its lead.** Replies, photos, PDFs and voice notes sit on the person who sent them, along with what happened before. Someone new waits in a short list until you add them with a tap.",
          "**Each lead gets an owner and a next step.** What's due, what's late and who has just replied are on each person's Today.",
          "**LUME AI takes the ones you hand it.** Pick the leads and the goal. It writes to them, answers from your prices, offers your free times and follows up. Reply yourself and the chat is yours.",
        ],
      },
      {
        shot: "action-whatsapp",
        caption: "A lead in LUME, with WhatsApp one tap away and the message already written.",
      },
      { h2: "What LUME AI does on WhatsApp, and where it stops" },
      {
        table: {
          head: ["It does", "It doesn't"],
          rows: [
            ["Answers questions from what you've told it", "Makes up a price, a discount or a date"],
            ["Offers the days and hours you opened, and books the call", "Promises a time you didn't offer"],
            [
              "Talks to the leads you choose, at the hours you allow",
              "Picks up a stranger's first message by itself",
            ],
            [
              "Writes in the language the lead wrote in",
              "Takes on questions about someone's health or money: it's told to leave those to you",
            ],
            [
              "Says so when asked if it's AI, or hands over",
              "Carries on with someone who said stop: one short goodbye, then nothing",
            ],
          ],
        },
      },
      { h2: "Works with how your leads already arrive" },
      {
        p: "Leads come from your WhatsApp link, your website form, a CSV or Google Sheet, or a webhook from your form tool. LUME matches the columns, catches the same person twice, and fixes the way numbers were typed. If you'd like to try the habit before the software, start with [how to manage WhatsApp leads](/guides/how-to-manage-whatsapp-leads).",
      },
      { h2: "Who it suits" },
      {
        p: "Businesses that sell in conversation: [clinics](/for/clinics), [coaching institutes](/for/coaching-institutes), [estate agents](/for/real-estate), [studios](/for/interior-designers) and anyone else who hears “what does it cost?” before “I'll take it”. If people buy from your website without talking to you, a store tool will serve you better.",
      },
    ],
    faq: [
      [
        "Can several people answer one WhatsApp number in LUME?",
        "Yes. Once your WhatsApp Business number is connected, your team answers from LUME, each with their own sign-in. Everyone can see who replied, and a role decides which chats a person can open.",
      ],
      [
        "Will my old WhatsApp chats appear in LUME?",
        "For people already on your list, yes: Meta can share recent history, up to about six months, if you agree to it while connecting. So import your leads first. LUME doesn't keep old chats from people who aren't leads, or groups.",
      ],
      [
        "Do I need the WhatsApp Business API?",
        "Not to begin. LUME can open your own WhatsApp with the message ready to send. Connecting the number is the next step, when you want replies and LUME AI inside LUME.",
      ],
      [
        "Is it safe for my WhatsApp number?",
        "LUME uses Meta's official connection, not an unofficial tool that controls WhatsApp Web. Numbers get restricted for messaging people who never asked to hear from you, so write to people who wrote to you first.",
      ],
    ],
    related: [
      "/lume-ai",
      "/whatsapp-crm",
      "/guides/how-to-manage-whatsapp-leads",
      "/guides/whatsapp-business-multiple-users",
      "/own-server",
    ],
    demo: "See your WhatsApp leads in LUME.",
  },
  {
    kind: "product",
    path: "/whatsapp-crm",
    name: "WhatsApp CRM",
    title: "WhatsApp CRM in India: what it is, who needs one",
    description:
      "What a WhatsApp CRM does, the three kinds sold in India, what to check before you choose, and how LUME works for teams that sell in conversations.",
    keyword: "WhatsApp CRM",
    h1: "A WhatsApp CRM should remember people, not just send messages.",
    lede: "Search for a WhatsApp CRM and you'll find campaign tools, chatbots and contact managers under one name. Here's how to tell them apart, what to check, and where LUME fits.",
    published: UPDATED,
    updated: UPDATED,
    blocks: [
      { h2: "What is a WhatsApp CRM?" },
      {
        answer:
          "A WhatsApp CRM keeps each customer's WhatsApp conversation together with their details, stage, owner and next follow-up. Unlike the WhatsApp Business app, it lets several people share the work from their own sign-ins, reminds them who to write to, and shows how many enquiries became customers.",
      },
      { h2: "The three kinds, and what each is good at" },
      {
        table: {
          head: ["Kind", "Made for", "Less good at"],
          rows: [
            [
              "**WhatsApp platforms** such as WATI, AiSensy and Interakt",
              "Campaigns, chatbots and a support inbox for many customers",
              "Following one person for six weeks until they decide",
            ],
            [
              "**Lead tools** such as Privyr and TeleCRM",
              "Alerting a salesperson and prompting a call or a message",
              "A shared team view where WhatsApp, follow-ups and AI work together",
            ],
            [
              "**Lead management with WhatsApp inside**, which is where LUME sits",
              "A shared list, follow-ups and the chat in one place, with AI talking to the leads you hand it",
              "Support desks, online shops and mass campaigns",
            ],
          ],
          note: "Fair comparisons, with sources: [LUME next to the others](/compare).",
        },
      },
      { h2: "Seven things to check before you choose" },
      {
        ol: [
          "**Does your number stay on your phone?** Ask whether the WhatsApp Business app keeps working after you connect. It can, and it saves a lot of worry. See [WhatsApp coexistence](/guides/whatsapp-coexistence).",
          "**Is the connection official?** Tools that take over WhatsApp Web are against WhatsApp's terms and put the number at risk.",
          "**What happens when a chat goes quiet?** If the answer is “it stays in the inbox”, you'll still lose people.",
          "**Who can see what?** You'll want a rep to see their own leads, and an export to leave a record.",
          "**What does the AI refuse to do?** Ask for the list. An AI that never says no will one day promise a price you can't honour.",
          "**What will messages cost?** Meta charges for some kinds of message. Ask whether the tool adds its own charge on top.",
          "**Where does the data live?** On a shared cloud, or on a server that's yours?",
        ],
      },
      { h2: "How LUME answers them" },
      {
        ul: [
          "Your WhatsApp Business number works in LUME and on your phone at the same time.",
          "The connection is Meta's own, through LUME's approved app.",
          "A lead can carry a next follow-up and a person's name, and it comes back to them on the day.",
          "Roles decide who sees leads, numbers and reports. Every export is recorded.",
          "LUME AI quotes only your prices, books only your times, and is told to leave health and money questions to a person.",
          "LUME adds nothing to Meta's message charges.",
          "Each business has [its own LUME on its own server](/own-server).",
        ],
      },
      {
        shot: "today",
        caption: "Today in LUME: who to follow up, who replied, what's booked and what's slipping.",
      },
      { h2: "When you don't need one yet" },
      {
        p: "If you get fewer than twenty enquiries a month and answer them all yourself, WhatsApp labels and [a simple sheet](/guides/google-sheets-lead-tracker) will do. Come back when you've lost a customer you could have kept.",
      },
    ],
    faq: [
      [
        "Is there a free WhatsApp CRM?",
        "Some tools have free plans with limits on contacts, users or messages. The WhatsApp Business app itself is free and good for one person. LUME doesn't have a free plan. It starts with a demo on your own leads.",
      ],
      [
        "Can I use a WhatsApp CRM with my existing number?",
        "Usually, yes. Numbers on the WhatsApp Business app can connect through Meta's coexistence and keep working on the phone. A personal WhatsApp number has to move to the Business app first.",
      ],
      [
        "Does LUME work with Instagram leads?",
        "Leads who fill your form or land in a sheet your message tool fills come in with Instagram as their source. Someone who taps your WhatsApp link is added with a tap, and you choose the source.",
      ],
      [
        "How many people can use LUME?",
        "From two people to a large team. Each person signs in with their own account and sees what their role allows.",
      ],
    ],
    related: [
      "/lume-ai",
      "/whatsapp-lead-management",
      "/compare/wati-alternative",
      "/guides/whatsapp-business-app-vs-api",
      "/for/clinics",
    ],
    demo: "See a WhatsApp CRM on your own leads.",
  },
  {
    kind: "product",
    path: "/lead-management-software",
    name: "Lead management software",
    title: "Lead management software for teams in India",
    description:
      "Lead management software for businesses that sell by conversation: one list from every source, follow-ups with a name on them, and numbers you can act on.",
    keyword: "lead management software",
    topic: "Lead management software",
    h1: "Somebody asked. Who's answering, and when?",
    lede: "Lead management is that one question, asked about every person, every day. LUME answers it for teams whose enquiries come from ads, Instagram, forms and referrals, and who close on WhatsApp.",
    published: UPDATED,
    updated: UPDATED,
    blocks: [
      { h2: "What does lead management software do?" },
      {
        answer:
          "Lead management software collects enquiries from every source into one list, gives each one an owner and a stage, reminds that person when to follow up, and shows which sources and people bring customers. Its job is to make sure no enquiry is left without an answer or a next step.",
      },
      { h2: "One list, wherever they came from" },
      {
        ul: [
          "Import a CSV or a Google Sheet. LUME matches your columns, finds duplicates and fixes phone numbers as it goes.",
          "Connect your website form or ad tool through a webhook, so new enquiries arrive on their own.",
          "Add walk-ins and referrals by hand in a few seconds.",
          "See each lead's source from the first day, so you know what your ad money brought.",
        ],
      },
      { shot: "leads", caption: "The lead list: every source together, filtered the way your team works." },
      { h2: "Everyone knows what to do this morning" },
      {
        p: "Each person opens LUME to **Today**: follow-ups that are due, the ones already late, people who replied overnight, and calls that are booked. Nobody has to build their own list, and nobody has to ask what happened to a lead.",
      },
      { h2: "Your stages, not somebody else's" },
      {
        p: "A clinic has consultations, an institute has demo classes, a studio has site visits. You name the stages and add the fields you need. The pipeline shows how many people are in each one and who has been there too long.",
      },
      { shot: "pipeline", caption: "The pipeline, with stages you name yourself." },
      { h2: "Numbers that lead somewhere" },
      {
        p: "How fast leads get a first reply. Which source brings people who buy. Where they stop. Who's closing. LUME says it in plain sentences, and each number opens the leads behind it. [Agencies](/for/agencies) use it to show a client what happened to the leads they brought. Want a rough idea of what slow replies cost you today? Try [the missed-lead calculator](/tools/missed-lead-calculator).",
      },
      { h2: "Built for the day somebody leaves" },
      {
        p: "When a salesperson goes, their leads and follow-ups move to a colleague in one step and their access ends. While they're with you, their role decides what they can see, and every export is recorded with their name.",
      },
      { h2: "Spreadsheet, big CRM or LUME?" },
      {
        table: {
          head: ["", "A spreadsheet", "A large CRM", "LUME"],
          rows: [
            ["Reminds you to follow up", "No", "Yes, once configured", "Yes, from the first day"],
            ["WhatsApp beside the lead", "No", "Often an add-on", "Built in"],
            ["Set-up", "Minutes", "Weeks, often with a consultant", "Done with you"],
            ["Who can copy the list", "Anyone who can edit it", "By permission", "By role, and recorded"],
            [
              "Best for",
              "A few leads, one person",
              "Large teams with an administrator",
              "Small teams selling on WhatsApp",
            ],
          ],
        },
      },
    ],
    faq: [
      [
        "What's the difference between a CRM and lead management software?",
        "A CRM covers the whole customer relationship, often with support, marketing and accounts. Lead management is the part from the first enquiry to the sale. LUME does that part thoroughly and leaves the rest to tools made for it.",
      ],
      [
        "How long does it take to set up LUME?",
        "LUME is set up with you: your stages, your fields, your team and your existing leads. How long depends mainly on how tidy your current list is.",
      ],
      [
        "Can I use LUME on a phone?",
        "Yes, in the phone's browser, with screens made for a small display. There's nothing to install.",
      ],
      [
        "Can I take my data out of LUME?",
        "Yes. Anyone whose role allows it can export leads as a file, and LUME runs on your own server, so the data is in your hands from the start.",
      ],
    ],
    related: [
      "/whatsapp-lead-management",
      "/for/coaching-institutes",
      "/guides/google-sheets-lead-tracker",
      "/compare/telecrm-alternative",
    ],
    demo: "See your own list in LUME.",
  },
  {
    kind: "product",
    path: "/own-server",
    name: "Your own server",
    title: "Self-hosted CRM: your own server, set up for you",
    description:
      "LUME runs as a private installation for each business: your own server, your own database, integrations off until you switch them on. What that means in practice.",
    keyword: "self-hosted CRM",
    topic: "A self-hosted CRM, installed for you",
    h1: "Your customer list shouldn't live in someone else's house.",
    lede: "Most CRMs keep every customer's data together in one big system. Each business that uses LUME gets a LUME of its own, on its own server, with its own database. Nobody else's leads are in there.",
    published: UPDATED,
    updated: UPDATED,
    blocks: [
      { h2: "What is a self-hosted CRM?" },
      {
        answer:
          "A self-hosted CRM runs on a server your business controls instead of the vendor's shared cloud. Your customer data stays in your own database, and access is decided by you. LUME is self-hosted in this sense: a private, licensed installation for each business, set up and updated for you.",
      },
      {
        note: "LUME isn't open source. You hold a licence, and the installation and the data on it are yours.",
      },
      { h2: "What stays with you" },
      {
        ul: [
          "**The database.** Your leads, conversations, files and reports sit on your server.",
          "**The switches.** Google Sheets, Calendly, Google Calendar and WhatsApp are off until you turn them on. LUME works with all of them off.",
          "**The people.** You decide who signs in, with which role, and you can end anyone's access at once.",
          "**The record.** Who exported what, when, and who changed which setting.",
        ],
      },
      { h2: "What leaves, and only when you choose" },
      {
        p: "If you connect WhatsApp, messages pass through Meta, as every WhatsApp message does, and through LUME's connection service, which hands them on and doesn't keep them. If you switch on LUME AI, the text of the conversation it's answering goes to the AI model that writes the reply. If you connect Google or Calendly, LUME exchanges what that connection needs. Nothing goes anywhere for an integration you haven't enabled. The [privacy policy](/privacy) lists it all.",
      },
      { h2: "Shared cloud or your own server?" },
      {
        table: {
          head: ["", "Shared cloud CRM", "LUME on your server"],
          rows: [
            [
              "Your data sits",
              "Beside other companies' data, kept apart by software",
              "Alone, in its own database",
            ],
            ["If the vendor has a breach", "You may be part of it", "Your installation is separate"],
            ["Cost of the server", "Inside the subscription", "A small monthly server bill of your own"],
            ["Updates", "Appear on their own", "Installed for you"],
            ["If you stop", "Export before the account closes", "The database is already on your server"],
          ],
        },
      },
      { h2: "Do you have to be technical?" },
      {
        p: "No. LUME is installed, secured with HTTPS and updated for you. You sign in through the browser like any other website. If you already have an IT person, they'll recognise everything: a standard Linux server running containers, with regular backups.",
      },
      {
        shot: "security",
        caption: "Security in LUME: two-step sign-in, limits by role, and a record of every export.",
      },
      { h2: "Why it matters more in India now" },
      {
        p: "The Digital Personal Data Protection Act makes a business answerable for the personal data it holds, whichever software it uses. Knowing exactly where your leads are, who can open them and who took a copy is a good start. There's a plain guide: [the DPDP Act and your lead data](/guides/dpdp-act-lead-data).",
      },
    ],
    faq: [
      [
        "Where can LUME be hosted?",
        "On a Linux server in the country and with the provider you prefer. Many small teams use an ordinary virtual server that costs less each month than a dinner for two.",
      ],
      [
        "Who looks after the server?",
        "LUME's installation and updates are handled for you. The server account is in your name, so you always hold the keys.",
      ],
      [
        "Is my data used to train AI?",
        "LUME doesn't train anything on your leads. When LUME AI is on, conversations go to an AI provider's business service only for the LUME AI features you use, such as writing a reply or suggesting the next step.",
      ],
      [
        "What if I stop using LUME?",
        "Your leads can be exported to a file, and the database stays on your server. There's no waiting for someone else to hand it over.",
      ],
    ],
    related: [
      "/uae",
      "/guides/dpdp-act-lead-data",
      "/lead-management-software",
      "/for/clinics",
      "/compare/privyr-alternative",
    ],
    demo: "See LUME, then decide where it lives.",
  },
  {
    kind: "product",
    path: "/tools/missed-lead-calculator",
    name: "Missed-lead calculator",
    title: "Missed-lead calculator: what slow replies cost",
    description:
      "Put in your leads a month, how many get a same-day reply and what a customer is worth. See what waiting costs your business. No sign-up, nothing is stored.",
    keyword: "missed-lead calculator",
    topic: "Missed-lead calculator",
    h1: "What do your unanswered leads cost?",
    lede: "Four dials, your own numbers. The sum happens in your browser and LUME keeps none of it.",
    published: UPDATED,
    updated: UPDATED,
    blocks: [
      { h2: "How the sum works" },
      {
        answer:
          "Missed-lead cost is the number of leads who didn't get a reply the same day, divided by how many of those people it takes to make one customer, multiplied by what a customer is worth. With 300 leads, 60 in 100 answered, one buyer in 10 and ₹25,000 a customer, it comes to ₹3,00,000 a month.",
      },
      {
        ol: [
          "**Leads left waiting** = leads a month × the share that didn't get a same-day reply.",
          "**Customers missed** = leads left waiting ÷ how many it takes to make one customer, rounded down.",
          "**Cost a month** = customers missed × what one customer is worth.",
        ],
      },
      { h2: "How to find your real numbers" },
      {
        ul: [
          "**Leads a month:** count new chats, form entries and calls for the last 30 days. Most people guess low.",
          "**Same-day replies:** open the last 30 enquiries and check the time of your first answer. It's uncomfortable and takes ten minutes.",
          "**One in how many buys:** of the last 50 people you did answer quickly, how many paid? Use a lower rate for the ones who waited, to be fair.",
          "**What a customer is worth:** the first purchase alone, unless most people come back.",
        ],
      },
      { h2: "What the number is, and isn't" },
      {
        p: "It's an estimate from what you put in, not a promise. Some people who waited would never have bought, and some came back by themselves. It's still useful, because it turns “reply faster” into an amount you can compare with the cost of fixing it.",
      },
      { h2: "Three ways to make it smaller this week" },
      {
        ol: [
          "Give one person the job of first replies each day, by name.",
          "Write down the next message's date before you close any chat. There's [a routine for it](/guides/how-to-manage-whatsapp-leads).",
          "Keep five ready-made replies to your commonest questions. You can [copy these](/guides/whatsapp-follow-up-messages).",
        ],
      },
    ],
    faq: [
      [
        "How accurate is a missed-lead calculator?",
        "It's as good as the four numbers you put in. The missed-lead calculator multiplies your own figures and nothing else, so treat the answer as a size, not a forecast. Run it twice, once with your hopeful numbers and once with your worst month.",
      ],
      [
        "Does LUME see the numbers I put in?",
        "No. The sum is done on your own device and isn't sent or saved. LUME does count visits to this page, as its privacy policy explains.",
      ],
      [
        "What's a good same-day reply rate?",
        "Aim for every lead, because each one wrote to you first. If you're below 80 in 100, replies are worth fixing before you spend more on ads.",
      ],
      [
        "Why does waiting a day matter so much?",
        "Most people ask more than one business. While they wait for you, somebody else is answering. There's [research on it](/guides/how-fast-to-reply-to-a-lead), with its limits explained.",
      ],
    ],
    related: [
      "/guides/how-fast-to-reply-to-a-lead",
      "/guides/how-to-manage-whatsapp-leads",
      "/whatsapp-lead-management",
    ],
    demo: "Make that number smaller.",
  },
  {
    kind: "product",
    path: "/tools/whatsapp-link-generator",
    name: "WhatsApp link and QR maker",
    title: "WhatsApp link generator with QR code, free",
    description:
      "Make a wa.me link that opens a chat with your business, with the message already typed, and a QR code to print. Free, no sign-up, and your number stays with you.",
    keyword: "WhatsApp link generator",
    topic: "WhatsApp link generator, with a QR code",
    h1: "A WhatsApp link people can tap. Or scan.",
    lede: "Type your number, write the first message for your customer, and copy the link or save the QR code. It's made in your browser, so LUME never sees your number.",
    published: "2026-12-13",
    updated: "2026-12-13",
    blocks: [
      { h2: "What is a WhatsApp link?" },
      {
        answer:
          "A WhatsApp link is a web address, wa.me followed by your full number, that opens a chat with you. The person doesn't have to save your number first. You can add a message that's already typed when the chat opens, so all they do is press send.",
      },
      { h2: "How to write the link yourself" },
      {
        ol: [
          "Start with **https://wa.me/**",
          "Add your number with its country code and nothing else: no plus, no zeros in front, no spaces. An Indian number looks like **919876543210**.",
          "For a ready message, add **?text=** and the words, with each space written as **%20**.",
        ],
      },
      { p: "The maker above does the fiddly part, including emoji, line breaks and Indian languages." },
      { h2: "Where to put it" },
      {
        table: {
          head: ["Place", "A first message that helps you"],
          rows: [
            ["Instagram bio", "Hi! I found you on Instagram and I have a question."],
            ["Website button", "Hi! I was looking at [page] and I'd like to know more."],
            ["Google Business Profile", "Hi! I found you on Google. Are you open today?"],
            ["Counter or shop window, as a QR code", "Hi! I'm at your shop and I'd like the price list."],
            ["Visiting card", "Hi! I have your card. Could you send me the details?"],
            ["Brochure or hoarding", "Hi! I saw your board at [place]."],
          ],
        },
      },
      {
        p: "Use a different first message in each place. When somebody writes, the words tell you where they came from, and after a month you'll know which place brings people who buy.",
      },
      { h2: "Before you print the QR code" },
      {
        ul: [
          "**Scan it with two phones**, an Android and an iPhone, from the distance people will stand.",
          "**Keep the white edge.** Scanners need it to find the code.",
          "**Keep the message short.** Every extra word adds squares, and small squares are hard to scan.",
          "**Print it at least 2 cm wide** on a card, and much larger on a wall.",
          "**Say what it does.** “Scan for prices on WhatsApp” gives people a reason. A bare code doesn't.",
        ],
      },
      { h2: "Then somebody has to answer" },
      {
        p: "A link makes it easy to write to you, so more people will. Decide who replies and how soon, keep [a few ready replies](/guides/whatsapp-follow-up-messages), and write down when you'll follow up. If that's becoming a job of its own, it's the part [LUME does](/whatsapp-lead-management).",
      },
    ],
    faq: [
      [
        "Is this WhatsApp link generator free?",
        "Yes, with no sign-up, no limit and no LUME name on your QR code. The WhatsApp link generator works in your browser and makes a standard wa.me link, so your links and QR codes keep working even if you never come back here.",
      ],
      [
        "Does the link or QR code expire?",
        "No. It's your number written as a link, and no service sits in the middle that could switch it off. It works as long as your number is on WhatsApp. If you change your number, make a new one.",
      ],
      [
        "Does LUME keep my number or my message?",
        "No. The link and the code are made on your own device, and what you type isn't sent or saved. LUME does count visits and button presses on this page, as its privacy policy explains.",
      ],
      [
        "Can I see how many people used my link?",
        "Not from the link itself, because WhatsApp doesn't count them for you. A different first message for each place is the simplest way to tell them apart.",
      ],
      [
        "Does it work with WhatsApp Business?",
        "Yes. It works the same way for WhatsApp, the WhatsApp Business app and a number on the WhatsApp Business Platform.",
      ],
    ],
    related: [
      "/guides/whatsapp-follow-up-messages",
      "/guides/how-to-manage-whatsapp-leads",
      "/guides/whatsapp-business-multiple-users",
      "/tools/missed-lead-calculator",
    ],
    demo: "Now be ready for the messages.",
    sources: [
      {
        label: "WhatsApp Help Center: how to use click to chat",
        url: "https://faq.whatsapp.com/general/chats/how-to-use-click-to-chat",
      },
    ],
  },
  ...moreProducts,
  ...nextProducts,
];
