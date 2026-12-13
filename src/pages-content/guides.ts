import { moreGuides } from "./guides-more";
import { appGuides } from "./guides-app";
import { nextGuides } from "./guides-next";
import { salesGuides } from "./guides-sales";
import { tradeGuides } from "./guides-trade";
import type { Article } from "./types";

const UPDATED = "2026-12-13";

/** Guides: useful whether or not the reader ever buys LUME. Facts about WhatsApp and the law carry their source. */
export const guides: Article[] = [
  {
    kind: "guide",
    path: "/guides/how-to-manage-whatsapp-leads",
    name: "How to manage WhatsApp leads",
    title: "How to manage WhatsApp leads without losing any",
    description:
      "A simple daily routine for WhatsApp leads: five labels, one rule before you close a chat, a 14-day follow-up plan, and the signs you've outgrown doing it by hand.",
    keyword: "manage WhatsApp leads",
    h1: "How to manage WhatsApp leads without losing any",
    lede: "You don't need software to start. You need five labels, one rule and fifteen minutes a day. Here's the routine, and how to tell when it stops being enough.",
    published: UPDATED,
    updated: UPDATED,
    blocks: [
      { h2: "What's the best way to manage leads on WhatsApp?" },
      {
        answer:
          "Give every chat a label for its stage, and never close a chat without writing down when you'll message next. Check that list each morning before you open new messages. The habit matters more than the tool: most WhatsApp leads are lost because nobody set a next step, not because anyone said no.",
      },
      { h2: "Step 1: set up five labels" },
      {
        p: "In the WhatsApp Business app, open a chat's menu and choose **Label chat**. Use these five, in this order. More than that and you'll stop using them.",
      },
      {
        table: {
          head: ["Label", "It means", "Your next move"],
          rows: [
            ["New", "They wrote, you haven't answered", "Answer today"],
            ["Talking", "You're in a conversation", "Answer their last question, ask one back"],
            ["Price sent", "They know what it costs", "Follow up in 2 days"],
            ["Waiting", "They gave you a date or a reason", "Write on that date"],
            ["Won / closed", "They bought, or said no", "Thank them either way"],
          ],
        },
      },
      { h2: "Step 2: one rule before you close a chat" },
      {
        p: "**No chat is closed without a next date.** Put it in your calendar, a notebook or [a simple sheet](/guides/google-sheets-lead-tracker): name, what they want, when you'll write. “They'll get back to me” isn't a date.",
      },
      { h2: "Step 3: fifteen minutes each morning" },
      {
        ol: [
          "Open your list of dates. Message everyone due today, before you look at anything new.",
          "Open the **New** label and answer all of it, even if the answer is “I'll send details by 4”.",
          "Open **Price sent** and find anyone older than two days. Write to them.",
          "Look at **Waiting** once a week for dates that have quietly passed.",
        ],
      },
      { h2: "Step 4: a 14-day follow-up plan" },
      {
        p: "Most people need more than one message and don't mind being asked politely. Spread them out, and make each one useful.",
      },
      {
        table: {
          head: ["Day", "What to send"],
          rows: [
            ["0", "Answer their question and ask one of your own"],
            ["1", "A photo, a page or a short video that helps them picture it"],
            ["3", "“Did you get a chance to look? Happy to answer anything.”"],
            ["7", "Something new: a date, a batch, a slot, an example"],
            ["14", "A kind last message that leaves the door open"],
          ],
          note: "Ready to copy: [WhatsApp follow-up messages](/guides/whatsapp-follow-up-messages).",
        },
      },
      { h2: "When two people share the number" },
      {
        p: "Agree on who answers new chats on which day. Write the person's initials at the start of the label, or keep a shared sheet. Read [how to use one WhatsApp number with several people](/guides/whatsapp-business-multiple-users) before you hand the phone around.",
      },
      { h2: "Five signs you've outgrown doing it by hand" },
      {
        ul: [
          "Somebody asks “what happened to that lead?” and nobody knows.",
          "Two people message the same person on the same day.",
          "You pay for ads but can't say how many of those leads were answered.",
          "One team member's phone is the only place some customers exist.",
          "You find a message from last week that you never saw.",
        ],
      },
      {
        p: "Any two of these, and a tool will pay for itself. That's what [WhatsApp lead management](/whatsapp-lead-management) in LUME is for: the same routine, with the dates, the names and the reminders kept for you.",
      },
    ],
    faq: [
      [
        "How many WhatsApp leads can one person handle?",
        "It depends on how much conversation each sale takes. Once a person has more open chats than they can read through in fifteen minutes, some will be missed, and it's time to share them out or use a tool.",
      ],
      [
        "Should I use WhatsApp labels or a spreadsheet?",
        "Use both at first. Labels show the stage and the sheet holds the date. Labels alone can't remind you, and a sheet alone is easy to forget to open.",
      ],
      [
        "How many times should I follow up on WhatsApp?",
        "Four or five useful messages over two weeks is reasonable for someone who wrote to you first. Stop at once if they ask you to, and don't send the same “any update?” twice.",
      ],
    ],
    related: [
      "/guides/whatsapp-business-app-setup",
      "/guides/whatsapp-follow-up-messages",
      "/guides/whatsapp-business-multiple-users",
      "/whatsapp-lead-management",
      "/tools/missed-lead-calculator",
    ],
    demo: "Rather have it remembered for you?",
  },
  {
    kind: "guide",
    path: "/guides/whatsapp-follow-up-messages",
    name: "WhatsApp follow-up messages",
    title: "30 WhatsApp follow-up messages for clients",
    description:
      "WhatsApp follow-up messages for leads who went quiet: after the price, after a visit, after a missed call, and the last one. Copy, change the brackets, send.",
    keyword: "WhatsApp follow-up messages",
    h1: "30 WhatsApp follow-up messages you can copy",
    lede: "Press copy, change what's in the brackets, and send. They're short on purpose: a follow-up should feel like a person remembering, not a campaign.",
    published: UPDATED,
    updated: UPDATED,
    blocks: [
      { h2: "What makes a good follow-up message?" },
      {
        answer:
          "A good WhatsApp follow-up is under 40 words, mentions something the person told you, gives them a reason to reply now, and asks one easy question. Avoid “any update?” and “just checking in”: they ask the reader to do the work. Offer a fact, a date or a choice instead.",
      },
      { h2: "The first reply" },
      {
        messages: [
          {
            when: "Answering a price question",
            text: "Hi [name], thanks for writing. [Service] is [price], and that includes [what's included]. Is this for yourself or someone else?",
          },
          {
            when: "When you need a little time",
            text: "Hi [name], got your message. I'm with a client till [time] and will send you the details right after. Anything specific you'd like to know?",
          },
          {
            when: "When they only wrote “hi” or “details”",
            text: "Hi [name], happy to help. Are you looking for [option A] or [option B]? I'll send the right details.",
          },
          {
            when: "Outside working hours",
            text: "Hi [name], thanks for your message. [Business] opens at [time] and you'll have an answer first thing. If it's urgent, reply URGENT.",
          },
        ],
      },
      { h2: "After you sent the price" },
      {
        messages: [
          {
            when: "2 days later",
            text: "Hi [name], did the details for [service] make sense? People usually ask about [common question], so here's the short answer: [answer].",
          },
          {
            when: "If the price seemed high",
            text: "Hi [name], if the full [service] is more than you planned, [smaller option] at [price] is how many people start. Want me to send what it covers?",
          },
          {
            when: "When payment in parts is possible",
            text: "Hi [name], I forgot to say: [service] can be paid in [number] parts of [amount]. Would that make it easier?",
          },
          {
            when: "With something to look at",
            text: "Hi [name], this is from [a similar customer's project], close to what you described. Thought it might help you picture it.",
          },
          {
            when: "A week later",
            text: "Hi [name], I'm planning [next week / next month] and have [number] places left. Shall I keep one for you, or would a later date suit you better?",
          },
        ],
      },
      { h2: "After a visit, a trial or a call" },
      {
        messages: [
          {
            when: "The same evening",
            text: "It was good to meet you today, [name]. You mentioned [detail]. Here's what I'd suggest: [one line]. Any questions after sleeping on it?",
          },
          {
            when: "The morning after a trial",
            text: "Good morning [name], how are you feeling after yesterday's [class / session]? If you'd like to carry on, the next one is [day, time].",
          },
          {
            when: "When the family has to decide",
            text: "Hi [name], did you get a chance to talk it over at home? If it helps, I can put the main points in one message you can forward.",
          },
          {
            when: "The summary to forward",
            text: "[Service] in short: [what it is]. Cost: [price]. Takes: [time]. Next step: [step]. Questions: just reply here.",
          },
          {
            when: "After a quote for a project",
            text: "Hi [name], the quote for [project] is valid till [date]. Is there any part you'd like changed? It's easier to adjust now than later.",
          },
        ],
      },
      { h2: "When they missed a call or a booking" },
      {
        messages: [
          {
            when: "Missed call",
            text: "Hi [name], I tried calling about your [enquiry]. Is it easier to chat here, or is there a time that suits you?",
          },
          {
            when: "Didn't turn up",
            text: "Hi [name], you had a booking at [time] today. These things happen. Would [day] or [day] work instead?",
          },
          {
            when: "Reminder the day before",
            text: "Hi [name], looking forward to seeing you tomorrow at [time], at [place]. Reply YES to confirm, or tell me if you'd like another time.",
          },
          {
            when: "Reminder on the day",
            text: "Hi [name], see you at [time] today. Here's the location: [link]. Parking is [detail].",
          },
        ],
      },
      { h2: "When they said “later”" },
      {
        messages: [
          {
            when: "Setting the date, right away",
            text: "Of course, [name]. I'll message you in [month] so you don't have to remember. Is there anything you'd like me to keep ready?",
          },
          {
            when: "When that date comes",
            text: "Hi [name], you asked me to write in [month] about [service]. Is it still on your mind? A lot of people are planning for [event] now.",
          },
          {
            when: "When something has changed",
            text: "Hi [name], a quick one: [service] now has [new batch / new date / new option], which you'd asked about in [month]. Want the details?",
          },
          {
            when: "Around a festival",
            text: "Happy [festival], [name]! Whenever you're ready to talk about [service] again, I'm here. No rush at all.",
          },
        ],
      },
      { h2: "The last message" },
      {
        messages: [
          {
            when: "Two weeks of silence",
            text: "Hi [name], I don't want to keep filling your WhatsApp. Shall I close this for now? You can always write when the time is right.",
          },
          {
            when: "Giving a choice",
            text: "Hi [name], which is closest? 1. Still thinking 2. Chose someone else 3. Not now, ask me later. Any answer helps.",
          },
          {
            when: "When they chose someone else",
            text: "Thank you for telling me, [name]. I hope it goes really well. If anything changes, you know where I am.",
          },
        ],
      },
      { h2: "For people who already bought" },
      {
        messages: [
          {
            when: "A week after",
            text: "Hi [name], it's been a week since [service]. How is it going? If something isn't right, tell me now so I can fix it.",
          },
          {
            when: "Asking for a review",
            text: "Hi [name], so glad [service] worked out. Would you leave a line here? It helps others decide: [link]",
          },
          {
            when: "Asking for a referral",
            text: "Hi [name], if a friend is looking for [service], feel free to pass on this number. I'll look after them the way I looked after you.",
          },
          {
            when: "Bringing back an old customer",
            text: "Hi [name], it's been a while since [last visit]. [What's new]. Shall I book you in for [month]?",
          },
          {
            when: "Before a renewal",
            text: "Hi [name], your [plan] runs till [date]. Would you like to carry on with the same one, or change anything first?",
          },
        ],
      },
      { h2: "Three rules that keep these welcome" },
      {
        ul: [
          "**Write to people who wrote to you.** WhatsApp can restrict a number that messages people who never agreed to it, and its policy says so plainly. Read [WhatsApp's business policy](https://whatsappbusiness.com/policy).",
          "**Stop means stop.** Take them off your list the same minute.",
          "**One question at a time.** Two questions get half an answer.",
        ],
      },
      {
        note: "If you use the WhatsApp Business Platform, a message sent more than 24 hours after the person last wrote must be a template Meta has approved. The free Business app doesn't have this rule. [App or API: what changes](/guides/whatsapp-business-app-vs-api).",
      },
    ],
    faq: [
      [
        "When should I send a WhatsApp follow-up?",
        "Two days after sending a price is a good first follow-up, then about a week, then two weeks. Late morning and early evening tend to suit people who work, and it's best not to write after 9 pm.",
      ],
      [
        "What can I write instead of “any update” messages?",
        "Give them something: an answer to a common question, a photo of similar work, a date that's filling up, or a simple choice between two options. Make it easy to reply with one word.",
      ],
      [
        "Can I save these in WhatsApp?",
        "Yes. In the WhatsApp Business app, open Business tools and then Quick replies, and save each message with a short keyword. In LUME, they'd be your templates, with the person's name filled in for you.",
      ],
      [
        "Is it annoying to follow up several times?",
        "It is when every message says the same thing. When each one brings something new and they wrote to you first, most people see it as good service.",
      ],
    ],
    related: [
      "/tools/whatsapp-link-generator",
      "/guides/how-to-manage-whatsapp-leads",
      "/guides/how-fast-to-reply-to-a-lead",
      "/for/real-estate",
      "/whatsapp-lead-management",
    ],
    demo: "Have LUME remember when to send them.",
  },
  {
    kind: "guide",
    path: "/guides/whatsapp-business-multiple-users",
    name: "One WhatsApp number, many people",
    title: "WhatsApp Business with multiple users, one number",
    description:
      "How several people can use one WhatsApp Business number: linked devices, the paid plan, or a shared tool through Meta's official connection. Limits of each option.",
    keyword: "WhatsApp Business with multiple users",
    h1: "WhatsApp Business with multiple users on one number: your options",
    lede: "There are three honest ways to do it and one risky one. Which is right depends on how many of you there are, and whether you need to know who said what.",
    published: UPDATED,
    updated: UPDATED,
    blocks: [
      { h2: "Can multiple people use the same WhatsApp Business number?" },
      {
        answer:
          "Yes. The WhatsApp Business app works on one phone plus up to four linked devices at a time, and paid options raise that to ten where they're available. For separate logins, assigned chats and a record of who replied, connect the number to a shared tool through Meta's official connection.",
      },
      { h2: "The options side by side" },
      {
        table: {
          head: ["Option", "People", "Good for", "What's missing"],
          rows: [
            [
              "Linked devices in the free app",
              "1 phone and up to 4 devices",
              "Two or three people who sit together",
              "Who replied, reminders, limits on who sees what",
            ],
            [
              "Paid multi-device plan from Meta",
              "Up to 10 devices",
              "A slightly larger front desk",
              "Leads, stages and follow-up dates",
            ],
            [
              "A shared tool on Meta's official connection",
              "As many as the tool allows",
              "Teams that share leads and need a record",
              "It's a paid tool and takes some setting up",
            ],
            ["Passing one phone around", "Whoever is holding it", "Nobody", "Everything above"],
          ],
          note: "Device limits from WhatsApp's help centre: [linked devices](https://faq.whatsapp.com/647349420360876) and [multiple agents](https://faq.whatsapp.com/395911122612120). Read on 13 December 2026.",
        },
      },
      { h2: "Option 1: linked devices" },
      {
        ol: [
          "On the phone with the number, open **Settings**, then **Linked devices**.",
          "Tap **Link a device** and scan the code shown on the other computer or phone.",
          "Repeat for each person, up to four.",
        ],
      },
      {
        p: "Everyone sees every chat and answers as the business. There's no way to tell who wrote what, except by agreeing to sign your messages. When someone leaves, remember to unlink their device the same day.",
      },
      { h2: "Option 2: a shared tool" },
      {
        p: "The number connects through Meta's official platform. Each person signs in with their own account, chats belong to someone, and a manager can see what's waiting. With [coexistence](/guides/whatsapp-coexistence), the WhatsApp Business app can keep working on your phone at the same time.",
      },
      {
        p: "This is how LUME does it: one number, each person with their own sign-in, every message kept on the lead it belongs to, and a follow-up date so quiet chats come back. Read more about [WhatsApp lead management](/whatsapp-lead-management).",
      },
      { h2: "The risky way: unofficial tools" },
      {
        p: "Some browser extensions and “bulk senders” work by controlling WhatsApp Web. WhatsApp says its apps [aren't intended for bulk or automated messaging](https://faq.whatsapp.com/5957850900902049) and that it acts against accounts that do it. If the number is the one printed on your board, it isn't worth it.",
      },
      { h2: "Four habits for sharing a number" },
      {
        ul: [
          "Decide who answers new chats, by day or by hour. “Everyone” means no one.",
          "Sign your messages with a first name. Customers like it too.",
          "Never promise a price or a date in a chat someone else is handling.",
          "Write the next step somewhere everybody can see.",
        ],
      },
    ],
    faq: [
      [
        "Is WhatsApp Business with multiple users free?",
        "For up to four linked devices beside the phone, yes. Beyond that, WhatsApp Business with multiple users costs money: Meta's paid plan adds devices where it's available, and a shared tool adds separate sign-ins and a record of who replied.",
      ],
      [
        "How many devices can use one WhatsApp Business account?",
        "One phone and up to four linked devices at the same time in the free app. Meta's paid options allow up to ten, and they aren't available to every account yet.",
      ],
      [
        "Can I see which employee replied on WhatsApp Business?",
        "Not in the free app: every reply looks the same. A shared tool with separate sign-ins records who sent each message.",
      ],
      [
        "What happens to linked devices if the main phone is off?",
        "Linked devices keep working for a while without the phone, but WhatsApp signs them out if the phone stays unused for about two weeks. Keep it charged and open the app now and then.",
      ],
      [
        "Can two phones use the same WhatsApp Business number?",
        "Yes, by linking the second phone as a companion device. It counts as one of the four linked devices.",
      ],
    ],
    related: [
      "/tools/whatsapp-link-generator",
      "/guides/whatsapp-coexistence",
      "/guides/whatsapp-business-app-vs-api",
      "/whatsapp-lead-management",
      "/for/gyms-and-studios",
    ],
    sources: [
      { label: "WhatsApp Help Centre: linked devices", url: "https://faq.whatsapp.com/647349420360876" },
      { label: "WhatsApp Help Centre: multiple agents", url: "https://faq.whatsapp.com/395911122612120" },
      {
        label: "WhatsApp Help Centre: unauthorised automated or bulk messaging",
        url: "https://faq.whatsapp.com/5957850900902049",
      },
    ],
    demo: "One number, your whole team, in LUME.",
  },
  {
    kind: "guide",
    path: "/guides/whatsapp-coexistence",
    name: "WhatsApp coexistence",
    title: "WhatsApp coexistence: app and API, one number",
    description:
      "WhatsApp coexistence lets one number work in the Business app and on the API together. What syncs, what stops working, and what to check before connecting yours.",
    keyword: "WhatsApp coexistence",
    h1: "WhatsApp coexistence: keep the app and connect the number",
    lede: "Until recently, connecting your number to a business tool meant losing WhatsApp on your phone. Coexistence changed that. Here's what it does, what it switches off, and what to check first.",
    published: UPDATED,
    updated: UPDATED,
    blocks: [
      { h2: "What is WhatsApp coexistence?" },
      {
        answer:
          "WhatsApp coexistence lets one phone number work in the WhatsApp Business app and on the WhatsApp Business Platform at the same time. You keep chatting on your phone, your team works from a connected tool, and one-to-one messages appear in both. It's set up through Meta's official sign-up inside the tool.",
      },
      { h2: "What carries over, and what changes" },
      {
        table: {
          head: ["", "After connecting"],
          rows: [
            ["One-to-one chats", "Work in the app and the tool, kept in step"],
            ["Past messages", "Up to about six months can be shared with the tool, if you agree"],
            ["Group chats", "Stay on the phone only"],
            ["Broadcast lists", "Switched off in the app"],
            ["Disappearing and view-once messages, live location", "Switched off in one-to-one chats"],
            ["Linked devices", "Unlinked when you connect. Link them again afterwards"],
            ["WhatsApp for Windows", "Stops working with the number. WhatsApp Web carries on"],
            ["Sending speed", "Fixed at 20 messages a second, far more than a small team needs"],
          ],
          note: "From [Meta's developer documentation](https://developers.facebook.com/docs/whatsapp/embedded-signup/custom-flows/onboarding-business-app-users), read on 13 December 2026. Meta changes these details from time to time.",
        },
      },
      { h2: "Before you connect: a checklist" },
      {
        ol: [
          "**Use the WhatsApp Business app,** not personal WhatsApp, and update it. Meta asks for version 2.24.17 or newer.",
          "**Have the phone with you.** You'll confirm the connection from the app.",
          "**Finish anything that depends on broadcast lists,** since those stop in the app.",
          "**Tell your team.** Their linked computers will need linking again.",
          "**Know who owns the Meta business account.** It should be you, not an agency or a past employee.",
          "**Keep opening the app.** If it isn't used on the phone for about two weeks, the connection ends.",
        ],
      },
      { h2: "What does it cost?" },
      {
        p: "Messages you type in the phone app stay free. Messages sent from the connected tool follow Meta's pricing for the Business Platform, where some kinds are charged per message. [App or API: what changes](/guides/whatsapp-business-app-vs-api) has the short version, and [Meta's pricing page](https://developers.facebook.com/docs/whatsapp/pricing) has the current one.",
      },
      { h2: "Who should use it" },
      {
        ul: [
          "The owner wants to keep WhatsApp on the phone while a team answers from computers.",
          "The number has been printed on everything for years and can't change.",
          "You want to try a tool without burning a bridge.",
        ],
      },
      {
        p: "Skip it if broadcast lists are how you sell today, or if the number lives on a phone nobody opens.",
      },
      {
        p: "LUME connects your number this way. The app keeps working, and every reply also lands on the right lead in LUME, with [an owner and a next step](/whatsapp-lead-management).",
      },
    ],
    faq: [
      [
        "Will I lose my WhatsApp chats when I connect?",
        "No. Your chats stay on the phone. During the connection you can choose to share recent one-to-one history with the tool, up to about six months.",
      ],
      [
        "Can I disconnect later?",
        "Yes. You can end the connection from the WhatsApp Business app's settings, and the number carries on in the app as before.",
      ],
      [
        "Does coexistence work with personal WhatsApp?",
        "No. The number has to be on the WhatsApp Business app. Moving from personal WhatsApp to the Business app keeps your number and can keep your chats.",
      ],
      [
        "Why did my number refuse to connect?",
        "Common reasons are an out-of-date app, a number that was used on the Business Platform with another provider, a very new number, or a Meta account you don't fully control. Meta's message usually says which.",
      ],
    ],
    related: [
      "/guides/whatsapp-business-app-vs-api",
      "/guides/whatsapp-business-multiple-users",
      "/whatsapp-crm",
      "/compare/wati-alternative",
    ],
    sources: [
      {
        label: "Meta for Developers: onboarding WhatsApp Business app users",
        url: "https://developers.facebook.com/docs/whatsapp/embedded-signup/custom-flows/onboarding-business-app-users",
      },
      {
        label: "Meta for Developers: WhatsApp pricing",
        url: "https://developers.facebook.com/docs/whatsapp/pricing",
      },
    ],
    demo: "Connect your number, keep your phone.",
  },
  ...moreGuides,
  ...tradeGuides,
  ...nextGuides,
  ...salesGuides,
  ...appGuides,
];
