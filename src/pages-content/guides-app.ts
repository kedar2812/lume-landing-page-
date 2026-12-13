import type { Article } from "./types";

const UPDATED = "2026-12-13";

/** The WhatsApp Business app's own tools, one search each: what they do, how to set them up, words to copy. */
export const appGuides: Article[] = [
  {
    kind: "guide",
    path: "/guides/whatsapp-business-quick-replies",
    name: "WhatsApp Business quick replies",
    title: "WhatsApp Business quick replies: setup and 20 ideas",
    description:
      "How to set up WhatsApp Business quick replies, the 50 you're allowed, shortcuts that save typing, and 20 replies to copy for prices, timings and booking.",
    keyword: "WhatsApp Business quick replies",
    h1: "WhatsApp Business quick replies: answer the same question in two taps",
    lede: "Most of a day's messages ask one of five things. Save the answer once, give it a shortcut, and the next person who asks gets it in two taps, written properly.",
    published: UPDATED,
    updated: UPDATED,
    blocks: [
      { h2: "How do you set up quick replies on WhatsApp Business?" },
      {
        answer:
          "In the WhatsApp Business app, open Tools, then Quick replies, and tap the plus. Write the message, give it a shortcut such as /price, and tap Save. In any chat, type / and pick it from the list. You can store up to 50, and on a phone a quick reply can include a photo or a video.",
      },
      { h2: "What WhatsApp Business quick replies can and can't do" },
      {
        table: {
          head: ["", "What WhatsApp says"],
          rows: [
            ["How many", "Up to 50 saved quick replies"],
            ["Photos and videos", "Yes, on a phone. Not on WhatsApp Web or Desktop"],
            ["Ready-made ones", "Your hours, address and profile, made from your business profile"],
            ["Sending", "Picked by you in a chat. A quick reply never goes out by itself"],
            ["Deleted by mistake", "Gone for good, so keep a copy of the important ones"],
          ],
          note: "From WhatsApp's Help Center, read on 13 December 2026.",
        },
      },
      { h2: "Shortcuts that are easy to remember" },
      {
        p: "A shortcut is the word you type after the slash. Keep them short, lower case and obvious, so anyone on the team guesses them: **/price**, **/where**, **/time**, **/book**, **/pay**, **/thanks**.",
      },
      { h2: "20 quick replies to copy" },
      {
        messages: [
          {
            when: "/price",
            text: "The [service] is [amount], and that includes [what's included]. Would you like to book a time?",
          },
          {
            when: "/price2 (when it depends)",
            text: "It depends on [what it depends on]. Could you tell me [one detail]? Then I'll send you the exact price.",
          },
          { when: "/where", text: "[Business] is at [address], near [landmark]. Here's the map: [link]" },
          {
            when: "/time",
            text: "Open [days] from [time] to [time], and closed on [day].",
          },
          {
            when: "/book",
            text: "Here's the booking link: [link]. Pick any free time, and you'll get a confirmation here.",
          },
          { when: "/slots", text: "This week I can do [day] at [time] or [day] at [time]. Which suits you?" },
          {
            when: "/pay",
            text: "You can pay by UPI to [UPI id], or by card at the counter. Please send a screenshot once it's done.",
          },
          {
            when: "/received",
            text: "Payment received, thank you! Your booking for [day] at [time] is confirmed.",
          },
          {
            when: "/brochure",
            text: "Here's our brochure with every package and price. Tell me which one catches your eye.",
          },
          {
            when: "/reminder",
            text: "A reminder: see you tomorrow at [time] at [address]. Reply here if anything changes.",
          },
          {
            when: "/late",
            text: "Sorry for the late reply, it's been a busy day. To answer your question: [answer].",
          },
          { when: "/call", text: "It's easier on a call. When could I ring you for five minutes today?" },
          {
            when: "/missed",
            text: "I tried calling you just now. Whenever you're free, reply here and I'll call back.",
          },
          {
            when: "/later",
            text: "Of course, take your time. Shall I write to you on [day]?",
          },
          {
            when: "/thanks",
            text: "Thank you for choosing [business]! If you have a moment, a review helps a lot: [link]",
          },
          {
            when: "/review",
            text: "How did it go? A short review here would mean a lot: [link]",
          },
          {
            when: "/docs",
            text: "To go ahead, please send [documents]. A clear photo of each, here, is perfect.",
          },
          {
            when: "/team",
            text: "[Name] looks after this and will reply by [time]. I've passed on everything you wrote.",
          },
          {
            when: "/closed",
            text: "Closed today, back on [day] at [time]. Your message is saved, and it's the first one answered.",
          },
          {
            when: "/stop",
            text: "Understood, no more messages. If you ever need anything again, just write here.",
          },
        ],
      },
      { h2: "Make them sound like a person" },
      {
        ul: [
          "**Change one thing before you send.** Their name, the day they asked about, or the detail they mentioned.",
          "**Keep a question at the end.** A reply that asks something gets an answer back.",
          "**Never send a price that's out of date.** When you change a price, change the quick reply the same day.",
          "**Leave health, legal and money advice out.** Say who will answer, and when.",
        ],
      },
      { h2: "When quick replies aren't enough" },
      {
        p: "Quick replies save typing. They don't remember who's waiting for an answer, or when to write again. For that, put a date on every open conversation, as in [how to manage WhatsApp leads](/guides/how-to-manage-whatsapp-leads). With several people on one number, a [lead list with WhatsApp inside](/whatsapp-lead-management) keeps your saved replies, called templates in LUME, for the whole team, filled in with each lead's name.",
      },
    ],
    faq: [
      [
        "How many quick replies can I save on WhatsApp Business?",
        "Up to 50. Most businesses use ten or fewer every day, so keep the list short enough to remember the shortcuts.",
      ],
      [
        "Why can't I see my WhatsApp Business quick replies on WhatsApp Web?",
        "Quick replies with a photo or a video can't be used on WhatsApp Web or Desktop. Text quick replies work there too: type / in the chat.",
      ],
      [
        "Can quick replies be sent automatically?",
        "No. You pick a quick reply in a chat and send it. For an automatic message, use the greeting or away message: [24 to copy are here](/guides/whatsapp-auto-reply-messages).",
      ],
      [
        "Do quick replies work on normal WhatsApp?",
        "No. They're part of the free WhatsApp Business app, along with greetings, away messages and labels.",
      ],
    ],
    related: [
      "/guides/whatsapp-auto-reply-messages",
      "/guides/whatsapp-business-labels",
      "/guides/whatsapp-business-app-setup",
      "/guides/whatsapp-follow-up-messages",
    ],
    sources: [
      { label: "WhatsApp Help Center: quick replies", url: "https://faq.whatsapp.com/1791149784551042" },
    ],
    demo: "Saved replies for the whole team, in LUME.",
  },
  {
    kind: "guide",
    path: "/guides/whatsapp-business-labels",
    name: "WhatsApp Business labels",
    title: "WhatsApp Business labels: a simple sales system",
    description:
      "WhatsApp Business labels (now called lists) show which chats are new, waiting, booked or paid: the 20-label limit, six to start with, and a daily routine.",
    keyword: "WhatsApp Business labels",
    h1: "WhatsApp Business labels: six that show where every sale stands",
    lede: "Labels turn a long list of chats into a short list of decisions. WhatsApp is renaming them lists as it rolls out a change, but they work the same way. Here's a set that a busy team keeps up.",
    published: UPDATED,
    updated: UPDATED,
    blocks: [
      { h2: "How do labels work on WhatsApp Business?" },
      {
        answer:
          "A label is a coloured tag you put on a chat, such as New or Paid. In the WhatsApp Business app you can make up to 20, put more than one on a chat, and open a label to see only its chats. WhatsApp is gradually renaming labels as lists; they're found under Tools.",
      },
      { h2: "How to make a label and put it on a chat" },
      {
        ol: [
          "Open **Tools**, then **Lists** (or **Labels** on an older app), then **Add new list**.",
          "Type the name and tap **Create**. Pick a colour that means something, such as red for waiting.",
          "In a chat, open the menu and choose **Add to list**, then pick the label.",
          "To see every chat with that label, open **Tools**, then **Lists**, and tap it.",
        ],
      },
      { h2: "Six WhatsApp Business labels to start with" },
      {
        table: {
          head: ["Label", "Put it on a chat when", "Take it off when"],
          rows: [
            ["New", "Someone writes for the first time", "You've answered"],
            ["Waiting for them", "You've answered and it's their move", "They reply"],
            ["Follow up", "You promised to write again", "You've written"],
            ["Booked", "There's a visit, call or class with a date", "It has happened"],
            ["Paid", "They're a customer", "Never: it's your customer list"],
            ["Not now", "They said later", "The month they named comes round"],
          ],
        },
      },
      {
        note: "Twenty is the most you can have. Six used every day do more than twenty nobody keeps up.",
      },
      { h2: "A ten-minute routine that keeps labels honest" },
      {
        ol: [
          "**Morning:** open **Follow up** and write to everyone in it. Move each one on.",
          "**Every time you answer:** change the label in the same moment. Later never comes.",
          "**Evening:** open **New**. Anyone still in it waited all day.",
          "**Friday:** open **Not now** and write to the people whose month has arrived.",
        ],
      },
      { h2: "What labels can't tell you" },
      {
        ul: [
          "**When.** A Follow up label doesn't say which day, so Monday's promise and Friday's look the same.",
          "**Who.** With several people on one number, a label doesn't say whose chat it is.",
          "**How many bought.** There's no count of which source brought the people who paid.",
        ],
      },
      {
        p: "Write the date in the chat or in [a lead tracker](/guides/google-sheets-lead-tracker) for the first one. For all three, a [WhatsApp CRM](/whatsapp-crm) does it for you: in LUME each lead has a stage, an owner and a next date, and the day opens on who's due.",
      },
    ],
    faq: [
      [
        "How many labels can I have on WhatsApp Business?",
        "Up to 20. A chat can carry more than one, and they show stacked on it.",
      ],
      [
        "Why can't I find WhatsApp Business labels anymore?",
        "WhatsApp is renaming labels as lists, a few accounts at a time. Look under Tools, then Lists. Your labels and the chats in them stay the same.",
      ],
      [
        "Can a customer see my labels?",
        "No. Labels are only on your side of the chat. The customer never sees what you've called them.",
      ],
      [
        "Do WhatsApp Business labels work on WhatsApp Web?",
        "Yes. You can make labels, put them on chats and open them on the web and on a computer as well as on the phone.",
      ],
    ],
    related: [
      "/guides/whatsapp-business-quick-replies",
      "/guides/how-to-manage-whatsapp-leads",
      "/guides/whatsapp-business-app-setup",
      "/whatsapp-crm",
    ],
    sources: [{ label: "WhatsApp Help Center: labels", url: "https://faq.whatsapp.com/3398508707096369" }],
    demo: "Stages, owners and dates, in LUME.",
  },
  {
    kind: "guide",
    path: "/guides/calendly-whatsapp-reminders",
    name: "Calendly WhatsApp reminders",
    title: "Calendly WhatsApp reminders: what works in 2026",
    description:
      "Calendly sends reminders by email and text, not WhatsApp. Three ways to remind people on WhatsApp before a booked call, and four reminders to copy.",
    keyword: "Calendly WhatsApp",
    h1: "Calendly WhatsApp reminders: what Calendly sends, and what it leaves to you",
    lede: "People book on Calendly and then forget, because the reminder went to an inbox they never open. In India and the UAE the message they read is on WhatsApp. Here's how to get it there.",
    published: UPDATED,
    updated: UPDATED,
    blocks: [
      { h2: "Can Calendly send reminders on WhatsApp?" },
      {
        answer:
          "Not by itself. Calendly's help pages describe reminders by email and by text message (SMS), and nothing on WhatsApp. To remind people on WhatsApp, ask for their number when they book, then send the reminder from your WhatsApp Business number yourself, through an add-on, or from a CRM that receives your Calendly bookings.",
      },
      { h2: "What Calendly's text reminders do" },
      {
        table: {
          head: ["", "What Calendly says"],
          rows: [
            ["Plans", "Paid plans only, and not during the free trial"],
            ["Length", "Up to 180 characters a message"],
            ["Sent from", "A US number chosen by Calendly, which you can't change"],
            ["Replies", "Not delivered to you, and nobody reads them"],
            [
              "The invitee's number",
              "Optional: they must choose to get texts, so you can't make it required",
            ],
            [
              "India and the UAE",
              "On the list of countries, though some carriers outside the US block these texts",
            ],
          ],
          note: "From Calendly's Help Center, read on 13 December 2026.",
        },
      },
      {
        p: "A text from an unknown US number, that can't be answered, is easy to ignore. That's the gap a Calendly WhatsApp reminder fills: it comes from the business they wrote to, and they can reply “running late” in the same chat.",
      },
      { h2: "Three ways to send a Calendly WhatsApp reminder" },
      {
        ol: [
          "**By hand, from WhatsApp Business.** Add a booking question such as “Your WhatsApp number” to the event. Each morning, open the day's bookings and send a [quick reply](/guides/whatsapp-business-quick-replies) to each person. Free, and fine for a few calls a day.",
          "**With an add-on.** Calendly's integrations and tools such as Zapier can pass a booking to a WhatsApp sender. Use one that sends through WhatsApp's official Business Platform: a sender that runs a normal WhatsApp account by automation can get the number banned. Messages through the Platform are paid, as the [WhatsApp API pricing guide](/guides/whatsapp-business-api-pricing-india) shows.",
          "**From a CRM that receives the booking.** The booking lands on the lead, beside the chat that led to it, and the reminder is part of the follow-up. That's how LUME does it, below.",
        ],
      },
      { h2: "Four reminders to copy" },
      {
        messages: [
          {
            when: "When they book",
            text: "Hi [name], your call with [business] is booked for [day] at [time]. If anything changes, just reply here.",
          },
          {
            when: "A day before",
            text: "Hi [name], a reminder of your call tomorrow at [time]. Shall I keep the time, or would another suit you better?",
          },
          {
            when: "An hour before",
            text: "See you at [time], [name]. [Host] will call you on this number. Here's the link if it's a video call: [link]",
          },
          {
            when: "They didn't join",
            text: "Hi [name], [host] tried you at [time] and couldn't reach you. Would you like to pick a new time? [link]",
          },
        ],
      },
      {
        note: "Through WhatsApp's Business Platform, a message to someone who hasn't written in the last 24 hours must be a template that Meta has approved. Reminders like these usually count as utility messages.",
      },
      { h2: "How LUME handles Calendly bookings" },
      {
        ul: [
          "**The booking finds its lead.** With Calendly connected, a booking shows up on the lead it belongs to, or adds a new one, and moves it to your booking stage.",
          "**A reminder on someone's day.** That stage can give the lead's owner a WhatsApp reminder to send, with a template you've chosen, between one and 72 hours before the call. It appears on their Today at that time.",
          "**One tap, from your number.** The reminder goes from your connected WhatsApp Business number, so a reply lands in the same chat, on the lead.",
          "**One week for every meeting.** Calendly bookings, Google Calendar and the times LUME AI books sit together on LUME's calendar.",
        ],
      },
      {
        p: "Calendly and WhatsApp are both switched off in LUME until you turn them on, and LUME works without either. See how a [WhatsApp CRM](/whatsapp-crm) keeps the chat, the booking and the next date on one lead.",
      },
    ],
    faq: [
      [
        "Does Calendly have a WhatsApp integration?",
        "Calendly's own reminders are email and text message. WhatsApp reminders come from add-ons, from your own WhatsApp Business number, or from a CRM that receives Calendly bookings, such as LUME.",
      ],
      [
        "Can Calendly ask for a WhatsApp number when someone books?",
        "Yes. Add a booking question for the phone number, and say in its label that it's for WhatsApp. Calendly's own text reminders use a separate number that the invitee chooses to give.",
      ],
      [
        "Why do people miss Calendly bookings?",
        "Often the reminder never gets read: an email in a busy inbox, or a text from an unknown number. A short Calendly WhatsApp reminder from the business they already wrote to is more likely to be seen, and they can reply to move the time.",
      ],
      [
        "Is it allowed to send WhatsApp reminders automatically?",
        "Yes, through WhatsApp's official Business Platform, with an approved template and the person's agreement to hear from you. Tools that automate a normal WhatsApp account break WhatsApp's terms and put the number at risk.",
      ],
    ],
    related: [
      "/guides/whatsapp-business-quick-replies",
      "/guides/whatsapp-follow-up-messages",
      "/guides/whatsapp-business-api-pricing-india",
      "/whatsapp-crm",
    ],
    sources: [
      {
        label: "Calendly Help Center: sending text messages with Workflows",
        url: "https://calendly.com/help/how-to-send-text-messages-with-workflows",
      },
    ],
    demo: "See a Calendly booking land on the lead, in LUME.",
  },
];
