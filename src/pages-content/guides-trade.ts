import type { Article } from "./types";

const UPDATED = "2026-12-13";

/** Guides for one trade at a time: the same habits, in that trade's own words. */
export const tradeGuides: Article[] = [
  {
    kind: "guide",
    path: "/guides/admission-enquiry-follow-up",
    name: "Admission enquiries, followed up",
    title: "Admission enquiry follow-up: a 21-day plan",
    description:
      "A follow-up plan for coaching classes and institutes: what to send parents on day 0, 1, 3, 7, 14 and 21, ready-made messages, and five numbers worth tracking.",
    keyword: "admission enquiry follow-up",
    h1: "Admission enquiry follow-up, planned for 21 days",
    lede: "Parents rarely decide on the first call. They ask, compare, talk at home, and then choose the institute that stayed in touch without pestering. Here's a plan a team of two can keep up.",
    published: UPDATED,
    updated: UPDATED,
    blocks: [
      { h2: "How do you follow up on admission enquiries?" },
      {
        answer:
          "Answer the question the same day, invite the student to a demo class within three days, and write the morning after it. Then send one useful message a week until the batch starts: fees in parts, a past student's result, the last date. Stop when they decide, or ask you to.",
      },
      { h2: "Before you start: five things to ask every parent" },
      {
        p: "You can't follow up on “enquired about coaching”. These five answers make every later message feel personal.",
      },
      {
        ol: [
          "Which class is the student in, and which exam or subject?",
          "Are they studying anywhere now? What isn't working?",
          "Which days and times are possible?",
          "Who decides: the student, the parents, or both?",
          "When would they like to start?",
        ],
      },
      { h2: "The 21 days" },
      {
        table: {
          head: ["Day", "What happens", "Who does it"],
          rows: [
            [
              "0",
              "Answer fees and timings. Ask the five questions. Offer a demo class",
              "Whoever is on enquiries today",
            ],
            [
              "1",
              "Send the batch timetable and the teacher's introduction",
              "The counsellor who owns the enquiry",
            ],
            ["2 or 3", "Demo class. Greet the student by name", "Front desk and teacher"],
            ["The morning after", "Ask how it went, before anything about fees", "The counsellor"],
            ["7", "Answer what's holding them back. Explain paying in parts", "The counsellor"],
            [
              "14",
              "Something real: a student's work, a result, a short video of the class",
              "The counsellor",
            ],
            [
              "21",
              "The start date, the seats left if it's true, and an easy way to say no",
              "The counsellor",
            ],
          ],
        },
      },
      { h2: "Messages to copy" },
      {
        messages: [
          {
            when: "Day 0: the first answer",
            text: "Namaste [parent's name], thank you for asking about [course]. The fee is [amount] for [period], and it can be paid in [number] parts. Which class is [student] in now?",
          },
          {
            when: "Day 1: an invitation",
            text: "Hello [parent's name], [teacher] teaches [subject] on [days] at [time]. Would [student] like to sit in on [day]? There's no charge and nothing to bring but a notebook.",
          },
          {
            when: "The evening before the demo class",
            text: "Looking forward to meeting [student] tomorrow at [time], at [address]. Please ask for [name] at the desk. If plans change, just reply here.",
          },
          {
            when: "The morning after the demo class",
            text: "Good morning [parent's name]. How did [student] find the class yesterday? [Teacher] mentioned [one true, specific thing]. I'm happy to answer anything.",
          },
          {
            when: "Day 7: when fees are the worry",
            text: "Hello [parent's name], many families start with the first part of [amount] and pay the rest by [month]. Would that help? I can hold [student]'s place till [date].",
          },
          {
            when: "Day 14: something to show",
            text: "Hello [parent's name], this is a short video from this week's [subject] class, so you can see how [teacher] explains a problem. How is [student] getting on?",
          },
          {
            when: "Day 21: a kind last message",
            text: "Hello [parent's name], the [batch] starts on [date]. Shall I keep a place for [student], or close this for now? Either is fine. I wish [student] the very best.",
          },
        ],
      },
      { h2: "Two things that lose good enquiries" },
      {
        ul: [
          "**Nobody writes after the demo class.** The teacher thinks the desk will, the desk thinks the teacher has. Put one name on it before the class begins.",
          "**Every message is about fees.** If three messages in a row mention money, you sound worried about yours. Make the second and third about the student.",
        ],
      },
      { h2: "Five numbers worth writing down each week" },
      {
        ol: [
          "New enquiries, by where they came from",
          "How many were answered the same day",
          "How many came to a demo class",
          "How many of those enrolled",
          "How many open enquiries have no next date",
        ],
      },
      {
        p: "The last one is the one to bring to zero. If you keep this in a sheet, start from [this lead tracker](/guides/google-sheets-lead-tracker). If three counsellors share the list, see how [LUME works for coaching institutes](/for/coaching-institutes).",
      },
    ],
    faq: [
      [
        "How many times should you follow up an admission enquiry?",
        "Six times over three weeks is enough for most courses: the same day, then days 1, 3, 7, 14 and 21. A good admission enquiry follow-up brings something new each time, such as a demo class, a timetable or a fee date, and stops the moment a family says no.",
      ],
      [
        "How many times should you follow up with a parent?",
        "Five to seven useful messages over three weeks is reasonable when they asked first. Space them out, and stop the moment they say they've decided.",
      ],
      [
        "Should I call or send a WhatsApp message?",
        "Message first and offer a call. Many parents are at work and can read a message but can't talk. Calls work best for counselling, at a time they chose.",
      ],
      [
        "What should I say when a parent asks for a discount?",
        "Say what's included, offer to split the payment, and be clear about any scholarship and its rules. If you give one family a different fee, be ready for the next family to know about it.",
      ],
      [
        "When should follow-up start for next year's batch?",
        "Write to this year's enquiries who didn't join about two months before the next batch. They already know you, and some will have tried somewhere else.",
      ],
    ],
    related: [
      "/for/coaching-institutes",
      "/guides/whatsapp-follow-up-messages",
      "/guides/google-sheets-lead-tracker",
      "/tools/missed-lead-calculator",
    ],
    demo: "See LUME on your admission enquiries.",
  },
  {
    kind: "guide",
    path: "/guides/whatsapp-replies-for-clinics",
    name: "WhatsApp replies for clinics",
    title: "WhatsApp replies for clinics: 18 to copy",
    description:
      "WhatsApp replies for a clinic's front desk: prices, bookings, reminders, medical questions you shouldn't answer in chat, and follow-up after a consultation.",
    keyword: "WhatsApp replies for clinics",
    h1: "WhatsApp replies for clinics, ready to copy",
    lede: "The front desk answers the same eight questions all day, usually with a patient standing in front of them. Save these once, and keep the medical questions where they belong: with the doctor.",
    published: UPDATED,
    updated: UPDATED,
    blocks: [
      { h2: "What should a clinic reply on WhatsApp?" },
      {
        answer:
          "Answer fees, timings and directions straight away, offer two appointment times, and never give medical advice in a chat. If someone describes a symptom, medication or pregnancy, say the doctor needs to see them and offer the earliest appointment. If it sounds urgent, send them to emergency care at once.",
      },
      { h2: "Fees and bookings" },
      {
        messages: [
          {
            when: "“How much is…?”",
            text: "Hello [name], [treatment] is [price] per session. The doctor first checks what suits your skin or teeth, and that consultation is [price]. Would [day, time] or [day, time] work?",
          },
          {
            when: "When the price depends",
            text: "Hello [name], [treatment] usually costs between [low] and [high], depending on what the doctor finds. After the consultation you'll have an exact figure before anything begins.",
          },
          {
            when: "Booking confirmed",
            text: "You're booked with Dr [name] on [day] at [time]. Address: [address], map: [link]. Please come 10 minutes early and bring any old reports.",
          },
          {
            when: "No slot on the day they want",
            text: "Dr [name] is fully booked on [day]. The next times are [time] and [time]. Shall I also put you on the list in case someone cancels?",
          },
          {
            when: "“Where are you? Is there parking?”",
            text: "The clinic is at [address], opposite [landmark]: [map link]. Parking is [detail]. If you're coming by metro, [station] is [minutes] minutes away.",
          },
        ],
      },
      { h2: "Reminders that bring people in" },
      {
        messages: [
          {
            when: "The day before",
            text: "Hello [name], a reminder of your appointment with Dr [name] tomorrow at [time]. Reply YES to confirm, or tell me if you need another time.",
          },
          {
            when: "Before a procedure",
            text: "Hello [name], for tomorrow's [treatment], please [instruction from the doctor]. If you've started any new medicine since your last visit, tell the clinic before you come.",
          },
          {
            when: "They missed it",
            text: "Hello [name], you were expected at [time] today. I hope everything is all right. Would you like [day, time] or [day, time] instead?",
          },
        ],
      },
      { h2: "Medical questions: what to say instead of an answer" },
      {
        p: "A chat can't examine anyone, and a wrong line from the desk can do harm. These replies are kind, quick and safe.",
      },
      {
        messages: [
          {
            when: "A photo of a rash, a mole or a tooth",
            text: "Thank you for sharing this, [name]. It isn't possible to judge it properly from a photo, so the doctor would like to see you. The earliest time is [day, time]. Shall I book it?",
          },
          {
            when: "“Can I take this with my medicine?”",
            text: "That's a question for the doctor, [name], and it's good that you asked first. I've passed it to the doctor now. If it can't wait, ask your pharmacist or call [number]. If you've taken it and feel unwell, go to the nearest emergency department.",
          },
          {
            when: "Pregnancy or a long-term condition",
            text: "Thank you for telling me, [name]. The doctor needs to know this before deciding anything. Let's book a consultation first: [day, time] or [day, time]?",
          },
          {
            when: "It sounds urgent",
            text: "[Name], this needs a doctor right away and not a chat. Please call [number] now, or go to the nearest emergency department. In India you can also dial 112.",
          },
        ],
      },
      { h2: "After the visit" },
      {
        messages: [
          {
            when: "The next day",
            text: "Hello [name], this is [clinic]. How are you feeling after yesterday? If anything worries you, call [number]. If it's urgent, go to the nearest emergency department or dial 112.",
          },
          {
            when: "They're thinking about a package",
            text: "Hello [name], Dr [name] suggested [number] sessions of [treatment]. Is there anything you'd like explained again before you decide? The plan doesn't have to start this month.",
          },
          {
            when: "Time for the next session",
            text: "Hello [name], your next [treatment] session is due around [date]. Mornings or evenings?",
          },
          {
            when: "Asking for a review",
            text: "Hello [name], thank you for trusting the clinic. If you have a minute, a few words here help other patients choose: [link]. Please leave out any medical details.",
          },
          {
            when: "A complaint",
            text: "I'm sorry, [name]. Thank you for telling the clinic directly. [Person in charge] will call you today between [time] and [time]. Is this the right number?",
          },
          {
            when: "They'd like no more messages",
            text: "Of course, [name]. You won't get any more messages from the clinic. If you ever need an appointment, you can write here.",
          },
        ],
      },
      { h2: "Three rules for the desk's phone" },
      {
        ul: [
          "**No diagnosis, no dose, ever.** Not even “it's probably nothing”.",
          "**No reports or photos in a staff group.** Keep a patient's pictures in their own chat and delete copies from the gallery.",
          "**One person answers at a time.** If several people share the number, read [one WhatsApp number, many people](/guides/whatsapp-business-multiple-users).",
        ],
      },
      {
        p: "In LUME, these would be your templates, with the patient's name already in them, and each enquiry would carry its next follow-up. See [LUME for clinics](/for/clinics).",
      },
    ],
    faq: [
      [
        "Can a receptionist use the same WhatsApp replies for clinics every time?",
        "Yes, as a start. Save these as quick replies, then change the name and one detail before sending. Anything about symptoms, results or medicines shouldn't have a saved reply at all. It goes to the doctor.",
      ],
      [
        "Can a clinic give medical advice on WhatsApp?",
        "A front desk shouldn't. India has guidelines for registered doctors who practise telemedicine, with their own rules on identity, consent and records. A casual chat with the desk isn't that, so send medical questions to a consultation.",
      ],
      [
        "Is it safe to receive patient photos on WhatsApp?",
        "Treat them as medical records. Limit who can open the phone, don't forward them, and delete copies that save themselves to the gallery. Ask only for what the doctor really needs.",
      ],
      [
        "How do I save these replies on WhatsApp?",
        "In the WhatsApp Business app, open Business tools, then Quick replies. Give each one a short word such as “fees” or “map”, and type a slash and that word in any chat to use it.",
      ],
      [
        "How soon should a clinic reply?",
        "Within the hour while you're open. Someone asking about a treatment may have written to other clinics too, and a clear answer with two times makes yours easy to choose.",
      ],
    ],
    related: [
      "/for/clinics",
      "/guides/whatsapp-follow-up-messages",
      "/guides/whatsapp-business-multiple-users",
      "/guides/dpdp-act-lead-data",
    ],
    demo: "See LUME on your clinic's enquiries.",
  },
  {
    kind: "guide",
    path: "/guides/whatsapp-business-app-setup",
    name: "Set up the WhatsApp Business app",
    title: "WhatsApp Business app setup for sales: 45 minutes",
    description:
      "Set up the WhatsApp Business app so it works for sales: greeting and away messages, quick replies, labels, catalogue and a link for your bio, with words to copy.",
    keyword: "WhatsApp Business app",
    h1: "Set up the WhatsApp Business app for sales",
    lede: "The free app does more than most businesses ask of it. Give it 45 minutes and it will greet new people, cover your evenings, answer the usual questions in two taps, and show which chats are worth money.",
    published: UPDATED,
    updated: UPDATED,
    blocks: [
      { h2: "What should you set up first?" },
      {
        answer:
          "Start with your profile and business hours, then a greeting message, an away message for evenings, five quick replies for your commonest questions, and labels for each stage of a sale. Last, put your WhatsApp link in your Instagram bio and on your website. It takes about 45 minutes altogether.",
      },
      { h2: "1. Your profile, so people trust the chat" },
      {
        ul: [
          "Your logo or your shop front, and the business name people know.",
          "The address, with the pin where the door really is.",
          "Business hours. The away message can use them.",
          "One line on what you do and for whom, in plain words.",
        ],
      },
      { h2: "2. A greeting that asks something" },
      {
        p: "WhatsApp sends the greeting when someone writes for the first time, and again when a chat has been quiet for 14 days. Most greetings only say thank you, which ends the conversation. Ask one easy question instead.",
      },
      {
        messages: [
          {
            when: "Greeting for a clinic or salon",
            text: "Hello! Thank you for writing to [business]. Which treatment are you asking about, and is it for you or someone else? A person will reply by [time].",
          },
          {
            when: "Greeting for classes or coaching",
            text: "Hello! Thank you for writing to [institute]. Which class or exam is this for? You'll have the fees and timings within the hour.",
          },
          {
            when: "Greeting for property or interiors",
            text: "Hello! Thank you for writing to [business]. Which area are you looking at, and when would you like to move in? [Name] will reply today.",
          },
        ],
      },
      {
        note: "Only promise a time you keep. A greeting that says “within the hour” and is followed by silence is worse than none.",
      },
      { h2: "3. An away message for the evening" },
      {
        p: "You can send it always, on a custom schedule, or outside your business hours. The last one suits most shops.",
      },
      {
        messages: [
          {
            when: "Outside business hours",
            text: "Hello! [Business] is closed now and opens at [time] tomorrow. Leave your question here and you'll have an answer by [time]. For prices and photos: [link].",
          },
        ],
      },
      { h2: "4. Quick replies for the same five questions" },
      {
        p: "You can save up to 50. Start with five: price, location, timings, how to book, how to pay. Give each a short word, then type **/** in a chat and pick it. [These follow-up messages](/guides/whatsapp-follow-up-messages) are ready to paste in.",
      },
      { h2: "5. Labels that show where the money is" },
      {
        p: "The app allows up to 20 labels. WhatsApp is gradually replacing them with lists, so yours may have the new name. Six are enough:",
      },
      {
        table: {
          head: ["Label", "Put it on a chat when"],
          rows: [
            ["New", "Nobody has answered yet"],
            ["Waiting for them", "You've answered and the next move is theirs"],
            ["Follow up", "You promised to write again"],
            ["Visit or call booked", "There's a date"],
            ["Customer", "They paid"],
            ["Not now", "They said later. Write the month in your notes"],
          ],
        },
      },
      { h2: "6. A catalogue, if you sell things with a price" },
      {
        p: "Each item takes up to 10 photos or videos, and appears after WhatsApp has reviewed it. A service business can list its three or four most asked-for packages.",
      },
      { h2: "7. A link, so people can find the chat" },
      {
        p: "Make [your WhatsApp link and QR code](/tools/whatsapp-link-generator) with a first message already typed. Put it in your Instagram bio, on your website, on Google and at the counter, with different words in each place so you can tell where people came from.",
      },
      { h2: "What the app won't do" },
      {
        ul: [
          "**Plan your day.** A “Follow up” label doesn't ring, and nothing lists everyone you promised to write to today.",
          "**Say who answered.** With several people on one number, replies aren't signed. [Here's how teams handle that](/guides/whatsapp-business-multiple-users).",
          "**Reach everyone with a broadcast list.** Only people who have saved your number receive one. Some countries also have paid business broadcasts, which have their own rules.",
          "**Count.** There's no list of where customers came from and how many paid.",
        ],
      },
      {
        p: "When two or more of those start to cost you sales, look at [the app beside the API](/guides/whatsapp-business-app-vs-api), or at [a lead list with WhatsApp inside](/whatsapp-lead-management).",
      },
    ],
    faq: [
      [
        "Is the WhatsApp Business app free?",
        "The app is free to download and use. The WhatsApp Business Platform, also called the API, is a separate product where Meta charges for certain messages.",
      ],
      [
        "Can I use WhatsApp and WhatsApp Business on one phone?",
        "Yes, with two different numbers. A number can be registered on one of the two apps at a time.",
      ],
      [
        "Why isn't my greeting message being sent?",
        "It goes to people writing for the first time or after 14 quiet days, so testing from a number you chatted with yesterday won't trigger it. Check the recipients setting and that the phone is online.",
      ],
      [
        "How many quick replies can I save?",
        "Up to 50. In daily use ten good ones beat fifty, because you'll remember their names.",
      ],
    ],
    related: [
      "/tools/whatsapp-link-generator",
      "/guides/whatsapp-follow-up-messages",
      "/guides/whatsapp-business-multiple-users",
      "/guides/whatsapp-business-app-vs-api",
    ],
    sources: [
      { label: "WhatsApp Help Center: greeting messages", url: "https://faq.whatsapp.com/501866148528310" },
      { label: "WhatsApp Help Center: away messages", url: "https://faq.whatsapp.com/2565868990219715" },
      { label: "WhatsApp Help Center: quick replies", url: "https://faq.whatsapp.com/1791149784551042" },
      { label: "WhatsApp Help Center: labels", url: "https://faq.whatsapp.com/smbi/chats/how-to-use-labels" },
      { label: "WhatsApp Help Center: broadcast lists", url: "https://faq.whatsapp.com/653415899610349" },
      { label: "WhatsApp Help Center: catalogue", url: "https://faq.whatsapp.com/833697274483076" },
    ],
    demo: "When the app isn't enough, see LUME.",
  },
  {
    kind: "guide",
    path: "/guides/facebook-lead-ads-to-whatsapp",
    name: "Ad leads to WhatsApp",
    title: "Facebook lead ads to WhatsApp: what works",
    description:
      "Two ways to get Facebook and Instagram ad leads talking on WhatsApp: lead forms or click-to-WhatsApp ads. What each costs you, what to send first, and when.",
    keyword: "Facebook lead ads to WhatsApp",
    h1: "Facebook lead ads to WhatsApp: the two ways that work",
    lede: "You pay for the lead the moment the form is sent. Whether it was worth it is decided in the hours after, and that's the part most campaigns leave to chance.",
    published: UPDATED,
    updated: UPDATED,
    blocks: [
      { h2: "How do you get Facebook ad leads on WhatsApp?" },
      {
        answer:
          "There are two ways. A lead form collects a name and number inside Facebook or Instagram, and you write to the person on WhatsApp. A click-to-WhatsApp ad opens a chat, and they write to you. Forms give you details on everyone. Chats give you people ready to talk now.",
      },
      { h2: "Lead form or click to WhatsApp?" },
      {
        table: {
          head: ["", "Lead form", "Click-to-WhatsApp ad"],
          rows: [
            ["Who writes first", "You do", "They do"],
            [
              "What you get",
              "Name, number and your questions, from everyone who sends it",
              "A chat, from those who press send",
            ],
            [
              "The usual trouble",
              "Numbers typed in a hurry, or people who forgot they asked",
              "Chats that end at “price?”",
            ],
            [
              "On the WhatsApp API",
              "Your first message has to be an approved template",
              "You can reply freely for 24 hours",
            ],
            [
              "Suits",
              "A considered purchase where you need details first",
              "A quick question, a booking, a local business",
            ],
          ],
        },
      },
      {
        p: "If you aren't sure, run both for two weeks with the same budget, and count customers instead of leads.",
      },
      { h2: "Getting form leads out of Facebook" },
      {
        ol: [
          "**By hand.** Download the file of leads and work through it. Fine for a few a day, if somebody really does it every morning.",
          "**Through a connected tool.** Meta can pass each new lead to a CRM or an automation tool, with a delay of up to a few minutes. The tool then writes it to a sheet or sends it on.",
          "**Into a Google Sheet the team shares.** The simplest shared list, and [this tracker](/guides/google-sheets-lead-tracker) gives it an owner and a next date.",
        ],
      },
      { h2: "The first message" },
      {
        p: "Say who you are, remind them what they asked about, and ask one thing that's easy to answer.",
      },
      {
        messages: [
          {
            when: "To a form lead, in the first few minutes",
            text: "Hello [name], this is [your name] from [business]. You asked about [product] on Instagram just now. Are you looking for [option A] or [option B]?",
          },
          {
            when: "To a form lead from yesterday",
            text: "Hello [name], you filled in a form about [product] yesterday, and I'm sorry for the wait. Is it still useful? If so, when is a good time to talk today?",
          },
          {
            when: "When a click-to-WhatsApp chat says only “price?”",
            text: "Hello! [Product] starts at [price], and that includes [what's included]. Is it for [use A] or [use B]? I'll send the one that fits.",
          },
          {
            when: "When they don't remember the form",
            text: "No problem, [name]. The ad was about [product], from [business] in [area]. If it isn't for you, just say so and you won't hear from me again.",
          },
        ],
      },
      { h2: "What Meta charges for the messages" },
      {
        p: "This applies to numbers on the WhatsApp Business Platform, also called the API. When someone taps a click-to-WhatsApp ad on a phone and you answer within the customer service window, Meta opens a free window of up to 7 days. Messages you send them in it aren't charged. It doesn't open for ads tapped on a computer.",
      },
      {
        p: "Outside that, template messages are charged by type and country. Since 1 October 2026, ordinary replies are charged too after the first 1,000 a month on each number. In the WhatsApp Business app itself, chats are free. [The two compared](/guides/whatsapp-business-app-vs-api).",
      },
      { h2: "Know which ad brought the customer" },
      {
        p: "Keep the campaign's name with every lead from the first day. Three weeks later, when some have paid, you'll want to know where they came from, and it's very hard to work out backwards. One column is enough: campaign. A second helps: the answer to your best question.",
      },
      {
        table: {
          head: ["Campaign", "Leads", "Answered the same day", "Customers"],
          rows: [
            ["Cheap leads", "120", "41", "2"],
            ["Dearer leads", "38", "35", "6"],
          ],
          note: "An invented example. The cheaper campaign looks better until the last column.",
        },
      },
      {
        p: "In LUME, ad leads come in through a Google Sheet, a webhook from your automation tool, or a file. The campaign stays on the lead, so you can see which one brought customers. [How LUME handles WhatsApp leads](/whatsapp-lead-management).",
      },
    ],
    faq: [
      [
        "Is there a free way to send Facebook lead ads to WhatsApp?",
        "There's a manual one. Download the new leads each morning and message them from your phone. It costs nothing but the minutes. Sending Facebook lead ads to WhatsApp automatically needs a connector and usually a WhatsApp Business Platform number, and both have a cost.",
      ],
      [
        "How fast should I message a Facebook lead?",
        "While they still remember filling in the form, which means minutes if you can. There's [research on reply speed](/guides/how-fast-to-reply-to-a-lead), with its limits explained.",
      ],
      [
        "Can I message people who filled in my form on WhatsApp?",
        "Ask for it on the form: say that you'll reply on WhatsApp, and link your privacy policy. Then write about what they asked for, and stop if they say so.",
      ],
      [
        "Why do so many form leads never answer?",
        "Forms fill in a name and number automatically, so some people send one almost without noticing. Add one question they have to think about, and expect fewer leads and better ones.",
      ],
      [
        "Does LUME connect directly to Meta lead ads?",
        "Not directly today. Leads come in through a Google Sheet, a webhook from a tool such as ManyChat, or a file you import.",
      ],
    ],
    related: [
      "/for/agencies",
      "/guides/how-fast-to-reply-to-a-lead",
      "/guides/whatsapp-follow-up-messages",
      "/tools/missed-lead-calculator",
    ],
    sources: [
      {
        label: "Meta: WhatsApp pricing, including the free entry point window",
        url: "https://developers.facebook.com/documentation/business-messaging/whatsapp/pricing",
      },
      {
        label: "Meta: retrieving leads from lead ads",
        url: "https://developers.facebook.com/documentation/ads-commerce/marketing-api/guides/lead-ads/retrieving",
      },
    ],
    demo: "See where your ad leads go next.",
  },
];
