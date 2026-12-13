import { moreIndustries } from "./industries-more";
import { nextIndustries } from "./industries-next";
import type { Industry } from "./types";

const UPDATED = "2026-12-13";

/**
 * Use cases by kind of business. Every conversation and name is an example, and the page says so. LUME AI's lines
 * stay inside what it does: prices from the business's own list, times the business offered, a person for the rest.
 */
export const industries: Industry[] = [
  {
    kind: "industry",
    path: "/for/clinics",
    name: "Clinics",
    title: "CRM for clinics: patient enquiries on WhatsApp",
    description:
      "Skin, hair, dental and wellness clinics: every WhatsApp, Instagram and website enquiry in one list, answered within your rules and booked for a consultation.",
    keyword: "CRM for clinics",
    topic: "CRM for clinics",
    h1: "Every patient enquiry answered, and the medical ones left to you.",
    lede: "LUME puts every enquiry your clinic gets into one list, with the next follow-up on the right person's screen. Hand the leads you choose to LUME AI, and it answers fees and timings on WhatsApp and books the consultation. Questions about someone's health are left to your team.",
    updated: UPDATED,
    first: "Hi, how much is laser hair removal for full arms?",
    pains: [
      [
        "The front desk is with a patient",
        "Enquiries arrive while the phone rings and someone is waiting at the counter. The WhatsApp message gets a reply at closing time, or the next morning.",
      ],
      [
        "“I'll think about it” is where it ends",
        "Someone asks the price of a six-session package, says they'll think, and nobody writes again. There was no reminder, so there was no second message.",
      ],
      [
        "Nobody knows which ad worked",
        "You spend on Instagram every month. The list of who came from it, who visited and who paid is spread over three phones and a register.",
      ],
    ],
    story: {
      lead: "Nisha Menon",
      initials: "NM",
      from: "Instagram ad, skin clinic",
      beats: [
        { from: "lead", at: "7:31 pm", text: "Hi, how much is laser hair removal for full arms?" },
        { from: "note", at: "7:42 pm", text: "The front desk adds Nisha and hands the chat to LUME AI" },
        {
          from: "ai",
          at: "7:43 pm",
          text: "Hi Nisha, full arms is ₹3,500 a session. Most people start with a consultation so the doctor can see your skin first. Would Thursday or Friday evening suit you?",
        },
        { from: "lead", at: "7:45 pm", text: "Friday. But I'm on medication for acne, is it still ok?" },
        { from: "note", at: "7:45 pm", text: "A question about treatment: passed to the clinic's desk" },
        {
          from: "team",
          at: "7:58 pm",
          text: "Good that you asked, Nisha. Please bring the prescription on Friday and the doctor will decide with you. Is 6:30 pm fine?",
        },
        { from: "lead", at: "8:01 pm", text: "Yes, see you then." },
      ],
      states: [
        { from: 0, pill: "New", line: "Came from your Instagram ad" },
        { from: 2, pill: "Talking", line: "Fee taken from your price list" },
        { from: 4, pill: "Needs you", line: "A health question goes to a person" },
        { from: 6, pill: "Ready for you", line: "Consultation on Friday, 6:30 pm" },
      ],
    },
    today: [
      {
        who: "Prerna Joshi",
        what: "Asked about the six-session package on Monday",
        when: "2 days late",
        tone: "late",
      },
      { who: "Harish Bhat", what: "Follow up after his consultation", when: "11:00 am", tone: "due" },
      { who: "Simran Gill", what: "Consultation call", when: "12:30 pm", tone: "call" },
      { who: "Tanvi Desai", what: "New, from the website form", when: "4 min ago", tone: "new" },
    ],
    how: [
      [
        "One list, whatever they wrote on",
        "WhatsApp, the website form, your ad leads in a Google Sheet, a walk-in typed at the desk. Each person is there once, with where they came from.",
      ],
      [
        "Fees and timings, off the front desk",
        "Pick the enquiries and LUME AI talks to them, quoting only from your price list and offering only the consultation hours you set. It writes in the language the patient wrote in.",
      ],
      [
        "Health questions stop at a person",
        "Medication, pregnancy, a past surgery, a photo of a rash: LUME AI is told to leave these to you. The chat moves to your team with everything said so far.",
      ],
      [
        "The six-session patient isn't forgotten",
        "Give an enquiry its next follow-up and a name, and it comes back on the day. What's late sits at the top of that person's Today.",
      ],
    ],
    fit: [
      "You run a skin, hair, dental, physiotherapy or wellness clinic and most enquiries arrive on WhatsApp or Instagram.",
      "Two or more people share the enquiries: front desk, a counsellor, you.",
      "You want to know which ad brought the patients who actually came in.",
    ],
    notFit: [
      "You need electronic medical records, prescriptions or billing. LUME looks after the enquiry up to the visit, not the treatment.",
      "Your appointments come from a hospital's own booking system and nobody follows up by message.",
    ],
    faq: [
      [
        "What should a CRM for clinics do?",
        "A CRM for clinics should hold every enquiry from WhatsApp, Instagram, the website and the phone in one list, show who hasn't been answered, remind someone after a consultation, and keep medical questions with the doctor. It isn't a patient record: appointments, prescriptions and billing belong in clinic software.",
      ],
      [
        "Will LUME AI give medical advice to a patient?",
        "No. LUME AI is told to leave questions about someone's own health, medication or treatment to a person. The conversation goes to your team, marked Needs you, with the chat ready to pick up.",
      ],
      [
        "Where is patient enquiry data kept?",
        "On your clinic's own server. Every business runs its own LUME, nothing is shared with another clinic, and the data leaves only for an integration you switched on yourself.",
      ],
      [
        "Can the front desk and the doctor see different things?",
        "Yes. Each person has a role, and the role decides which leads, numbers and exports they can see. Every export is recorded with who made it and when.",
      ],
      [
        "Does the clinic keep its WhatsApp number?",
        "Yes. You connect the WhatsApp Business number your patients already know, and the WhatsApp Business app keeps working on the phone at the desk.",
      ],
    ],
    related: [
      "/whatsapp-lead-management",
      "/for/salons-and-spas",
      "/guides/whatsapp-replies-for-clinics",
      "/own-server",
    ],
    demo: "See LUME on your clinic's enquiries.",
  },
  {
    kind: "industry",
    path: "/for/coaching-institutes",
    name: "Coaching institutes",
    title: "CRM for coaching institutes and admissions",
    description:
      "Admission enquiries for coaching classes and training institutes: parents and students from WhatsApp, forms and fairs in one list, followed up until they enrol.",
    keyword: "CRM for coaching institutes",
    topic: "CRM for coaching institutes",
    h1: "From “what are the fees?” to a seat in the batch.",
    lede: "Admission season brings hundreds of enquiries in a few weeks, and most need three or four messages before anyone enrols. LUME keeps every parent and student in one list, gives each counsellor their own day, and lets LUME AI answer fees, dates and batch timings for the enquiries you hand it.",
    updated: UPDATED,
    first: "What are the fees for the NEET weekend batch?",
    pains: [
      [
        "Two months decide the year",
        "When results come out, the phone doesn't stop. The enquiries you can't reach that week join the institute that replied first.",
      ],
      [
        "Counsellors keep their own lists",
        "One uses a diary, one a sheet, one a phone full of chats. When two of them call the same parent, or neither does, you hear about it from the parent.",
      ],
      [
        "The demo class was the last contact",
        "A student attends the free class and likes it. Nobody writes the next day, and by the weekend the fee is paid somewhere else.",
      ],
    ],
    story: {
      lead: "Mrs Kulkarni",
      initials: "MK",
      from: "WhatsApp, class 11",
      beats: [
        {
          from: "lead",
          at: "9:02 pm",
          text: "What are the fees for the NEET weekend batch? My son is in 11th.",
        },
        { from: "note", at: "9:12 pm", text: "Tonight's new enquiries, handed to LUME AI in one go" },
        {
          from: "ai",
          at: "9:13 pm",
          text: "The NEET weekend batch is ₹68,000 for the year, study material included, and it can be paid in three parts. Classes are Saturday and Sunday, 9 am to 1 pm. Has he studied with any institute before?",
        },
        { from: "lead", at: "9:16 pm", text: "No, first time. Can he attend one class before deciding?" },
        {
          from: "ai",
          at: "9:17 pm",
          text: "Yes, demo classes are on Saturday at 9 am. Would this Saturday suit him?",
        },
        { from: "lead", at: "9:18 pm", text: "Yes, this Saturday. His name is Atharva." },
        { from: "note", at: "Sunday, 10 am", text: "Follow-up due: ask how Saturday's class went" },
      ],
      states: [
        { from: 0, pill: "New", line: "NEET weekend, class 11" },
        { from: 2, pill: "Talking", line: "Fee and timings from your list" },
        { from: 5, pill: "Ready for you", line: "Wants Saturday's demo class" },
      ],
    },
    today: [
      {
        who: "Mr Iyer",
        what: "Daughter attended the demo class on Saturday",
        when: "1 day late",
        tone: "late",
      },
      { who: "Farhan Qureshi", what: "Wants to pay in three parts", when: "10:30 am", tone: "due" },
      { who: "Mrs D'Cruz", what: "Counselling call, commerce batch", when: "4:00 pm", tone: "call" },
      { who: "Yash Pawar", what: "New, from the education fair sheet", when: "20 min ago", tone: "new" },
    ],
    how: [
      [
        "Every source, one admissions list",
        "Website forms, WhatsApp, Meta lead ads in a Google Sheet, and the 400 names from the weekend's education fair. LUME matches the columns, finds the duplicates and fixes the phone numbers.",
      ],
      [
        "Your own stages",
        "Enquired, counselled, attended the demo class, fees discussed, enrolled. You name them and see how many are stuck in each.",
      ],
      [
        "Shared out between counsellors",
        "Each enquiry has one owner. Each counsellor opens LUME to their own list for the day, so nobody calls the same parent twice.",
      ],
      [
        "The answers parents ask for at 9 pm",
        "Fees, batch timings, start dates, what's included. LUME AI answers from what you gave it, and passes a hard question to the counsellor.",
      ],
    ],
    fit: [
      "You fill batches: entrance coaching, tuition, languages, skills, professional courses.",
      "Two or more counsellors follow up the same pool of enquiries.",
      "Parents message in the evening, after your office has closed.",
    ],
    notFit: [
      "You want attendance, exams and fee receipts in the same tool. LUME looks after admissions, and stops when the student joins.",
      "Your admissions run entirely through agents who keep the student's contact to themselves.",
    ],
    faq: [
      [
        "What does a CRM for coaching institutes do?",
        "A CRM for coaching institutes keeps each admission enquiry with the course, the batch, the parent's number and the next follow-up, and gives every counsellor their own list for the day. At the end of the season it shows which source brought students who really joined.",
      ],
      [
        "Can LUME handle an admission season's worth of enquiries at once?",
        "Yes. You can bring in a whole sheet in one go, share the leads between counsellors together, and move many students to the next stage in a single step.",
      ],
      [
        "Can LUME AI give a discount to a parent who asks?",
        "Only if that fee is on the price list you gave it. An amount that isn't on your list is held back before it can be sent, and the parent goes to a counsellor instead.",
      ],
      [
        "What happens to enquiries when a counsellor leaves mid-season?",
        "Their students and follow-ups move to someone else in one step and their access ends. The conversations that happened inside LUME stay with the institute.",
      ],
      [
        "Can LUME cover more than one branch or course?",
        "Yes. Add fields for branch, course or batch, filter by them, and give each person a role that shows only the enquiries they should see.",
      ],
    ],
    related: [
      "/for/coaches-and-nutritionists",
      "/guides/admission-enquiry-follow-up",
      "/lead-management-software",
      "/guides/google-sheets-lead-tracker",
    ],
    demo: "See LUME on your admission enquiries.",
  },
  {
    kind: "industry",
    path: "/for/coaches-and-nutritionists",
    name: "Coaches and nutritionists",
    title: "CRM for coaches, trainers and nutritionists",
    description:
      "For online coaches, nutritionists and trainers who sell programmes on WhatsApp: every DM and form lead in one list, qualified, followed up and booked for a call.",
    keyword: "CRM for coaches",
    topic: "CRM for coaches and nutritionists",
    h1: "Your programme sells in the follow-up, not the first message.",
    lede: "People rarely join a programme the day they ask about it. LUME keeps everyone who asked, tells your team who to write to today, and lets LUME AI answer the questions and book the call for the leads you hand it.",
    updated: UPDATED,
    first: "I saw your reel. How does the 12-week plan work?",
    pains: [
      [
        "A reel does well and the inbox floods",
        "Two hundred people ask “details?” in a day. You reply to the first forty. The rest were just as interested.",
      ],
      [
        "Your setters work from memory",
        "Who asked for a payment plan, who wanted to start after Diwali, who said next month. It lives in someone's head until it doesn't.",
      ],
      [
        "Discovery calls nobody turns up to",
        "The call was booked on Tuesday for Saturday and nobody wrote in between. An empty slot costs the same as a lost sale.",
      ],
    ],
    story: {
      lead: "Reema Oberoi",
      initials: "RO",
      from: "WhatsApp link in bio",
      beats: [
        { from: "lead", at: "12:49 pm", text: "I saw your reel. How does the 12-week plan work?" },
        { from: "note", at: "1:04 pm", text: "Everyone from today's reel, handed to LUME AI" },
        {
          from: "ai",
          at: "1:05 pm",
          text: "It's a plan made for you, with a weekly check-in on WhatsApp and two calls a month. What would you most like to change in the 12 weeks?",
        },
        { from: "lead", at: "1:09 pm", text: "Feel fitter before my sister's wedding. What does it cost?" },
        {
          from: "ai",
          at: "1:10 pm",
          text: "The 12-week plan is ₹24,000, or three payments of ₹8,500. A short call is the best way to see if it suits you. I have Thursday at 11 am or 5 pm.",
        },
        { from: "lead", at: "1:12 pm", text: "Thursday 5 works" },
        { from: "note", at: "1:12 pm", text: "Call booked: Thursday, 5:00 pm, with a Google Meet link" },
      ],
      states: [
        { from: 0, pill: "New", line: "From the link in your bio" },
        { from: 2, pill: "Talking", line: "Goal noted: a wedding" },
        { from: 6, pill: "Ready for you", line: "Call on Thursday, 5 pm" },
      ],
    },
    today: [
      { who: "Gaurav Sinha", what: "Wanted to start after the holidays", when: "3 days late", tone: "late" },
      { who: "Leena Thomas", what: "Asked about the payment plan", when: "9:30 am", tone: "due" },
      { who: "Omkar Naik", what: "Discovery call", when: "5:00 pm", tone: "call" },
      { who: "Zoya Ansari", what: "New, from the quiz on your website", when: "just now", tone: "new" },
    ],
    how: [
      [
        "The reel rush, sorted",
        "Leads from your WhatsApp link, your form, or the sheet your DM tool fills come into one list, with the source on each.",
      ],
      [
        "Questions answered while you coach",
        "Hand LUME AI the day's leads. It explains the programme in your words, quotes your price, and asks the one or two things you'd ask yourself.",
      ],
      [
        "Calls in the right calendar",
        "Give LUME the hours you take calls, or your Calendly link. The booking lands on the week, with who they are and what they want beside it.",
      ],
      [
        "Nobody who said “next month” is lost",
        "Set the follow-up for next month and forget it. On that morning, they're on your Today.",
      ],
    ],
    fit: [
      "You sell a programme, a course or ongoing coaching, and people ask about it before they buy.",
      "Someone helps you reply: a setter, an assistant, a small sales team.",
      "Enquiries come in bursts, after a reel, a workshop or a launch.",
    ],
    notFit: [
      "You sell a low-priced download through a checkout page and never speak to buyers.",
      "You want meal plans, workouts or client tracking. LUME is for the enquiry up to the day they join.",
    ],
    faq: [
      [
        "Do I need a CRM for coaches if I work alone?",
        "Not at first. With ten enquiries a month, labels and a notebook do the job. A CRM for coaches starts to pay when people ask, say they'll think about it, and you can't remember who to write to. Usually that's the first launch or the first paid ad.",
      ],
      [
        "Can LUME AI talk about my client's health or diet?",
        "No. It's told to leave questions about someone's own condition, medication or pregnancy to you or your team. LUME AI explains the programme, the price and the next step.",
      ],
      [
        "Do I have to stop using the WhatsApp Business app?",
        "No. You can connect the number you already use and keep the app on your phone. Messages sent from the phone and from LUME stay in the same conversation.",
      ],
      [
        "Can my setters see my whole client list?",
        "Only if you want them to. A role can show a person just their own leads, hide numbers, and stop exports.",
      ],
      [
        "Does LUME work with Calendly?",
        "Yes. Calendly bookings show up in LUME beside the lead, and LUME AI can share your booking link in the chat or offer times you've set yourself.",
      ],
    ],
    related: [
      "/for/gyms-and-studios",
      "/guides/how-fast-to-reply-to-a-lead",
      "/whatsapp-lead-management",
      "/compare/privyr-alternative",
    ],
    demo: "See LUME on your programme's leads.",
  },
  {
    kind: "industry",
    path: "/for/real-estate",
    name: "Real estate",
    title: "Real estate CRM with WhatsApp built in",
    description:
      "For channel partners, brokers and developers' sales teams: portal, ad and walk-in leads in one list, site visits booked on WhatsApp and every buyer followed up.",
    keyword: "real estate CRM",
    topic: "Real estate CRM with WhatsApp",
    h1: "The buyer asked five brokers. Be the one who answered.",
    lede: "A property lead has usually messaged several people by the time you see it. LUME brings portal, ad and referral leads into one list, gives each one to somebody, and lets LUME AI write to the ones you choose, answer, and arrange the visit.",
    updated: UPDATED,
    first: "Is the 2 BHK in Baner still available?",
    pains: [
      [
        "The lead is an hour old before anyone looks",
        "Portal leads go to an email inbox, ad leads to a sheet, referrals to your personal WhatsApp. Somebody has to remember to check all three.",
      ],
      [
        "Two agents, one buyer",
        "Without one list, two of your people send the same brochure to the same person. The buyer notices before you do.",
      ],
      [
        "Site visits with no second step",
        "They came on Sunday, liked the view, and said they'd discuss at home. Property decisions take weeks, and so must the follow-up.",
      ],
    ],
    story: {
      lead: "Sameer Wagh",
      initials: "SW",
      from: "WhatsApp, 2 BHK in Baner",
      beats: [
        { from: "lead", at: "8:14 am", text: "Is the 2 BHK in Baner still available?" },
        { from: "note", at: "8:26 am", text: "This morning's new enquiries, handed to LUME AI" },
        {
          from: "ai",
          at: "8:27 am",
          text: "Good morning Sameer, yes, the 2 BHKs start at ₹94 lakh. Are you looking to move in soon, or is it an investment?",
        },
        { from: "lead", at: "8:31 am", text: "To live. Need possession before June. Can you do 90?" },
        { from: "note", at: "8:31 am", text: "₹90 lakh isn't on your price list: passed to Vinay" },
        {
          from: "team",
          at: "8:50 am",
          text: "Morning Sameer, Vinay here. Possession is April. See the flat first and let's talk price there. Saturday 11?",
        },
        { from: "lead", at: "8:52 am", text: "Saturday 11 is good. My wife will come too." },
      ],
      states: [
        { from: 0, pill: "New", line: "2 BHK, Baner, on WhatsApp" },
        { from: 2, pill: "Talking", line: "Price from your own list" },
        { from: 4, pill: "Needs you", line: "Asked for a price you didn't set" },
        { from: 6, pill: "Ready for you", line: "Site visit on Saturday, 11 am" },
      ],
    },
    today: [
      {
        who: "Anita Rebello",
        what: "Visited on Sunday, discussing at home",
        when: "1 day late",
        tone: "late",
      },
      { who: "Mohit Arora", what: "Send the 3 BHK floor plan", when: "10:00 am", tone: "due" },
      { who: "Kiran Shenoy", what: "Site visit, tower B", when: "12:00 pm", tone: "call" },
      { who: "Rukhsar Shaikh", what: "New, from the weekend ad", when: "6 min ago", tone: "new" },
    ],
    how: [
      [
        "Portal, ad and referral in one place",
        "Import a CSV or a Google Sheet, take leads from your website form, or type in a referral. LUME catches the buyer who came from two portals.",
      ],
      [
        "One owner per buyer",
        "Share leads out by hand or many at once. Each agent sees their own buyers, and you see all of them.",
      ],
      [
        "Brochures and floor plans from the chat",
        "Keep your PDFs, photos and videos in LUME and send the right one without hunting through a phone's gallery.",
      ],
      [
        "Follow-up that lasts as long as the decision",
        "Set the next message for after the family has talked, after the loan is approved, after Diwali. It comes back on the day.",
      ],
    ],
    fit: [
      "You're a channel partner, brokerage or developer's sales team with leads from more than one place.",
      "Several agents share the work and you need to know who followed up.",
      "Your buyers would rather message than take a call.",
    ],
    notFit: [
      "You need call recording and a power dialler. LUME is built around messages, with calls logged beside them.",
      "You need inventory, agreements and payment schedules in one system.",
    ],
    faq: [
      [
        "What should a real estate CRM have for a small team?",
        "A real estate CRM for a small team needs five things: every portal and ad lead in one list, the budget and area on each, an owner, a date for the next follow-up, and site visits on a calendar. Inventory, agreements and payment schedules matter more to developers than to brokers.",
      ],
      [
        "Can LUME AI negotiate a property price?",
        "No. It quotes only what's on the list you gave it. When a buyer asks for another number, the chat goes to your agent, who decides what to say.",
      ],
      [
        "How do portal leads get into LUME?",
        "By importing the portal's CSV or a Google Sheet, or through a webhook if your portal or form tool can send one. LUME matches the columns and removes duplicates by phone number.",
      ],
      [
        "Can an agent walk away with my buyers?",
        "LUME limits what each role can see and export, and records every export. When someone leaves, their buyers move to a colleague in one step. A number an agent has already saved on their own phone is outside any software's reach.",
      ],
      [
        "Does LUME work for a solo broker?",
        "It does, though it earns its place when two or more people share leads. If you work alone from one phone, a simpler tool may be enough for now.",
      ],
    ],
    related: [
      "/for/interior-designers",
      "/compare/telecrm-alternative",
      "/guides/whatsapp-follow-up-messages",
      "/lead-management-software",
    ],
    demo: "See LUME on your property leads.",
  },
  {
    kind: "industry",
    path: "/for/interior-designers",
    name: "Interior designers",
    title: "CRM for interior designers and studios",
    description:
      "For interior design and architecture studios: enquiries from Instagram, referrals and your website in one list, briefs collected on WhatsApp, meetings booked.",
    keyword: "CRM for interior designers",
    topic: "CRM for interior designers",
    h1: "Design the home. Let LUME remember who asked.",
    lede: "One interior project can be worth a year of small ones, and it often starts with a one-line message. LUME keeps every enquiry with its brief, budget and next step, so a good project never depends on who saw the message first.",
    updated: UPDATED,
    first: "Do you take up 3 BHK projects in Thane?",
    pains: [
      [
        "You're on site, the message is on your phone",
        "Between the carpenter and the client, an enquiry from last Tuesday is now forty chats down.",
      ],
      [
        "Every enquiry asks for a quote first",
        "You can't price a home from one message. But by the time you've asked about size, city and budget over four days, they've met someone else.",
      ],
      [
        "Long decisions go quiet",
        "Possession is in March, so they said they'd write in February. They won't. Somebody has to.",
      ],
    ],
    story: {
      lead: "Devika Raman",
      initials: "DR",
      from: "Instagram profile, 3 BHK",
      beats: [
        { from: "lead", at: "11:08 am", text: "Do you take up 3 BHK projects in Thane?" },
        { from: "note", at: "11:20 am", text: "Added as a lead and handed to LUME AI" },
        {
          from: "ai",
          at: "11:21 am",
          text: "Yes, the studio works in Thane. So the right person can help: roughly how big is the flat, and when do you get possession?",
        },
        {
          from: "lead",
          at: "11:26 am",
          text: "1,150 sq ft, possession in March. Budget around 18 lakh",
        },
        {
          from: "ai",
          at: "11:27 am",
          text: "Thank you, that helps. The first meeting is at the studio or on a call, and it's the best place to talk about what that budget covers. Tuesday at 4 pm or Wednesday at 11 am?",
        },
        { from: "lead", at: "11:30 am", text: "Wednesday at the studio" },
        {
          from: "note",
          at: "11:30 am",
          text: "Meeting booked: Wednesday, 11:00 am. Brief saved on the lead",
        },
      ],
      states: [
        { from: 0, pill: "New", line: "From your Instagram profile" },
        { from: 3, pill: "Talking", line: "1,150 sq ft, March, ₹18 lakh" },
        { from: 6, pill: "Ready for you", line: "Studio meeting, Wednesday" },
      ],
    },
    today: [
      { who: "Rahul Bedi", what: "Waiting for the moodboard", when: "2 days late", tone: "late" },
      { who: "Pooja Hegde", what: "Possession next month, check in", when: "11:30 am", tone: "due" },
      { who: "Adil Merchant", what: "Studio meeting, 4 BHK", when: "3:00 pm", tone: "call" },
      { who: "Shruti Kale", what: "New, referred by a past client", when: "1 hour ago", tone: "new" },
    ],
    how: [
      [
        "The brief, before the first meeting",
        "For the enquiries you hand it, LUME AI asks for the size, the city, the date and the budget in a normal conversation. You walk in knowing which project this is.",
      ],
      [
        "Your fields, your stages",
        "Carpet area, possession date, style, budget. Add the fields your studio works with and the stages a project really goes through.",
      ],
      [
        "The portfolio, ready to send",
        "Keep project PDFs, photos and walkthrough videos in LUME and send the one that matches the brief.",
      ],
      [
        "The long wait, kept for you",
        "Possession in March means a follow-up in January. Set it once, with a note to yourself, and it's on Today that morning.",
      ],
    ],
    fit: [
      "You run a studio with a few people meeting clients, and projects worth several lakhs.",
      "Enquiries come from Instagram, referrals and your website, rarely from one place.",
      "Decisions take weeks or months, and the follow-up matters more than the first reply.",
    ],
    notFit: [
      "You're looking for project management, drawings or vendor payments. LUME stops where the project starts.",
      "You take on two projects a year from people you already know.",
    ],
    faq: [
      [
        "What should a CRM for interior designers track?",
        "A CRM for interior designers should keep the property type, the area, the budget, the possession date and the floor plan beside the conversation, then remind you after the site visit and again after the quote. Drawings and project schedules are better kept in the tools you already use.",
      ],
      [
        "Will LUME AI quote a price for a home?",
        "Only amounts you put on its price list, such as a consultation fee or a starting package. For anything else it collects the brief and books the meeting, so the quote comes from you.",
      ],
      [
        "Can I see which Instagram post brought a project?",
        "A lead from a form or a sheet carries its source with it, down to the campaign if your form records one. For someone who writes on WhatsApp, you pick the source as you add them. Then you can see how many from each became customers.",
      ],
      [
        "Can my site supervisor use LUME on a phone?",
        "Yes. LUME opens in the phone's browser with screens made for a small display. There's nothing to install.",
      ],
      [
        "What if a lead goes quiet for six months?",
        "They stay in the list with everything they told you. Set a follow-up for the month that makes sense, or filter for quiet leads with a budget over a figure and work through them.",
      ],
    ],
    related: [
      "/for/real-estate",
      "/for/weddings-and-events",
      "/guides/how-to-manage-whatsapp-leads",
      "/own-server",
    ],
    demo: "See LUME on your studio's enquiries.",
  },
  ...moreIndustries,
  ...nextIndustries,
];
