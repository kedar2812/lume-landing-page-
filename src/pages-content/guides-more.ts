import type { Article } from "./types";

const UPDATED = "2026-12-13";

/** The second half of the guides (see guides.ts). */
export const moreGuides: Article[] = [
  {
    kind: "guide",
    path: "/guides/whatsapp-business-app-vs-api",
    name: "WhatsApp Business app or API",
    title: "WhatsApp Business app vs API: which to use",
    description:
      "WhatsApp Business app or the API (Business Platform)? Cost, users, the 24-hour rule and automation compared for small teams, with a simple way to decide.",
    keyword: "WhatsApp Business app vs API",
    h1: "WhatsApp Business app vs API: which does a small team need?",
    lede: "The app is free and made for a person. The API, now called the WhatsApp Business Platform, is made for software. Most small teams start with one and reach for the other sooner than they expected.",
    published: UPDATED,
    updated: UPDATED,
    blocks: [
      { h2: "What's the difference between the WhatsApp Business app and the API?" },
      {
        answer:
          "The WhatsApp Business app is a free phone app for one person or a few linked devices. The WhatsApp Business API has no screen of its own: it connects your number to a tool where a team can share chats, automate replies and keep records. Meta charges for some API messages, and nothing for ordinary chats in the app.",
      },
      { h2: "Side by side" },
      {
        table: {
          head: ["", "Business app", "Business Platform (API)"],
          rows: [
            ["Cost", "Free", "Meta charges for some messages, and the tool has its own price"],
            [
              "People",
              "1 phone and up to 4 linked devices",
              "As many as your tool allows, each with a sign-in",
            ],
            ["Who replied", "Not recorded", "Recorded by the tool"],
            ["Automation", "Greeting, away message, quick replies", "Whatever your tool offers, AI included"],
            [
              "Writing first, or after a long silence",
              "Any time, by hand",
              "With a template Meta approved, once 24 hours have passed since they last wrote",
            ],
            [
              "Many people at once",
              "Broadcast lists, to people who saved your number",
              "Approved templates, with limits that grow",
            ],
            ["Groups", "Yes", "Not through most tools"],
          ],
        },
      },
      { h2: "The 24-hour rule, in plain words" },
      {
        p: "On the API, when a customer messages you, a 24-hour window opens and you can reply freely. Each new message from them starts it again. After it closes, you can only send a template that Meta has approved in advance. It sounds strict, and it's a good nudge: answer the same day and you'll rarely meet it. [Meta explains it here](https://developers.facebook.com/docs/whatsapp/cloud-api/guides/send-messages).",
      },
      { h2: "What Meta charges for on the API" },
      {
        ul: [
          "Since July 2025, Meta charges per message sent, and the rate depends on the kind of message and the country.",
          "**Marketing** templates cost the most. **Utility** templates, such as a booking confirmation, cost much less.",
          "**Replies inside the 24-hour window** were free for a while. From 1 October 2026 they're charged again after the first 1,000 a month on each number.",
        ],
      },
      {
        p: "Rates change, so look at [Meta's pricing page](https://developers.facebook.com/docs/whatsapp/pricing) before you work out a budget. Ask any tool whether it adds its own charge to each message. LUME doesn't.",
      },
      { h2: "A simple way to decide" },
      {
        ol: [
          "**One person, under 20 new chats a month:** stay on the app.",
          "**Two or three people in one room:** the app with linked devices, and [a few good habits](/guides/whatsapp-business-multiple-users).",
          "**People in different places, or anyone asking “who replied to this?”:** it's time for a tool on the API.",
          "**You want AI to talk to some of your leads:** you need the API.",
          "**You can't give up WhatsApp on your phone:** use both, with [coexistence](/guides/whatsapp-coexistence).",
        ],
      },
      { h2: "Do you have to choose on day one?" },
      {
        p: "Not with LUME. You can begin with your own WhatsApp: LUME opens it with the message written and keeps the lead, the stage and the follow-up. When you're ready for replies and LUME AI inside LUME, connect the number. See [how it works](/whatsapp-lead-management).",
      },
    ],
    faq: [
      [
        "WhatsApp Business app vs API: which one costs less?",
        "The app. It's free, and you pay with your own time. With the API, Meta charges for the messages you start and, past a monthly allowance, for replies, and most businesses also pay for the tool that sits on top. Compare the two on hours saved, not only on rupees.",
      ],
      [
        "Is the WhatsApp Business API free?",
        "No. Meta charges for certain messages, and the tool you use to reach the API has its own price. The WhatsApp Business app stays free.",
      ],
      [
        "Can I use the WhatsApp Business API without a developer?",
        "Yes. Use a tool that's already connected to it. You sign in with your Meta account, confirm your number, and the tool does the rest.",
      ],
      [
        "Can I go back to the app after using the API?",
        "Yes. If you connected through coexistence you never left it. Otherwise the number has to be removed from the API first, and then it can be registered in the app again.",
      ],
      [
        "Do I need a green tick?",
        "No. Verification isn't required to use the app or the API. It adds a badge to your name, and Meta decides who gets it.",
      ],
    ],
    related: [
      "/guides/whatsapp-coexistence",
      "/whatsapp-crm",
      "/compare/aisensy-alternative",
      "/for/salons-and-spas",
    ],
    sources: [
      {
        label: "Meta for Developers: WhatsApp pricing",
        url: "https://developers.facebook.com/docs/whatsapp/pricing",
      },
      {
        label: "Meta for Developers: sending messages and the 24-hour window",
        url: "https://developers.facebook.com/docs/whatsapp/cloud-api/guides/send-messages",
      },
      { label: "WhatsApp Help Centre: linked devices", url: "https://faq.whatsapp.com/647349420360876" },
    ],
    demo: "Start with your own WhatsApp.",
  },
  {
    kind: "guide",
    path: "/guides/how-fast-to-reply-to-a-lead",
    name: "How fast to reply to a lead",
    title: "Lead response time: what the research says",
    description:
      "How quickly should you answer a new enquiry? What the best-known research found, where it falls short for WhatsApp, and how to be faster with the team you have.",
    keyword: "lead response time",
    h1: "Lead response time: how fast should you reply?",
    lede: "Everyone says “within five minutes”. Here's where that comes from, what the research can and can't tell you, and what a team of three can really do about it.",
    published: UPDATED,
    updated: UPDATED,
    blocks: [
      { h2: "How quickly should you respond to a lead?" },
      {
        answer:
          "Aim to answer a new enquiry within the hour while you're open, and first thing next morning otherwise. Research on web enquiries found that companies replying within an hour were far more likely to have a real conversation than those who waited. On WhatsApp, people expect a reply sooner still.",
      },
      { h2: "What the research found" },
      {
        p: "The most quoted source is a 2011 article in Harvard Business Review, [The Short Life of Online Sales Leads](https://hbr.org/2011/03/the-short-life-of-online-sales-leads), by James Oldroyd, Kristina McElheran and David Elkington. Its authors sent test enquiries to 2,241 US companies and timed the answers.",
      },
      {
        ul: [
          "About 37% answered within an hour.",
          "About 23% never answered at all.",
          "Among those who answered within 30 days, the average took 42 hours.",
          "In a separate set of sales records, companies that tried to reach a lead within an hour were nearly seven times as likely to have a meaningful conversation with a decision-maker as those who tried an hour later.",
        ],
      },
      { h2: "How far to trust it" },
      {
        p: "It's old, it's American, and it's about companies phoning people who had filled in a web form. One of its authors ran a company selling sales software, which is worth knowing. Nobody has published the same study for a clinic in Pune answering on WhatsApp.",
      },
      {
        p: "The direction still makes sense, and you can test it yourself: take your last 50 enquiries, split them into those answered within an hour and those answered later, and count the customers in each pile. Your own numbers beat anyone's study.",
      },
      { h2: "Why speed works" },
      {
        ul: [
          "**They're still thinking about it.** An hour ago it was the thing on their mind.",
          "**They asked others too.** The first useful answer sets the standard for the rest.",
          "**It says something about you.** If you take two days to answer a question, what will the work be like?",
        ],
      },
      { h2: "How a small team gets faster" },
      {
        ol: [
          "**Name one person for first replies,** by day or by shift. Shared responsibility is slow responsibility.",
          "**Prepare five answers.** Price, timing, location, what's included, how to book. Most first messages are one of these. [Here are some to copy](/guides/whatsapp-follow-up-messages).",
          "**Answer first, finish later.** “Got it, I'll send the plan by 4” counts, if you send it by 4.",
          "**Bring every source to one place,** so nobody has to check four inboxes.",
          "**Cover the evening.** A lot of enquiries arrive after work. Decide who looks at 9 pm.",
        ],
      },
      { h2: "Fast, and then what?" },
      {
        p: "Speed gets you the conversation. It doesn't finish the sale. Most people need several messages over days or weeks, and that's where enquiries are usually dropped. Reply quickly, then [set the next date before you close the chat](/guides/how-to-manage-whatsapp-leads).",
      },
      {
        p: "In LUME, new leads show up on Today, you can hand a batch of them to LUME AI to write to inside your hours and rules, and you can see how long people wait on average, by source and by person. To put a number on it, try [the missed-lead calculator](/tools/missed-lead-calculator).",
      },
    ],
    faq: [
      [
        "Is the five-minute rule for leads true?",
        "It comes from studies of phone calls to web leads in the US, some of them by companies selling sales software. Faster is better, but the hour matters more than the exact minute for most small businesses.",
      ],
      [
        "What's a good lead response time for a small business?",
        "Within an hour during opening hours, and before 10 am for anything that came overnight. If you're there now, work on follow-up next.",
      ],
      [
        "Does an automatic reply count?",
        "“Thanks for your message” buys a little patience. An answer to the actual question counts for much more, whether a person or an assistant gives it.",
      ],
      [
        "How do I measure response time on WhatsApp?",
        "By hand: take the last 30 enquiries and note the time of their first message and of your first answer. A tool like LUME records it for every lead.",
      ],
    ],
    related: [
      "/tools/missed-lead-calculator",
      "/guides/how-to-manage-whatsapp-leads",
      "/for/coaches-and-nutritionists",
      "/lead-management-software",
    ],
    sources: [
      {
        label: "Harvard Business Review, March 2011: The Short Life of Online Sales Leads",
        url: "https://hbr.org/2011/03/the-short-life-of-online-sales-leads",
      },
      {
        label: "Brigham Young University: the article's record",
        url: "https://scholarsarchive.byu.edu/facpub/9711",
      },
    ],
    demo: "See how fast you answer today.",
  },
  {
    kind: "guide",
    path: "/guides/google-sheets-lead-tracker",
    name: "A lead tracker in Google Sheets",
    title: "Lead tracker template: Google Sheets and Excel",
    description:
      "A free lead tracker template for Excel and Google Sheets: 11 columns that matter, formulas that show who's late today, and a count of which source brings buyers.",
    keyword: "lead tracker",
    h1: "A free lead tracker template that really gets used",
    lede: "Many lead sheets are abandoned because they have 25 columns and no reminder. This one has eleven, and tells you each morning who to write to.",
    published: UPDATED,
    updated: UPDATED,
    blocks: [
      { h2: "What should a lead tracker have?" },
      {
        answer:
          "A lead tracker needs a name, a phone number, the source, what they want, a stage, an owner, the last contact date and the next follow-up date. The next follow-up date matters most: sort by it every morning and the sheet becomes a to-do list instead of a record of people you forgot.",
      },
      {
        files: [
          {
            file: "/templates/lead-tracker.xlsx",
            name: "Free lead tracker template",
            about:
              "Excel and Google Sheets. The eleven columns, the formulas, the colours and a weekly count.",
          },
        ],
      },
      {
        p: "To use it in Google Sheets, upload the file to Google Drive, open it, and choose **File**, then **Save as Google Sheets**. No sign-up is needed. If you'd rather build it yourself, the rest of this page shows how.",
      },
      { h2: "The eleven columns" },
      {
        table: {
          head: ["Column", "Name", "What goes in it"],
          rows: [
            ["A", "Added on", "The day they first wrote"],
            ["B", "Name", "As they gave it"],
            ["C", "Phone", "With the country code, as plain text"],
            ["D", "Source", "Pick from a list: Instagram, Website, Referral, Ad, Walk-in"],
            ["E", "Wants", "In their words, one line"],
            ["F", "Stage", "Pick from a list: New, Talking, Price sent, Visit booked, Won, Lost"],
            ["G", "Owner", "One name. Never two"],
            ["H", "Last contact", "Update it each time"],
            ["I", "Next follow-up", "Never empty while the lead is open"],
            ["J", "Worth", "Your best guess in rupees"],
            ["K", "Status", "A formula. See below"],
          ],
        },
      },
      { h2: "The formula that makes it work" },
      {
        p: "Put this in **K2** and drag it down. It says what each row needs today.",
      },
      {
        messages: [
          {
            when: "K2: what to do with this lead",
            text: '=IF(B2="","",IF(OR(F2="Won",F2="Lost"),"Closed",IF(I2="","SET A DATE",IF(I2<TODAY(),"LATE, days: "&(TODAY()-I2),IF(I2=TODAY(),"TODAY","Days to go: "&(I2-TODAY()))))))',
          },
          {
            when: "In a spare cell: how many are late right now",
            text: '=COUNTIFS(I2:I,"<"&TODAY(),I2:I,"<>",F2:F,"<>Won",F2:F,"<>Lost")',
          },
          {
            when: "In a spare cell: customers by source (change the word)",
            text: '=COUNTIFS(D2:D,"Instagram",F2:F,"Won")&" of "&COUNTIF(D2:D,"Instagram")',
          },
        ],
      },
      { h2: "Make it hard to ignore" },
      {
        ol: [
          "Select column K, then **Format → Conditional formatting**. Text contains “LATE”: red. Text is exactly “TODAY”: blue. Text is exactly “SET A DATE”: amber.",
          "Select columns D, F and G, then **Insert → Dropdown**, so nobody types “insta” one day and “Instagram” the next.",
          "Create a filter view sorted by column I, oldest first. Name it **This morning**, and bookmark that link, not the sheet's.",
          "Freeze the first row, and colour it so nobody sorts it away.",
        ],
      },
      { h2: "The rule that keeps it alive" },
      {
        p: "Open **This morning** before you open WhatsApp. Work from the top until nothing is late or due. It takes fifteen minutes and it's the whole secret. The rest of the routine is in [how to manage WhatsApp leads](/guides/how-to-manage-whatsapp-leads).",
      },
      { h2: "Where a sheet stops helping" },
      {
        ul: [
          "**It doesn't speak up.** It's right only on the days somebody opens it.",
          "**It isn't where you talk.** Every message means copying a number into WhatsApp and typing back what they said.",
          "**It travels.** Anyone who can edit the sheet can make a copy of your whole customer list and take it with them.",
          "**It can't tell two people apart.** Two rows, two owners, one very confused customer.",
        ],
      },
      {
        p: "When that starts to hurt, bring the sheet with you. LUME imports a Google Sheet or a CSV, matches these columns to its own, finds the duplicates and fixes the phone numbers. See [lead management software](/lead-management-software).",
      },
    ],
    faq: [
      [
        "Is the lead tracker template free?",
        "Yes, with no sign-up. Download the Excel file, open it in Excel or Google Sheets, delete the example rows and start. Change the columns as you like, but keep the next follow-up date and the Status formula.",
      ],
      [
        "Can I use this lead tracker for real estate?",
        "Yes. Use Wants for the size, area and budget, rename the Visit booked stage to Site visit, and put the deal value in Worth. [The follow-up schedule for property leads](/guides/real-estate-lead-follow-up) goes well with it.",
      ],
      [
        "How do I stop Google Sheets changing phone numbers?",
        "Select the phone column and choose Format, Number, Plain text before you paste. Otherwise Sheets may drop the plus sign or turn a long number into something like 9.19E+11.",
      ],
      [
        "Can Google Sheets remind me to follow up?",
        "Not by itself. You can colour what's late, and with a script you could send yourself an email. Opening the sorted view each morning is simpler and more reliable.",
      ],
      [
        "Can leads from Meta ads go straight into this sheet?",
        "Yes, with a connector between your lead form and Google Sheets. Keep a separate tab for incoming rows, so the connector never disturbs the columns your team edits.",
      ],
      [
        "How many leads can a Google Sheet hold?",
        "Google's limit is [20 million cells](https://support.google.com/drive/answer/37603), far more than you'll need. A lead sheet gets hard to work from long before that.",
      ],
    ],
    related: [
      "/lead-management-software",
      "/guides/how-to-manage-whatsapp-leads",
      "/for/coaching-institutes",
      "/guides/dpdp-act-lead-data",
    ],
    sources: [
      { label: "Google Drive Help: file size limits", url: "https://support.google.com/drive/answer/37603" },
    ],
    demo: "Bring your sheet. See it in LUME.",
  },
  {
    kind: "guide",
    path: "/guides/dpdp-act-lead-data",
    name: "The DPDP Act and your lead data",
    title: "DPDP Act: lead data rules for small businesses",
    description:
      "What India's Digital Personal Data Protection Act means for a small business that collects leads: key dates, consent, safeguards, and a checklist to start with.",
    keyword: "DPDP Act",
    h1: "The DPDP Act and your lead data, in plain words",
    lede: "If you keep people's names and phone numbers for business, India's data protection law is about you, even if you're three people and a spreadsheet. Here's what it asks for, and what to tidy up first.",
    published: UPDATED,
    updated: UPDATED,
    blocks: [
      {
        note: "This is general information, not legal advice. Dates and details were read on 13 December 2026. For your own situation, ask a lawyer.",
      },
      { h2: "Does the DPDP Act apply to small businesses?" },
      {
        answer:
          "Yes. The Digital Personal Data Protection Act, 2023 covers any business that handles people's personal data in digital form in India, whatever its size. A name with a phone number is personal data. The main duties, including consent notices and security safeguards, start to apply about 18 months after the Rules of November 2025.",
      },
      { h2: "The dates" },
      {
        table: {
          head: ["When", "What starts"],
          rows: [
            ["August 2023", "The Act is passed"],
            [
              "November 2025",
              "The DPDP Rules are notified, and the parts setting up the Data Protection Board begin",
            ],
            ["About November 2026", "Rules for consent managers"],
            [
              "About May 2027",
              "The main duties: notices, consent, safeguards, telling people about a breach, deleting data",
            ],
          ],
          note: "From [the government's own explainer](https://pib.gov.in/PressReleasePage.aspx?PRID=2190655) and [SCC Online's summary of the Rules](https://www.scconline.com/blog/post/2025/12/26/digital-personal-data-protection-rules-2025-key-highlights/). Check the official notification for exact days.",
        },
      },
      { h2: "What it asks of you, without the legal words" },
      {
        ul: [
          "**Say why you're asking.** When someone gives you their number, tell them plainly what you'll use it for.",
          "**Use it for that, and nothing else.** A number given for a dental appointment isn't permission for festival offers.",
          "**Let people say stop,** as easily as they said yes.",
          "**Keep it safe.** Control who can open it, and keep a record of access.",
          "**Don't keep it forever.** Delete what you no longer need.",
          "**Own up quickly.** If data leaks, tell the people affected without delay, and the Board in detail within 72 hours.",
        ],
      },
      {
        p: "Penalties for serious failures are large, with the law naming amounts up to ₹250 crore. A small business that takes sensible care has little to fear from the headline number. One that can't say where its customer list is has more to think about.",
      },
      { h2: "Where lead data usually leaks" },
      {
        ul: [
          "A Google Sheet shared with “anyone with the link” two years ago.",
          "A past employee's phone, still full of customers' chats.",
          "An agency that still has your ad account's lead forms.",
          "Exports called “final_leads_new2.xlsx” in five people's downloads.",
        ],
      },
      { h2: "A one-afternoon checklist" },
      {
        ol: [
          "**List every place leads live.** Sheets, phones, inboxes, tools, notebooks. There are usually more than you think.",
          "**Remove access** for anyone who's left, and change links that are open to everyone.",
          "**Add one line to your forms:** “Your number is used only to answer this enquiry.” Then keep to it.",
          "**Honour stop.** Choose how you'll mark it, and make sure nobody messages that person again.",
          "**Decide how long you keep people who never bought.** A year is a fair start for many businesses. Delete the rest.",
          "**Choose who may export,** and write down when they do.",
          "**Ask your software vendors** where the data is stored, who can see it and how you'd get it back.",
        ],
      },
      { h2: "How LUME helps with the practical part" },
      {
        p: "LUME doesn't make a business compliant, and no software can. It does make several of these easier: the data sits on [your own server](/own-server), roles limit who sees what, every export is recorded, someone who says stop isn't messaged again, and a leaver's access ends in one step.",
      },
    ],
    faq: [
      [
        "Do I need consent to message someone who enquired?",
        "Someone who gives you their number to ask a question expects an answer to it. Using the same number for other marketing is a different purpose and needs its own clear yes. Keep a note of when and how they agreed.",
      ],
      [
        "Does the DPDP Act cover paper registers?",
        "It covers personal data collected digitally, or collected on paper and later put into digital form. A register nobody types up falls outside it, though it deserves the same care.",
      ],
      [
        "What if my CRM stores data outside India?",
        "The law allows transfers abroad except to countries the government restricts. You stay responsible for the data either way, so know where it is and who else can reach it.",
      ],
      [
        "What's the first thing to fix?",
        "Open links to spreadsheets, and the access of people who've left. Both take minutes, and they're the most common ways a small business's customer list gets out.",
      ],
    ],
    related: [
      "/own-server",
      "/guides/google-sheets-lead-tracker",
      "/for/clinics",
      "/lead-management-software",
    ],
    sources: [
      {
        label: "Press Information Bureau: the DPDP Rules, 2025 explained",
        url: "https://pib.gov.in/PressReleasePage.aspx?PRID=2190655",
      },
      {
        label: "SCC Online: key highlights of the Rules",
        url: "https://www.scconline.com/blog/post/2025/12/26/digital-personal-data-protection-rules-2025-key-highlights/",
      },
    ],
    demo: "See who can see what, in LUME.",
  },
];
