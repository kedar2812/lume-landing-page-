import type { Industry } from "./types";

const UPDATED = "2026-12-13";

/** The second half of the use cases (see industries.ts for the rules they follow). */
export const moreIndustries: Industry[] = [
  {
    kind: "industry",
    path: "/for/agencies",
    name: "Agencies",
    title: "CRM for marketing agencies and their leads",
    description:
      "For marketing, web and creative agencies: win your own clients with proper follow-up, and show the clients you run ads for what happened to every lead you sent.",
    keyword: "CRM for marketing agencies",
    topic: "CRM for marketing agencies",
    h1: "You bring the leads. Show what happened to them.",
    lede: "Agencies lose accounts over a sentence: “the leads weren't good.” Often they were, and nobody called. LUME keeps your own pipeline in order, and gives a client their own LUME where every lead you bring has an owner, a reply and an outcome.",
    updated: UPDATED,
    first: "Can you run ads for our showroom? What do you charge?",
    pains: [
      [
        "Your own leads come last",
        "The team is busy with client work, so the enquiry on your website waits. An agency's own follow-up is often the worst one it manages.",
      ],
      [
        "“The leads were bad”",
        "You deliver 300 leads a month into a sheet. You can't see how many were answered, so you can't answer back.",
      ],
      [
        "Reports that stop at the form",
        "Cost per lead looks fine. Nobody knows cost per customer, because what happened next was never written down.",
      ],
    ],
    story: {
      lead: "Jatin Mehra",
      initials: "JM",
      from: "WhatsApp, furniture showroom",
      beats: [
        { from: "lead", at: "3:02 pm", text: "Can you run ads for our showroom? What do you charge?" },
        { from: "note", at: "3:15 pm", text: "Added as a lead and handed to LUME AI" },
        {
          from: "ai",
          at: "3:16 pm",
          text: "Hi Jatin, yes. Monthly management starts at ₹35,000, with the ad budget on top. Are you running anything at the moment?",
        },
        {
          from: "lead",
          at: "3:20 pm",
          text: "Yes about 80k a month on Instagram but not many walk-ins",
        },
        {
          from: "ai",
          at: "3:21 pm",
          text: "Understood. The first step is a 30-minute call to go through the current ads. Tomorrow at 12 pm or 4:30 pm?",
        },
        { from: "lead", at: "3:22 pm", text: "4:30" },
        {
          from: "note",
          at: "3:22 pm",
          text: "Call booked: tomorrow, 4:30 pm. Spend noted: ₹80,000 a month",
        },
      ],
      states: [
        { from: 0, pill: "New", line: "From the WhatsApp button on your website" },
        { from: 3, pill: "Talking", line: "Spends ₹80,000 a month" },
        { from: 6, pill: "Ready for you", line: "Call tomorrow, 4:30 pm" },
      ],
    },
    today: [
      { who: "Bhavna Sethi", what: "Proposal sent last week", when: "4 days late", tone: "late" },
      { who: "Imran Lakdawala", what: "Asked for two references", when: "2:00 pm", tone: "due" },
      { who: "Chetan Rao", what: "Audit call, dental chain", when: "4:30 pm", tone: "call" },
      { who: "Mira Pinto", what: "New, from a client's referral", when: "12 min ago", tone: "new" },
    ],
    how: [
      [
        "Your own pipeline first",
        "Enquiries, proposals, follow-ups and wins in one board, so a proposal sent on Monday gets its message on Thursday.",
      ],
      [
        "A LUME for each client",
        "Every business runs its own LUME on its own server. Your client owns their leads and can give your team a login with the role they choose.",
      ],
      [
        "From lead to customer, by source",
        "See how many leads from each campaign were answered, how fast, and how many bought. That's the report that keeps an account.",
      ],
      [
        "The slow part, fixed",
        "If a client's team takes a day to reply, they can hand each day's leads to LUME AI, which writes to them inside the client's rules. Your campaign stops paying for silence.",
      ],
    ],
    fit: [
      "You run lead campaigns for service businesses and get blamed for what happens after the form.",
      "You pitch for work every week and proposals go quiet.",
      "Your clients close on WhatsApp.",
    ],
    notFit: [
      "Your clients are online shops that sell through a checkout.",
      "You need ad management or social scheduling. LUME begins when the lead arrives.",
    ],
    faq: [
      [
        "What should a CRM for marketing agencies do?",
        "Two jobs. A CRM for marketing agencies should move your own proposals along, and it should show what happened to the leads you bring to clients: who was answered, how quickly, and who bought. Campaign reporting and billing sit in other tools.",
      ],
      [
        "Can an agency see its client's leads in LUME?",
        "If the client gives you a login. Their admin picks your role, so you might see sources and outcomes without seeing phone numbers, and they can end the access at any time.",
      ],
      [
        "Can leads from my ad campaigns come in by themselves?",
        "Yes, from a Google Sheet your ad forms fill, or through a webhook from your form tool. Sheets are checked on a schedule, so a new row arrives on the next check.",
      ],
      [
        "Is there an arrangement for agencies with several clients?",
        "Book a demo and put your agency's name in the last step. LUME will reply on WhatsApp with how it works for teams that bring more than one client.",
      ],
      [
        "Does each client really get a separate LUME?",
        "Yes. Each one is its own installation with its own database. Nothing is shared between clients, so one client can never see another's leads.",
      ],
    ],
    related: [
      "/guides/facebook-lead-ads-to-whatsapp",
      "/own-server",
      "/lead-management-software",
      "/guides/how-fast-to-reply-to-a-lead",
      "/compare/wati-alternative",
    ],
    demo: "See LUME on your agency's pipeline.",
  },
  {
    kind: "industry",
    path: "/for/travel-agencies",
    name: "Travel agencies",
    title: "Travel agency CRM: enquiries, quotes, follow-up",
    description:
      "For travel agents and tour operators: trip enquiries with dates, travellers and budget in one list, quotes followed up on WhatsApp before the fares change.",
    keyword: "travel agency CRM",
    topic: "Travel agency CRM",
    h1: "They asked three agents for Bali. Follow up first.",
    lede: "A trip enquiry is worth the most in its first few hours and is usually buried under the next one. LUME keeps the dates, the travellers and the budget on each lead, and reminds someone before the quote goes cold.",
    updated: UPDATED,
    first: "Bali for 4 in January, what would it cost?",
    pains: [
      [
        "Every enquiry starts with the same six questions",
        "Where, when, how many, which hotel, flights or not, what budget. Your best planner spends mornings asking them.",
      ],
      [
        "The quote goes out and that's that",
        "An itinerary took an hour to make. It was sent on WhatsApp, got two blue ticks, and nobody asked what they thought.",
      ],
      [
        "Season hits all at once",
        "Before the summer holidays the messages double. The ones answered late book with whoever answered early.",
      ],
    ],
    story: {
      lead: "Vivek Nambiar",
      initials: "VN",
      from: "WhatsApp, family trip",
      beats: [
        { from: "lead", at: "9:52 am", text: "Bali for 4 in January, what would it cost?" },
        { from: "note", at: "10:05 am", text: "Added as a lead and handed to LUME AI" },
        {
          from: "ai",
          at: "10:06 am",
          text: "Lovely choice. The 6-night Bali family package starts at ₹62,000 a person without flights. Are there children travelling, and do you have dates in mind?",
        },
        {
          from: "lead",
          at: "10:11 am",
          text: "Two kids, 8 and 11. 10 to 16 Jan. Would love a pool villa",
        },
        {
          from: "note",
          at: "10:11 am",
          text: "Custom stay: passed to Roshni with dates, ages and the request",
        },
        {
          from: "team",
          at: "10:40 am",
          text: "Hi Vivek, Roshni here. Two pool villas fit those dates, both near the beach. Sending the plan with photos now.",
        },
        { from: "lead", at: "10:48 am", text: "Second one looks great" },
      ],
      states: [
        { from: 0, pill: "New", line: "Bali, 4 people, January" },
        { from: 2, pill: "Talking", line: "Starting price from your list" },
        { from: 4, pill: "Needs you", line: "Wants something made to order" },
        { from: 6, pill: "Ready for you", line: "Likes the second villa" },
      ],
    },
    today: [
      { who: "Geeta Sabharwal", what: "Kerala quote sent on Friday", when: "1 day late", tone: "late" },
      { who: "Nikhil Barua", what: "Visa papers for Dubai", when: "11:00 am", tone: "due" },
      { who: "Ayesha Siddiqui", what: "Call about the honeymoon plan", when: "6:00 pm", tone: "call" },
      { who: "Suresh Patil", what: "New, group of 12 to Vietnam", when: "9 min ago", tone: "new" },
    ],
    how: [
      [
        "The six questions, asked once",
        "For the enquiries you hand it, LUME AI collects dates, travellers and budget in the chat and saves them on the lead. Your planner starts with the answer, not the form.",
      ],
      [
        "Package prices from your list",
        "It shares the starting prices you've set, and says a planner will work out anything custom. It never makes up a fare.",
      ],
      [
        "Quotes that get a second message",
        "When a plan goes out, set the follow-up for tomorrow. If nobody answers, it's on Today, not in somebody's memory.",
      ],
      [
        "Past travellers, findable",
        "Filter everyone who went abroad last winter and write to them before they start asking around.",
      ],
    ],
    fit: [
      "You plan trips on WhatsApp and send custom quotes.",
      "More than one planner handles enquiries, especially in season.",
      "A booking is worth enough to deserve a third message.",
    ],
    notFit: [
      "You sell tickets and hotels through a booking engine with no conversation.",
      "You need supplier rates, vouchers and accounting in the same place.",
    ],
    faq: [
      [
        "What does a travel agency CRM need?",
        "A travel agency CRM needs the dates, the number of travellers, the destination and the budget on each enquiry, a reminder before the quote expires, and the whole chat in one place. Bookings, tickets and supplier payments belong in your booking system.",
      ],
      [
        "Can LUME AI quote flights?",
        "No, fares change by the hour and LUME AI only quotes amounts on the list you gave it. It can share package starting prices and pass the rest to a planner.",
      ],
      [
        "Can I send an itinerary PDF from LUME?",
        "Yes. Files you keep in LUME can be sent in the chat, and PDFs, photos and videos that travellers send you open there as well.",
      ],
      [
        "Can LUME answer travellers who write in Hindi or Arabic?",
        "LUME AI replies in the language the traveller writes in. Your team can step into the conversation at any point.",
      ],
      [
        "What happens after the booking?",
        "Mark the lead as won and keep the traveller in your list. LUME looks after enquiries and follow-ups, and your booking system carries on with the trip itself.",
      ],
    ],
    related: [
      "/for/weddings-and-events",
      "/guides/whatsapp-follow-up-messages",
      "/whatsapp-crm",
      "/compare/aisensy-alternative",
    ],
    demo: "See LUME on your trip enquiries.",
  },
  {
    kind: "industry",
    path: "/for/gyms-and-studios",
    name: "Gyms and studios",
    title: "Gym CRM: from trial enquiry to membership",
    description:
      "For gyms, yoga, dance and martial arts studios: every trial enquiry from WhatsApp, Instagram and the front desk in one list, followed up until they join.",
    keyword: "gym CRM",
    topic: "Gym CRM, for studios too",
    h1: "The trial was free. Forgetting to follow up wasn't.",
    lede: "Most people who ask about a membership mean it that day. LUME helps you answer that evening, keeps track of who's coming for a trial, and reminds somebody to write the morning after.",
    updated: UPDATED,
    first: "Do you have evening yoga? Can I try one class?",
    pains: [
      [
        "January, and then February",
        "New Year brings more enquiries than the desk can answer. By the time things calm down, many have joined somewhere else or given up.",
      ],
      [
        "Trials with no name on them",
        "Someone came on Tuesday and enjoyed it. The trainer thought the desk would call. The desk thought the trainer had.",
      ],
      [
        "Expired members nobody asks back",
        "People stop coming for ordinary reasons. One message in the right month brings some of them back, if anyone has the list.",
      ],
    ],
    story: {
      lead: "Ankita Solanki",
      initials: "AS",
      from: "WhatsApp, evening yoga",
      beats: [
        { from: "lead", at: "6:25 pm", text: "Do you have evening yoga? Can I try one class?" },
        { from: "note", at: "6:38 pm", text: "The evening's trial enquiries, handed to LUME AI" },
        {
          from: "ai",
          at: "6:39 pm",
          text: "Yes, 7 pm on Monday, Wednesday and Friday, and the first class is free. Which evening would suit you?",
        },
        { from: "lead", at: "6:41 pm", text: "Wednesday! What are the monthly charges after that" },
        {
          from: "ai",
          at: "6:42 pm",
          text: "Evening yoga is ₹2,800 a month, or ₹7,500 for three. For Wednesday, bring a bottle of water. Mats are here.",
        },
        { from: "note", at: "Thursday, 10 am", text: "Follow-up due: how was Wednesday's class?" },
        { from: "lead", at: "Thursday, 10:20 am", text: "Loved it. I'll take the three months" },
      ],
      states: [
        { from: 0, pill: "New", line: "Evening yoga" },
        { from: 2, pill: "Talking", line: "Wants Wednesday's 7 pm class" },
        { from: 6, pill: "Ready for you", line: "Wants the 3-month plan" },
      ],
    },
    today: [
      { who: "Rohit Chawla", what: "Came for a trial on Monday", when: "2 days late", tone: "late" },
      { who: "Delna Irani", what: "Membership ends on Sunday", when: "12:00 pm", tone: "due" },
      { who: "Manav Trivedi", what: "Tour of the gym", when: "5:30 pm", tone: "call" },
      { who: "Sana Kazi", what: "New, from the Instagram link", when: "2 min ago", tone: "new" },
    ],
    how: [
      [
        "Questions answered while the desk is busy",
        "Hand LUME AI the evening's enquiries. It answers timings and charges from your list and finds out which day suits them, so the desk only adds a name.",
      ],
      [
        "The morning-after message",
        "Every trial gets a follow-up with a person's name on it. Nobody has to guess whose job it was.",
      ],
      [
        "The right plan for the right person",
        "Keep their goal, the batch they tried and their budget on the lead, so the next message is about them.",
      ],
      [
        "Old members, in one filter",
        "Find everyone whose membership ended in the last three months, and put a follow-up on each of them together.",
      ],
    ],
    fit: [
      "You sell memberships, batches or personal training, and offer a trial.",
      "Enquiries arrive in the evening, when your staff are on the floor.",
      "You have a desk or trainers who share the follow-ups.",
    ],
    notFit: [
      "You need attendance, biometric entry or membership billing.",
      "You're full, with a waiting list. Enjoy it.",
    ],
    faq: [
      [
        "Is a gym CRM the same as gym management software?",
        "No. A gym CRM looks after people who haven't joined yet: enquiries, trials and follow-ups. Gym management software looks after members: attendance, renewals and payments. Many gyms need both, and it's worth knowing which one you're short of before you pay for either.",
      ],
      [
        "Can LUME AI book a trial class?",
        "It books one-to-one visits and calls, in the hours you've opened. For a group class, where many people share one time, it finds out which day they want and your desk adds the name.",
      ],
      [
        "Can I add walk-ins as well?",
        "Yes. Add a walk-in at the desk in a few seconds, and they get the same follow-up as someone who wrote in.",
      ],
      [
        "Does LUME message members on its own?",
        "Only when you start it. You choose the people, the goal and the hours, and anyone who says stop is left alone.",
      ],
      [
        "Is there something to download for trainers?",
        "No. LUME opens in the phone's browser, with a Today screen that shows each trainer their own follow-ups.",
      ],
    ],
    related: [
      "/for/coaches-and-nutritionists",
      "/for/salons-and-spas",
      "/guides/whatsapp-business-multiple-users",
      "/guides/how-fast-to-reply-to-a-lead",
    ],
    demo: "See LUME on your trial enquiries.",
  },
  {
    kind: "industry",
    path: "/for/salons-and-spas",
    name: "Salons and spas",
    title: "CRM for salons, spas and bridal studios",
    description:
      "For salons, spas and make-up artists: bridal and package enquiries from Instagram and WhatsApp in one list, dates checked, deposits followed up, no one missed.",
    keyword: "CRM for salons",
    topic: "CRM for salons and spas",
    h1: "A bride asked on Sunday. Somebody should have answered.",
    lede: "Walk-ins look after themselves. It's the bridal trial, the keratin package and the group booking that need a proper reply and a second message. LUME keeps those from slipping away between appointments.",
    updated: UPDATED,
    first: "Are you free on 14 February for bridal make-up?",
    pains: [
      [
        "Your hands are busy",
        "You can't answer a message with a client in the chair. By the evening there are thirty, and the bridal enquiry is somewhere among them.",
      ],
      [
        "Dates live in three places",
        "A diary at the desk, a calendar on your phone, and whatever your assistant agreed to on WhatsApp.",
      ],
      [
        "Big bookings need several messages",
        "Trial, date, family make-up, deposit. Each step waits for someone to remember it.",
      ],
    ],
    story: {
      lead: "Ritika Bose",
      initials: "RB",
      from: "Instagram profile, bridal",
      beats: [
        { from: "lead", at: "2:50 pm", text: "Are you free on 14 February for bridal make-up?" },
        { from: "note", at: "2:50 pm", text: "A date you haven't opened: passed to Sharmila" },
        {
          from: "team",
          at: "3:25 pm",
          text: "Congratulations Ritika! Yes, the 14th is open. Would you like a trial first, so you can see the look?",
        },
        { from: "lead", at: "3:31 pm", text: "Yes please. What does the trial cost?" },
        {
          from: "team",
          at: "3:33 pm",
          text: "The trial is ₹3,000 and it comes off the final amount. Is Saturday at 1 pm good?",
        },
        { from: "lead", at: "3:34 pm", text: "Perfect" },
      ],
      states: [
        { from: 0, pill: "New", line: "Bridal, 14 February" },
        { from: 1, pill: "Needs you", line: "Only you can promise a date" },
        { from: 2, pill: "Talking", line: "Sharmila has the chat" },
        { from: 5, pill: "Ready for you", line: "Trial on Saturday, 1 pm" },
      ],
    },
    today: [
      { who: "Kavita Lobo", what: "Deposit for the March wedding", when: "1 day late", tone: "late" },
      { who: "Neelam Puri", what: "Asked about the keratin package", when: "10:30 am", tone: "due" },
      { who: "Sonal Agarwal", what: "Bridal trial", when: "1:00 pm", tone: "call" },
      { who: "Trisha Guha", what: "New, group of 6 for a sangeet", when: "15 min ago", tone: "new" },
    ],
    how: [
      [
        "Big enquiries stand out",
        "Tag bridal, package and group enquiries so they're never mixed up with “are you open?”.",
      ],
      [
        "A reply while your hands are full",
        "Hand LUME AI the enquiries you can't get to, and it answers services, prices and opening hours from your list. A question about a date you haven't opened waits for you.",
      ],
      [
        "Every step has a date",
        "Trial, deposit, final look. Each one is a follow-up on the lead, and it shows up on the morning it's due.",
      ],
      [
        "Photos stay with the person",
        "Reference pictures the client sends open inside their chat in LUME, not in the assistant's gallery.",
      ],
    ],
    fit: [
      "You take bridal, package or group bookings that need a conversation.",
      "Instagram brings you people, and WhatsApp is where they ask.",
      "Someone other than you also answers messages.",
    ],
    notFit: [
      "You mainly need an online slot-booking page and a billing counter.",
      "Nearly all your clients walk in.",
    ],
    faq: [
      [
        "What's the difference between a CRM for salons and booking software?",
        "Booking software fills chairs with people who know what they want. A CRM for salons follows the ones still deciding: the bride comparing three artists, or the client asking about a package. If most of your bookings are walk-ins and repeat haircuts, start with booking software.",
      ],
      [
        "Can LUME AI confirm a wedding date?",
        "Not unless you've opened that time for booking. A date it wasn't given goes to you, because only you know whether you can take it.",
      ],
      [
        "Can my assistant answer without seeing everything?",
        "Yes. Give them a role that shows their own leads, or every enquiry without the exports and the numbers.",
      ],
      [
        "Can LUME bring in enquiries from Instagram?",
        "Yes, through the WhatsApp link on your profile, a form, or a Google Sheet that your message tool fills. Forms and sheets bring the source with them, and for someone who writes on WhatsApp you pick it as you add them.",
      ],
      [
        "Will clients know they're talking to AI?",
        "If someone asks, LUME AI says so or hands the chat to you. And the moment you reply, it steps back and the conversation is yours.",
      ],
    ],
    related: [
      "/for/clinics",
      "/for/weddings-and-events",
      "/guides/whatsapp-business-app-vs-api",
      "/whatsapp-lead-management",
    ],
    demo: "See LUME on your bridal enquiries.",
  },
  {
    kind: "industry",
    path: "/for/weddings-and-events",
    name: "Weddings and events",
    title: "CRM for wedding planners, venues and events",
    description:
      "For wedding planners, venues, caterers and photographers: date, guests and budget on every enquiry, quotes followed up on WhatsApp, and no couple left waiting.",
    keyword: "CRM for wedding planners",
    topic: "CRM for wedding planners and venues",
    h1: "One couple, eleven messages, one chance.",
    lede: "Couples shortlist quickly and compare everyone's reply. LUME keeps the date, the guest count and the budget beside each enquiry, and tells your team exactly who to write to this morning.",
    updated: UPDATED,
    first: "Is your lawn free on 22 November? Around 400 guests",
    pains: [
      [
        "Everybody wants the same dates",
        "Five enquiries for one Saturday. You need to know who asked first, who's serious, and who is still waiting for a quote.",
      ],
      [
        "The family replies, not the couple",
        "The bride wrote first, her father calls, her brother asks for the menu. It's one booking spread over three numbers.",
      ],
      [
        "Off-season is when next season is won",
        "Couples start looking months ahead. If the team only checks messages in season, the calendar fills up slowly.",
      ],
    ],
    story: {
      lead: "Arjun Talwar",
      initials: "AT",
      from: "WhatsApp, reception",
      beats: [
        { from: "lead", at: "12:05 pm", text: "Is your lawn free on 22 November? Around 400 guests" },
        { from: "note", at: "12:18 pm", text: "Today's new enquiries, handed to LUME AI" },
        {
          from: "ai",
          at: "12:19 pm",
          text: "Thank you, Arjun. The lawn takes up to 600 guests, and evening events start at ₹4,50,000. Will you need catering as well?",
        },
        {
          from: "lead",
          at: "12:24 pm",
          text: "Yes, veg only. So is the 22nd free? Would love to see the place",
        },
        { from: "note", at: "12:24 pm", text: "Only a person can promise a date: passed to the events desk" },
        {
          from: "team",
          at: "12:52 pm",
          text: "The 22nd is open, Arjun. Come on Sunday at 5 pm, when the lights are on. I'll have the veg menu ready.",
        },
        { from: "lead", at: "12:55 pm", text: "Great, 4 of us will come" },
      ],
      states: [
        { from: 0, pill: "New", line: "22 November, 400 guests" },
        { from: 2, pill: "Talking", line: "Starting price from your list" },
        { from: 4, pill: "Needs you", line: "A date only you can confirm" },
        { from: 6, pill: "Ready for you", line: "Venue visit on Sunday, 5 pm" },
      ],
    },
    today: [
      { who: "Namrata Jain", what: "Comparing you with two venues", when: "1 day late", tone: "late" },
      { who: "Joseph Mathew", what: "Wants the decor photos again", when: "11:15 am", tone: "due" },
      { who: "Palak Vora", what: "Venue visit with family", when: "5:00 pm", tone: "call" },
      { who: "Faizan Mirza", what: "New, corporate dinner for 120", when: "30 min ago", tone: "new" },
    ],
    how: [
      [
        "Date, guests and budget at a glance",
        "Add the fields you quote from. Filter the list by month and see every couple asking for the same weekend.",
      ],
      [
        "The details, collected politely",
        "For the enquiries you hand it, LUME AI asks for the headcount and the kind of event, and shares your starting price. Dates stay with your team.",
      ],
      [
        "Photos, menus and films to hand",
        "Keep your decor albums, menus and highlight films in LUME, and send the right one while the couple is still deciding.",
      ],
      [
        "Follow-up until they choose",
        "After the visit, after the quote, before the date is released to someone else. Each is a reminder with a name on it.",
      ],
    ],
    fit: [
      "You plan weddings or events, run a venue, cater or shoot films and photos.",
      "Each booking is worth a lot and takes several conversations.",
      "More than one person talks to couples.",
    ],
    notFit: [
      "You want seating charts, vendor contracts or guest lists.",
      "Your bookings come from one planner who handles every couple for you.",
    ],
    faq: [
      [
        "What should a CRM for wedding planners keep?",
        "A CRM for wedding planners should keep the date, the venue, the guest count, the budget and who in the family is deciding, with every quote and message beside them. Then it should say who to write to today, because couples compare replies within a few days.",
      ],
      [
        "Can LUME show who asked first for a date?",
        "Yes. Add the event date as a field and filter by it. Each enquiry keeps the day and time it came in, so the order is never an argument.",
      ],
      [
        "Can several family members be on one enquiry?",
        "Keep the booking on one lead and note the other numbers on it. Messages from a connected WhatsApp number land on the lead whose number wrote.",
      ],
      [
        "Will LUME AI promise a date that's taken?",
        "No. It only books times you've opened for calls and visits. Whether a wedding date is free is always confirmed by a person.",
      ],
      [
        "Can I use LUME for corporate events too?",
        "Yes. Give them a tag or a field of their own, so a corporate dinner and a three-day wedding are never mixed up.",
      ],
    ],
    related: [
      "/for/salons-and-spas",
      "/for/interior-designers",
      "/guides/google-sheets-lead-tracker",
      "/whatsapp-crm",
    ],
    demo: "See LUME on your event enquiries.",
  },
];
