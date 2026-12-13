import type { Article } from "./types";

const UPDATED = "2026-12-13";

/** Guides to the work itself: turning an enquiry into a customer, whatever tool is used. */
export const salesGuides: Article[] = [
  {
    kind: "guide",
    path: "/guides/how-to-convert-leads-into-sales",
    name: "Converting leads into sales",
    title: "How to convert leads into sales: 7 plain steps",
    description:
      "How to convert leads into sales when people ask on WhatsApp and then go quiet: reply, ask, show the price, follow up on fixed days, and know when to stop.",
    keyword: "convert leads into sales",
    h1: "How to convert leads into sales, one enquiry at a time",
    lede: "Many enquiries don't end with a no. They go quiet, and nobody writes again. Here are seven steps that a team of two can do every day.",
    published: UPDATED,
    updated: UPDATED,
    blocks: [
      { h2: "How do you convert leads into sales?" },
      {
        answer:
          "Reply the same day, ask two or three questions before you talk about price, give a clear price with one next step, and put a date on the follow-up before you close the chat. Then follow up on that date, several times, with something useful each time, until they buy or say no.",
      },
      { h2: "1. Answer while they still remember asking" },
      {
        p: "Someone who writes to you at 4 pm has often written to others by 4:05. You don't need a perfect answer, only a real one: “Yes, that's available. Is it for yourself?” There's research on this, and where it falls short for WhatsApp, in [how fast to reply to a lead](/guides/how-fast-to-reply-to-a-lead).",
      },
      { h2: "2. Ask before you quote" },
      {
        p: "A price sent in the first reply is easy to compare and easy to forget. Two questions make it their price:",
      },
      {
        table: {
          head: ["If you sell", "Ask first", "Then ask"],
          rows: [
            ["A treatment", "What would you like to change?", "Have you tried anything for it before?"],
            ["A course", "Which class or exam is it for?", "What isn't working at the moment?"],
            ["A home", "To live in, or to invest?", "When do you need to move?"],
            ["A project", "What's the space, and what's the date?", "Have you set a budget?"],
            ["A programme", "What result do you want?", "What stopped you last time?"],
          ],
        },
      },
      { h2: "3. Give the price with one next step" },
      {
        p: "Say the amount, say what it includes, and end with a single easy choice. “The programme is ₹18,000 for three months, with a call each week. Shall I keep a slot on Thursday at 6, or is Saturday better?” A price with no question after it is where most chats end.",
      },
      { h2: "4. Put a date on it before you close the chat" },
      {
        p: "This is the step that changes the numbers. Before you leave any conversation, write down the day you'll write again. If there's no date, there's no follow-up, only a good intention. A notebook works. So does [a lead tracker in a sheet](/guides/google-sheets-lead-tracker).",
      },
      { h2: "5. Follow up on fixed days, and bring something" },
      {
        table: {
          head: ["Day", "What to send"],
          rows: [
            ["1", "The answer to the question they left open"],
            ["3", "One proof: a photo, a result or a customer's words, with permission"],
            ["7", "A smaller first step: a trial, a visit, a first instalment"],
            ["14", "A real reason to decide: a start date, the last slot, a price that ends"],
            ["30", "A kind goodbye that leaves the door open"],
          ],
          note: "The words for each are in [30 WhatsApp follow-up messages](/guides/whatsapp-follow-up-messages). Never invent a deadline. People check.",
        },
      },
      { h2: "6. Hear the real objection" },
      {
        ul: [
          "**“I'll think about it”** usually means a question they didn't ask. Try: “Of course. Is it the timing, the price, or something you're not sure about?”",
          "**“It's too expensive”** means compared with something. Ask what they're comparing it with before you offer a discount.",
          "**“I'll ask my husband, wife or partner”** is often true. Offer a message or a call that includes them.",
          "**Silence** isn't a no. It's a busy week. Write again on the date you set.",
        ],
      },
      { h2: "7. Know when to stop" },
      {
        p: "If someone says no, thank them and stop the same minute. If five messages over a month got no reply, close the lead and note the reason. A short, honest list is worth more than a long one nobody opens.",
      },
      { h2: "Three numbers that show where you lose people" },
      {
        ol: [
          "**Answered the same day**, out of all enquiries. If it's low, fix this first.",
          "**Had a second message from you**, out of those who went quiet.",
          "**Bought**, by where they came from. One good source can be worth more than three busy ones.",
        ],
      },
      { h2: "When the steps are right and there isn't time" },
      {
        p: "Past about a hundred enquiries a month, remembering becomes the work. [Lead management software](/lead-management-software) keeps the date, the owner and the chat together, so each morning starts with the list of people to write to. In LUME, you can also hand a group of leads to [LUME AI](/lume-ai), which follows up inside your prices and your times, and passes the conversation to a person when it should.",
      },
    ],
    faq: [
      [
        "How many follow-ups does it take to convert a lead?",
        "Plan for five over about a month, each with something new in it. People often go quiet because of a busy week, not a decision, and a fifth polite message costs you a minute.",
      ],
      [
        "What is a good lead conversion rate?",
        "It depends so much on the price and the source that other people's figures don't help. Measure your own for one month, then try to beat it. A referral will nearly always convert better than an ad.",
      ],
      [
        "How do I convert leads into sales on WhatsApp without annoying people?",
        "Bring something useful each time, leave a few days between messages, and make it easy to say no. What annoys people is the same message twice, or one that ignores what they told you.",
      ],
      [
        "Should I call or message a new lead?",
        "Answer where they wrote. If they messaged, message, and offer a call when the question needs one. If they left a number on a form, call first and send a message straight after if they don't pick up.",
      ],
    ],
    related: [
      "/guides/whatsapp-follow-up-messages",
      "/guides/how-fast-to-reply-to-a-lead",
      "/guides/real-estate-lead-follow-up",
      "/lead-management-software",
      "/tools/missed-lead-calculator",
    ],
    demo: "See who to write to today, in LUME.",
  },
  {
    kind: "guide",
    path: "/guides/real-estate-lead-follow-up",
    name: "Real estate lead follow-up",
    title: "Real estate lead follow-up: scripts and schedule",
    description:
      "A real estate lead follow-up schedule for brokers and channel partners in India, with WhatsApp scripts for portal leads, site visits, price talks and silence.",
    keyword: "real estate lead follow-up",
    h1: "Real estate lead follow-up: what to send, and on which day",
    lede: "A buyer takes weeks to decide and talks to several brokers on the way. You can't control the price or the possession date. You can be the one who remembered what they said.",
    published: UPDATED,
    updated: UPDATED,
    blocks: [
      { h2: "How should you follow up a real estate lead?" },
      {
        answer:
          "Reply the same hour with one matching home and two questions: budget, and when they want to move. Offer two times for a site visit within three days. Write the same evening after the visit, again in three days, then once a week with something new, until they book somewhere or ask you to stop.",
      },
      { h2: "The schedule, from portal lead to booking" },
      {
        table: {
          head: ["When", "What to do", "What to write down"],
          rows: [
            [
              "Within the hour",
              "Answer the exact flat they asked about",
              "Budget, area, size, to live or invest",
            ],
            ["Same day", "Offer two visit times", "The date, and who's coming"],
            ["The evening before", "Location pin, your name and number", "Anything they asked to see"],
            ["Same evening", "Ask what they liked and what they didn't", "Their words, not yours"],
            ["Day 3", "Answer the one doubt they raised", "The real objection"],
            ["Weekly", "One new thing: a floor, a price sheet, a loan answer", "The next date"],
            ["Day 45", "Ask whether they're still looking", "Open, later or closed"],
          ],
        },
      },
      { h2: "Scripts for the first day" },
      {
        messages: [
          {
            when: "A portal lead",
            text: "Good morning [name], this is [your name]. The [size] in [project] you asked about is available, from [price]. Is it to live in or to invest? If you tell me your budget, I'll send only what fits.",
          },
          {
            when: "They asked only “price?”",
            text: "Hello [name], the [size] starts at [price], and the final amount depends on floor and facing. When are you hoping to move? That decides which tower makes sense.",
          },
          {
            when: "They didn't pick up your call",
            text: "Hello [name], I tried calling about the flat in [area]. No hurry. Here are the plan and the price. Is it easier to talk this evening or tomorrow?",
          },
          {
            when: "Offering a site visit",
            text: "The sample flat is open this week. Would Saturday at 11 or Sunday at 5 suit you and the family? It takes about 40 minutes, and I'll send the location.",
          },
        ],
      },
      { h2: "Scripts around the site visit" },
      {
        messages: [
          {
            when: "The evening before",
            text: "Looking forward to meeting you tomorrow at [time], [name]. Here's the location: [link]. Parking is at [gate]. I'm on this number if you're running late.",
          },
          {
            when: "The same evening",
            text: "Thank you for coming today. What did the family like most, and what would you change? If it's the [view, size or price], I have one more to show you.",
          },
          {
            when: "They didn't come",
            text: "Hello [name], missed you today. I hope all is well. Shall I keep [day] at [time] instead, or is another week better?",
          },
        ],
      },
      { h2: "Scripts for the weeks after" },
      {
        messages: [
          {
            when: "Discussing at home",
            text: "Hello [name], did you get a chance to talk it over? If it helps, I can send the monthly payment for the [size] with [amount] down.",
          },
          {
            when: "The price is too high",
            text: "I understand. What figure would make it a yes? I can't promise it, and I'd like to ask the developer with a clear number.",
          },
          {
            when: "Comparing with another project",
            text: "That's a good project too. Two things worth checking in both: the carpet area on the agreement, and the possession date on the RERA page. Shall I send you both for this one?",
          },
          {
            when: "Waiting for the loan",
            text: "Hello [name], has the bank come back to you? If they've asked for papers on the property, tell me which ones and I'll send them today.",
          },
          {
            when: "Quiet for three weeks",
            text: "Hello [name], are you still looking in [area], or has something worked out? Either is good news. If you're still looking, I'll send only what's new.",
          },
        ],
      },
      { h2: "Five things brokers forget to write down" },
      {
        ul: [
          "Who really decides, and whether they've seen it yet",
          "Why they're moving: a school, a job or rent going up",
          "The price they first said, before they learnt yours",
          "Which other projects they've visited",
          "The date you promised to write next",
        ],
      },
      { h2: "A sheet, or something that reminds you?" },
      {
        p: "With thirty open buyers, [a free lead tracker](/guides/google-sheets-lead-tracker) sorted by next follow-up is enough. With three agents and three portals, two people will message the same buyer, and the Sunday visitors won't hear from anyone on Wednesday. That's what [a real estate CRM with WhatsApp](/for/real-estate) is for.",
      },
    ],
    faq: [
      [
        "How often should real estate lead follow-up happen?",
        "Every two or three days in the first week, then weekly while they're looking, then once a month if they've said “later”. If you have nothing new to say, find something before you write.",
      ],
      [
        "What should I send after a site visit?",
        "A short message the same evening that asks what they liked and what they didn't. Keep the brochure and the price sheet for the next day, and shape them to the answer.",
      ],
      [
        "How do I follow up old real estate leads?",
        "Start with those who visited a site in the last six months. Ask if they're still looking, and offer one specific home that matches what they told you. A general “new launch” message to everyone gets ignored.",
      ],
      [
        "Is real estate lead follow-up on WhatsApp allowed?",
        "People who enquired expect a reply. Keep to what they asked about, stop when they ask, and don't message bought lists. Follow-up works with people who know who you are.",
      ],
    ],
    related: [
      "/for/real-estate",
      "/guides/how-to-convert-leads-into-sales",
      "/guides/whatsapp-follow-up-messages",
      "/guides/facebook-lead-ads-to-whatsapp",
    ],
    demo: "See your buyers and site visits in LUME.",
  },
  {
    kind: "guide",
    path: "/guides/admission-enquiry-form",
    name: "Admission enquiry form",
    title: "Admission enquiry form: format and free template",
    description:
      "A one-page admission enquiry form and register for schools, colleges and coaching classes: which questions to ask, a Word and Excel template, and what to do next.",
    keyword: "admission enquiry form",
    h1: "An admission enquiry form that parents will finish",
    lede: "Most forms ask for the father's occupation and forget to ask when the student wants to start. This one fits on a page, takes two minutes, and ends with the date you'll call.",
    published: UPDATED,
    updated: UPDATED,
    blocks: [
      { h2: "What should an admission enquiry form have?" },
      {
        answer:
          "An admission enquiry form needs the student's name and class, the course they want, a parent's name and WhatsApp number, how they heard of you, when they'd like to start, and permission to contact them. Add one line for staff: who spoke to them, and the date of the next follow-up.",
      },
      {
        files: [
          {
            file: "/templates/admission-enquiry-form.docx",
            name: "Admission enquiry form",
            about: "Word, one page. Add your logo and print it, or save it as a PDF.",
          },
          {
            file: "/templates/admission-enquiry-register.xlsx",
            name: "Admission enquiry register",
            about: "Excel or Google Sheets. One row for each enquiry, and it shows whose turn it is.",
          },
        ],
      },
      { h2: "The format, question by question" },
      {
        table: {
          head: ["Ask", "Why", "Keep it?"],
          rows: [
            ["Student's name and present class", "You'll use the name in every message", "Always"],
            ["School or college now", "Tells you the syllabus and the timings", "Always"],
            ["Course, subject or exam", "Decides who should speak to them", "Always"],
            ["Parent's name and WhatsApp number", "The person who decides, on the app they read", "Always"],
            ["When would you like to start?", "Separates this week from next year", "Always"],
            ["Days and times that suit", "Saves the call where nothing fits", "For classes with batches"],
            ["How did you hear of us?", "Shows which board or ad is worth paying for", "Always"],
            [
              "Full address, occupation, marks",
              "Nobody enrols because you asked",
              "At admission, not before",
            ],
          ],
        },
      },
      { h2: "The line about permission" },
      {
        p: "India's data protection law expects a clear purpose and consent when you collect personal details, and a child's details call for a parent's agreement. One honest sentence above the signature is a good start:",
      },
      {
        messages: [
          {
            when: "For the form",
            text: "I agree that [institute] may contact me by phone and WhatsApp about admission for this student. I can ask for these details to be deleted at any time.",
          },
        ],
      },
      {
        p: "This isn't legal advice. [The DPDP Act and your lead data](/guides/dpdp-act-lead-data) explains the dates and the basics.",
      },
      { h2: "Paper, Google Form or WhatsApp?" },
      {
        table: {
          head: ["", "Good for", "Watch out for"],
          rows: [
            [
              "Paper at the desk",
              "Walk-ins, who'll talk while they write",
              "Type it into the register the same day",
            ],
            [
              "Google Form",
              "Your website, Instagram and open days",
              "Answers land in a sheet nobody opens. Put a name on it",
            ],
            [
              "WhatsApp",
              "Parents who'd rather not fill in anything",
              "Ask the five questions one or two at a time",
            ],
          ],
        },
      },
      {
        p: "To let people start on WhatsApp, make [a link with the first message already typed](/tools/whatsapp-link-generator): “Hello, I'd like to ask about admission for class [ ].”",
      },
      { h2: "How to use the register" },
      {
        ol: [
          "Enter each enquiry the day it comes, from paper, phone or WhatsApp.",
          "Give it one counsellor's name.",
          "Set the next follow-up before you close the file. The last column then says who is late.",
          "Each morning, filter that column for LATE, then for TODAY, and work through them.",
        ],
      },
      { h2: "The form is the easy part" },
      {
        p: "What fills a batch is the second and third message. [This 21-day plan](/guides/admission-enquiry-follow-up) has the words for each one. When the register has hundreds of rows and three counsellors, see [how LUME works for coaching institutes](/for/coaching-institutes).",
      },
    ],
    faq: [
      [
        "Can I use this admission enquiry form for a school?",
        "Yes. The Word file works for schools, colleges, coaching classes and computer institutes. Change the list of courses, add your logo, and remove any question you won't act on.",
      ],
      [
        "Is the template free?",
        "Yes, with no sign-up and no LUME name on the form itself. Change it as you like.",
      ],
      [
        "What is the difference between an enquiry form and an admission form?",
        "An enquiry form is for someone deciding. It should be short. An admission form is for someone who has decided, and can ask for documents, marks and addresses.",
      ],
      [
        "How do I make an admission enquiry form in Google Forms?",
        "Create a form, copy the questions in the table above, make the phone number and the course compulsory, and link it to a Google Sheet. Then add a column for the next follow-up date in that sheet.",
      ],
    ],
    related: [
      "/guides/admission-enquiry-follow-up",
      "/for/coaching-institutes",
      "/for/education-consultants",
      "/guides/google-sheets-lead-tracker",
    ],
    demo: "When the register gets long, see LUME.",
  },
  {
    kind: "guide",
    path: "/guides/wati-vs-aisensy-vs-interakt",
    name: "WATI vs AiSensy vs Interakt",
    title: "WATI vs AiSensy vs Interakt: prices and fit",
    description:
      "WATI, AiSensy and Interakt compared from their own pricing pages: users, add-ons, message rates and who each suits, by a company that sells something different.",
    keyword: "WATI vs AiSensy vs Interakt",
    h1: "WATI vs AiSensy vs Interakt: which one suits you?",
    lede: "All three put your WhatsApp number on Meta's official platform and give a team one inbox. They differ in who they're made for, what costs extra, and how much each message costs.",
    published: UPDATED,
    updated: UPDATED,
    blocks: [
      { h2: "Which is better: WATI, AiSensy or Interakt?" },
      {
        answer:
          "Choose AiSensy for WhatsApp campaigns at the lowest starting price. Choose Interakt for an online store, or when many people need logins, because agents are unlimited. Choose WATI for a team inbox across several channels with AI agents, if you can pay more as the team grows. All three start from messages, not from a list of leads with follow-up dates.",
      },
      { h2: "The three, side by side" },
      {
        table: {
          head: ["", "WATI", "AiSensy", "Interakt"],
          rows: [
            [
              "Starting price",
              "₹2,699 a month, billed quarterly",
              "Free plan, then ₹1,500 a month",
              "₹2,799 a month for WhatsApp and Instagram. A ₹999 plan is listed as Instagram only",
            ],
            ["Next plans", "₹5,799 and ₹16,799", "₹3,200 and ₹9,100", "₹3,799, then on request"],
            [
              "Users",
              "3 on the first plan, with none to add. Then 5, with more at ₹1,299 or ₹2,199 each",
              "Extra agents at ₹750 a seat",
              "Unlimited agents. On the ₹999 plan, all with the owner role",
            ],
            [
              "Chatbot and AI",
              "AI agents by plan, with monthly credits",
              "Chatbot flows ₹2,500 and AI agent ₹1,350 a month extra",
              "AI agent is an add-on",
            ],
            [
              "Pipeline and stages",
              "Not a separate product on its pricing page",
              "Not on its pricing page",
              "Sales CRM add-on, ₹2,499 a month for 5 agents",
            ],
            ["Marketing message, India", "“Standard rates”", "₹1.09", "₹0.949 to ₹0.958"],
          ],
          note: "Monthly prices before tax where the page says so, read on each company's own page on 13 December 2026. Meta's own marketing rate is ₹0.8631. [How message charges work](/guides/whatsapp-business-api-pricing-india).",
        },
      },
      { h2: "What the same team would pay" },
      {
        p: "Take five people who send no campaigns and mostly reply. These are software prices only, without messages:",
      },
      {
        table: {
          head: ["Tool", "Plan that fits five people", "A month"],
          rows: [
            ["WATI", "The second plan, with 5 users", "₹5,799"],
            [
              "AiSensy",
              "Depends on how many agents your plan includes. Extra seats are ₹750 each",
              "Ask for the total with five seats",
            ],
            ["Interakt", "₹2,799 plan with unlimited agents", "₹2,799, plus ₹2,499 if you add the Sales CRM"],
          ],
        },
      },
      { h2: "Who should choose each" },
      {
        ul: [
          "**AiSensy:** a brand with a list of customers who agreed to hear from it, and a marketing person who plans campaigns. More: [AiSensy and LUME](/compare/aisensy-alternative).",
          "**Interakt:** an online shop that wants order messages and Instagram automation, with a support team of any size. More: [Interakt and LUME](/compare/interakt-alternative).",
          "**WATI:** a company that answers many customers on several channels and wants AI agents and integrations. More: [WATI and LUME](/compare/wati-alternative).",
        ],
      },
      { h2: "When none of the three fits" },
      {
        p: "All three start from the message. If your trouble is the person, who asked three weeks ago, was quoted, and hasn't heard from anyone since, you need a list with owners and dates first and an inbox second. The question then isn't WATI vs AiSensy vs Interakt but whether you want [a different kind of tool](/whatsapp-crm). LUME is one of those. For a wider list, see [nine WhatsApp CRMs compared](/guides/best-whatsapp-crm-india).",
      },
      { h2: "Four questions for any sales call" },
      {
        ol: [
          "What do you charge for each message, and how is that different from Meta's rate card?",
          "What's the total for this number of people, with the chatbot and the AI included?",
          "If a customer leaves, how do their chats and their number go with them?",
          "Can the phone keep using [the WhatsApp Business app on the same number](/guides/whatsapp-coexistence)?",
        ],
      },
    ],
    faq: [
      [
        "Is AiSensy cheaper than WATI?",
        "On the starting price, yes: ₹1,500 a month against ₹2,699. Add a chatbot, an AI agent or more seats to AiSensy and the gap closes. Compare the total for your own team, and the rate for each message.",
      ],
      [
        "Is Interakt better than AiSensy for a large team?",
        "Interakt lists unlimited agents on its plans, while AiSensy charges for seats beyond those included. For ten or more people who only reply, that usually makes Interakt cheaper.",
      ],
      [
        "Can I switch from WATI to AiSensy or Interakt and keep my number?",
        "Yes. A number on the WhatsApp Business Platform can move between providers. Plan a quiet day for it, export your contacts and chats first, and check which templates move with you.",
      ],
      [
        "Who wrote this comparison?",
        "LUME did. LUME sells lead management with WhatsApp inside, not a campaign platform, so it competes with these three only for some buyers. Prices come from their own pages, linked below.",
      ],
    ],
    related: [
      "/guides/best-whatsapp-crm-india",
      "/compare/wati-alternative",
      "/compare/aisensy-alternative",
      "/compare/interakt-alternative",
    ],
    sources: [
      { label: "WATI pricing", url: "https://www.wati.io/pricing/" },
      { label: "AiSensy pricing", url: "https://aisensy.com/pricing" },
      { label: "Interakt pricing", url: "https://www.interakt.shop/pricing/" },
      {
        label: "Meta: pricing on the WhatsApp Business Platform",
        url: "https://developers.facebook.com/documentation/business-messaging/whatsapp/pricing",
      },
    ],
    demo: "If it's follow-up you need, see LUME.",
  },
];
