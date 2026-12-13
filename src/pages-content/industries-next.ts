import type { Industry } from "./types";

const UPDATED = "2026-12-13";

/** Two more trades that live on follow-up (see industries.ts for the rules they follow). */
export const nextIndustries: Industry[] = [
  {
    kind: "industry",
    path: "/for/insurance-and-loans",
    name: "Insurance and loans",
    title: "CRM for insurance agents and loan DSAs",
    description:
      "For insurance advisers, brokers and loan DSAs: every enquiry in one list, renewals and papers followed up on the day, and WhatsApp beside each customer.",
    keyword: "CRM for insurance agents",
    topic: "CRM for insurance agents and loan DSAs",
    h1: "They said “call me after the 5th.” Who will?",
    lede: "Nobody buys a policy or a loan in one message. They ask, compare, look for papers and go quiet. LUME keeps each enquiry with its owner, what's missing and the day you promised to write, so “after the 5th” really happens.",
    updated: UPDATED,
    first: "What's the premium for a family of four?",
    pains: [
      [
        "“Later” has no date",
        "After salary day, after the bonus, after the old policy ends. Each one is a real sale, and it lives in somebody's memory.",
      ],
      [
        "Papers come in pieces",
        "The PAN today, the salary slip on Friday, the bank statement never. Without a list, nobody knows which file is waiting for what.",
      ],
      [
        "Renewals you hear about too late",
        "The customer you signed last year renews with whoever wrote to them first this year.",
      ],
    ],
    story: {
      lead: "Harshad Kamble",
      initials: "HK",
      from: "WhatsApp, family health cover",
      beats: [
        { from: "lead", at: "6:40 pm", text: "What's the premium for a family of four?" },
        { from: "note", at: "6:52 pm", text: "Added as a lead and handed to LUME AI" },
        {
          from: "ai",
          at: "6:53 pm",
          text: "Good evening Harshad. It depends on ages and the cover you want. May I have the four ages and your city? Farah, the adviser, will then prepare the quotes.",
        },
        { from: "lead", at: "7:05 pm", text: "38, 35, 9, 4. Pune. My father has diabetes, can he be added?" },
        { from: "note", at: "7:05 pm", text: "A health question: passed to Farah" },
        {
          from: "team",
          at: "7:20 pm",
          text: "Hello Harshad, Farah here. I can quote it both ways, with him on the same policy or on one of his own. Can I explain on a call tomorrow at 6?",
        },
        { from: "lead", at: "7:24 pm", text: "Yes, 6 is fine" },
      ],
      states: [
        { from: 0, pill: "New", line: "Family health cover, on WhatsApp" },
        { from: 2, pill: "Talking", line: "Ages and city asked" },
        { from: 4, pill: "Needs you", line: "Asked about a parent's health" },
        { from: 6, pill: "Ready for you", line: "Call tomorrow, 6 pm" },
      ],
    },
    today: [
      { who: "Prakash Jadhav", what: "Salary slip still missing", when: "2 days late", tone: "late" },
      { who: "Sunita Menon", what: "Said to write after the 5th", when: "10:30 am", tone: "due" },
      { who: "Yusuf Merchant", what: "Call about two quotes", when: "6:00 pm", tone: "call" },
      { who: "Divya Nambiar", what: "New, home loan enquiry", when: "9 min ago", tone: "new" },
    ],
    how: [
      [
        "A date on every “later”",
        "Set the next message for after salary day or 45 days before a renewal. It comes back to the right person that morning.",
      ],
      [
        "See what each file is waiting for",
        "Add your own fields for the insurer or bank and the amount, and a choice such as Papers: waiting or complete. Filter by waiting, and you know who to chase.",
      ],
      [
        "The whole chat with the customer",
        "With your WhatsApp Business number connected, messages and documents sent on WhatsApp sit on the lead, not on one agent's phone.",
      ],
      [
        "Advice stays with people",
        "LUME AI can ask for ages, city or loan amount and offer times for a call. It's told to leave questions about health and investments to your team.",
      ],
    ],
    fit: [
      "You're an adviser, a broker or a DSA with a small team and leads from several places.",
      "Your sales wait for papers, pay days or renewal dates.",
      "Customers send you documents and questions on WhatsApp.",
    ],
    notFit: [
      "You need quotes, policy issue or loan processing inside the same system. LUME looks after the enquiry, not the policy.",
      "You run a calling floor and need a dialler with call recording.",
    ],
    faq: [
      [
        "What should a CRM for insurance agents do?",
        "A CRM for insurance agents should keep each person with their cover, ages, insurer and renewal date, remind you before that date, and hold the papers and messages in one place. It should also show each agent only what they need, because these are private details.",
      ],
      [
        "Can a loan DSA use LUME?",
        "Yes. Use stages such as enquiry, papers, sent to bank, approved and paid out, and add fields for the bank, the amount and the missing papers. LUME doesn't connect to banks' systems, so the status is updated by your team.",
      ],
      [
        "Will LUME remind me about policy renewals?",
        "Yes, if the date is on the lead. Set the next follow-up for as many days before the renewal as you like. It appears on that person's Today when it's due.",
      ],
      [
        "Does LUME AI give advice on policies or loans?",
        "No. It collects the basics, answers from what you've told it and offers times for a call. It's told to leave questions about health, investments and complaints to a person. Check your insurer's or bank's own rules on messages too.",
      ],
      [
        "Where are my customers' documents kept?",
        "On your own LUME server, in your business's database and files, not in a shared system. Roles decide who can open a lead, and exports are recorded.",
      ],
    ],
    related: [
      "/compare/telecrm-alternative",
      "/compare/leadsquared-alternative",
      "/guides/dpdp-act-lead-data",
      "/guides/how-to-convert-leads-into-sales",
    ],
    demo: "See LUME on your own enquiries and renewals.",
  },
  {
    kind: "industry",
    path: "/for/education-consultants",
    name: "Education consultants",
    title: "CRM for education consultants and study abroad",
    description:
      "For study-abroad and admission consultants: every student's country, intake, test and papers in one list, parents kept informed, and no deadline found too late.",
    keyword: "CRM for education consultants",
    topic: "CRM for education consultants",
    h1: "One student, nine months, a hundred small promises.",
    lede: "A student asks in December and flies in September. In between come tests, shortlists, offers and a worried parent. LUME keeps the dates and the conversation in one place, and tells each counsellor who needs a message today.",
    updated: UPDATED,
    first: "Which country is best for MS with 7.8 CGPA?",
    pains: [
      [
        "The first question is enormous",
        "“Which country is best?” takes an hour to answer properly, so it waits. The student asks the next consultant meanwhile.",
      ],
      [
        "Two people to keep happy",
        "The student writes at midnight and the parent calls at nine. If their answers don't match, trust goes.",
      ],
      [
        "Deadlines hidden in chats",
        "Test on the 14th, transcript by Friday, deposit by month end. Each is in a different conversation on a different phone.",
      ],
    ],
    story: {
      lead: "Ishita Deshmukh",
      initials: "ID",
      from: "Instagram, masters abroad",
      beats: [
        { from: "lead", at: "11:08 pm", text: "Which country is best for MS with 7.8 CGPA?" },
        {
          from: "note",
          at: "9:35 am",
          text: "Added as a lead, and handed to LUME AI with last night's others",
        },
        {
          from: "ai",
          at: "9:36 am",
          text: "Good morning Ishita. It depends on the subject, the budget and when you want to start. Which subject is it, and have you taken IELTS or GRE yet?",
        },
        { from: "lead", at: "9:50 am", text: "Data science. IELTS 7, no GRE. Sept 2027" },
        {
          from: "ai",
          at: "9:51 am",
          text: "Thank you, that helps. A counsellor can go through countries and costs with you in 30 minutes. Today at 5 or tomorrow at 11?",
        },
        { from: "lead", at: "9:55 am", text: "Today 5. Can my mother join?" },
        { from: "note", at: "9:55 am", text: "Call booked for 5:00 pm. Her mother will join" },
      ],
      states: [
        { from: 0, pill: "New", line: "Masters abroad, from Instagram" },
        { from: 2, pill: "Talking", line: "Data science, September 2027" },
        { from: 6, pill: "Ready for you", line: "Call today, 5:00 pm, with her mother" },
      ],
    },
    today: [
      { who: "Arnav Kulkarni", what: "Transcript still missing", when: "3 days late", tone: "late" },
      { who: "Sneha Pillai", what: "IELTS was yesterday, ask how it went", when: "10:00 am", tone: "due" },
      { who: "Faizan Qureshi", what: "Shortlist call with his father", when: "4:00 pm", tone: "call" },
      { who: "Lavanya Reddy", what: "New, from the college fair", when: "20 min ago", tone: "new" },
    ],
    how: [
      [
        "Your stages, from enquiry to visa",
        "Name them the way you work: enquiry, counselling, test, shortlist, applied, offer, visa. See how many students are in each, and who has been there too long.",
      ],
      [
        "Fields for what matters",
        "Country, subject, intake, score and budget sit on the student, so anyone can pick up the conversation.",
      ],
      [
        "Dates that come back",
        "Put the test, the paper and the deposit on follow-ups. Each one lands on the counsellor's Today that morning.",
      ],
      [
        "Fairs and seminars without the pile of forms",
        "Import the sheet from a fair, let LUME find the duplicates, and share the names between counsellors the same evening.",
      ],
    ],
    fit: [
      "You advise on study abroad, entrance exams or college admissions, with two or more counsellors.",
      "Students come from Instagram, fairs, schools and referrals.",
      "The relationship lasts months and runs on WhatsApp.",
    ],
    notFit: [
      "You need university applications, document checks and commissions tracked in one system. LUME handles the enquiry and the follow-up.",
      "You want a portal where students upload documents and see their status.",
    ],
    faq: [
      [
        "What should a CRM for education consultants do?",
        "A CRM for education consultants should keep the country, the intake, the test score and the budget on each student, remind the counsellor before every deadline, and hold the student's and the parent's messages in one place. Application tracking with universities is a separate job, done by specialised tools.",
      ],
      [
        "Can LUME handle both the student and the parent?",
        "Yes, as two leads. A WhatsApp chat belongs to one number, so add the parent as a lead of their own with the student's name in the notes. You can also keep the parent's number in a field on the student, for calls.",
      ],
      [
        "Does LUME suggest universities or countries?",
        "No. That's your knowledge. LUME AI can ask for the subject, the scores and the intake, answer what you've told it about your services, and offer times for a counselling call.",
      ],
      [
        "Can I bring the list from a college fair?",
        "Yes. Import it as a CSV or a Google Sheet. LUME matches the columns, fixes the phone numbers and shows who's already on your list, so a student who met you twice gets one message.",
      ],
      [
        "Can counsellors see only their own students?",
        "Yes. A role can limit a person to their own leads, and can hide phone numbers or stop exports. When a counsellor leaves, their students move to a colleague in one step.",
      ],
    ],
    related: [
      "/for/coaching-institutes",
      "/guides/admission-enquiry-form",
      "/guides/admission-enquiry-follow-up",
      "/compare/leadsquared-alternative",
    ],
    demo: "See LUME with your own students.",
  },
];
