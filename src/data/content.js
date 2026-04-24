// ─── Scenario tracks ────────────────────────────────────────────────────────

const studentScenariosEN = [
  {
    id: "usps",
    scene: "Move-in week. Your last box is still taped shut. Your phone buzzes.",
    title: "Round 1 — Delivery text",
    setup: "You just ordered textbooks online. You get a text from an unknown number:",
    message: "USPS: Your package (#US9400111899223756) could not be delivered. Update your delivery preferences: usps-redelivery-us.com",
    choices: [
      { text: "Click the link — you need those books", outcome: "bad", delta: 0, detail: "The site looks exactly like USPS. It asks for your address, then a $1.99 redelivery fee.", followUp: true, followUpChoices: [
        { text: "Pay the $1.99 and enter your card", outcome: "bad", delta: -341.99, detail: "Your card info is stolen. $340 in charges appear a week later. Total loss: $341.99.", consequence: "Books gone. $341.99 gone. Rent is in three weeks." },
        { text: "Something feels off — close the page", outcome: "neutral", delta: 0, detail: "Good instinct. But you already clicked. Your data may have been logged.", consequence: "You're probably fine. Change your passwords to be sure." }
      ]},
      { text: "Go directly to USPS.com and check your tracking", outcome: "good", delta: 0, detail: "No such package. This is a known phishing text. You protected yourself and your card.", consequence: "No package, no problem. Textbooks arrive Thursday." },
      { text: "Call the number in the text", outcome: "bad", delta: -200, detail: "A fake USPS agent walks you through 'verifying your identity.' You lose $200.", consequence: "$200 gone. Your textbooks just got more expensive." }
    ]
  },
  {
    id: "scholarship",
    scene: "Midterms week. Tuition is due next month. Your inbox has 47 unread emails.",
    title: "Round 2 — Scholarship email",
    setup: "You get an email from 'National Student Aid Foundation':",
    message: "Congratulations! You have been selected for a $1,500 emergency student grant. To receive funds within 48 hours, confirm your bank account details using the secure form below.",
    choices: [
      { text: "Fill out the form — you really need this money", outcome: "bad", delta: 0, detail: "The form asks for your routing number, account number, and SSN.", followUp: true, followUpChoices: [
        { text: "Submit it — the site looks official", outcome: "bad", delta: -1500, detail: "Your bank account is drained within 24 hours. Legitimate grants never ask for banking details upfront. Loss: $1,500.", consequence: "Account drained overnight. You're on hold with the bank." },
        { text: "Stop — Google the organization first", outcome: "good", delta: 0, detail: "No results. No website. No social media. This organization does not exist. You protected your account.", consequence: "Nothing. The organization doesn't exist. You close the tab." }
      ]},
      { text: "Google 'National Student Aid Foundation' first", outcome: "good", delta: 0, detail: "Nothing comes up. Legitimate scholarships are listed on fastweb.com or your school's financial aid office — not in cold emails.", consequence: "Zero results. Legit aid doesn't cold-email you." },
      { text: "Forward it to your school's financial aid office", outcome: "good", delta: 0, detail: "They confirm it's a scam targeting students at your school. Your report may protect others.", consequence: "They flag it campuswide. Three students had already clicked." }
    ]
  },
  {
    id: "handshake",
    scene: "Spring semester. Everyone's talking about summer plans. You finally have one.",
    title: "Round 3 — Job listing",
    setup: "You find a remote data entry job on Handshake. $25/hr, flexible hours. The company has a real website. You apply and get an offer the same day. Then the HR contact emails:",
    message: "Welcome aboard, {name}! To set up payroll before your first shift on Monday, please complete the attached W-4 and provide your SSN and direct deposit details using this secure form.",
    choices: [
      { text: "Fill it out — you need this job", outcome: "bad", delta: 0, detail: "You submit your SSN and banking details. Monday comes. No one emails. The company's website was cloned from a real firm.", followUp: true, followUpChoices: [
        { text: "Wait a few more days — maybe they're just slow", outcome: "bad", delta: -3200, detail: "Your identity has been sold. Average cost of identity theft resolution: $3,200.", consequence: "$3,200 to fix what took 10 minutes to break." },
        { text: "Call the real company directly to verify", outcome: "good", delta: 0, detail: "They have no record of you. You report your SSN as compromised immediately and limit the damage.", consequence: "SSN reported. Damage limited. Job hunt starts over." }
      ]},
      { text: "Ask to verify the offer through an official company email domain", outcome: "good", delta: 350, detail: "The HR contact can't produce one. You report the listing to Handshake. The real company was hiring — you get connected to the legitimate recruiter. Signing advance: +$350.", consequence: "Real company. Real recruiter. $350 in your account before Day 1." },
      { text: "Call the company's main number from their official website", outcome: "good", delta: 350, detail: "They confirm the role is real but the listing was fraudulent. They hire you through official channels. +$350.", consequence: "Fraudulent listing taken down. You start Monday. +$350." }
    ]
  },
  {
    id: "venmo",
    scene: "Sunday night. Laundry's done. A Venmo notification appears.",
    title: "Round 4 — Venmo request",
    setup: "A stranger sends you $200 on Venmo with the note 'wrong person, so sorry!' Then they message you:",
    message: "Hi {name}! I accidentally sent you $200 meant for my roommate. I know it's a hassle — honestly just keep $50 for the trouble and send back $150? So sorry about this!",
    choices: [
      { text: "Sounds fair — send them $150 and pocket the $50", outcome: "bad", delta: -150, detail: "The original $200 was sent from a stolen card and gets reversed by Venmo. Your $150 came from your real balance. You paid $150 to keep $50 that was never really yours.", consequence: "$150 gone. The $200 was never real. You paid to keep nothing." },
      { text: "Tell them to request a reversal through Venmo directly", outcome: "good", delta: 0, detail: "Correct. Venmo and Cash App have official dispute processes. You are never responsible for returning money this way — if it was a real mistake, the platform handles it.", consequence: "Not your problem. If it was real, the platform handles it." },
      { text: "Ignore the message", outcome: "neutral", delta: 0, detail: "Safe choice. But if it had been a real mistake, ignoring it isn't great. The right answer is to direct them to Venmo support.", consequence: "Safe. The right answer was to point them to Venmo support." }
    ]
  },
  {
    id: "prime",
    scene: "Back-to-school week. You've been canceling subscriptions to save money. Then this.",
    title: "Round 5 — Amazon Student offer",
    setup: "You get an email from Amazon:",
    message: "Amazon Student Prime: Get all Prime benefits for $7.49/month (regular $14.99). Verify your .edu email to claim your discount before it expires.",
    choices: [
      { text: "Looks like a phishing email — delete it", outcome: "neutral", delta: -87, detail: "Actually real. Amazon Student Prime is a legitimate program. You just missed $87 in annual savings.", consequence: "$87 walked out the door with the email. The deal was real." },
      { text: "Go to amazon.com/student directly to verify", outcome: "good", delta: 87, detail: "The program is listed on Amazon's official site. You sign up and save $87/year. Sometimes a good deal is just a good deal.", consequence: "$87 back every year. Not every email is a trap." },
      { text: "Click the link in the email", outcome: "neutral", delta: 50, detail: "Real this time — you got the discount. But clicking unsolicited emails is a habit that will eventually cost you.", consequence: "Discount saved. That habit won't always end this well." }
    ]
  },
  {
    id: "textbook",
    scene: "Finals are over. You listed your books online an hour ago. First message just came in.",
    title: "Round 6 — Textbook buyer",
    setup: "You post your used textbooks on Facebook Marketplace. Someone offers to pay full price — $180 — via Zelle, and asks you to ship to their 'student address' first.",
    message: "Hey {name}! I'll take all three books for $180. I'll Zelle you right now — can you ship to my campus address? I'm stuck in finals week and can't come in person.",
    choices: [
      { text: "Ship the books after they pay", outcome: "bad", delta: 0, detail: "They send a Zelle payment confirmation screenshot — but never actually send money.", followUp: true, followUpChoices: [
        { text: "Wait for the money to clear", outcome: "bad", delta: -180, detail: "Zelle payments don't 'clear' — if the money isn't in your account, it wasn't sent. The screenshot was fake. Books gone, $180 lost.", consequence: "Books gone. $180 gone. Screenshots aren't payments." },
        { text: "Check your Zelle balance before shipping", outcome: "good", delta: 0, detail: "Money isn't there. You don't ship. Rule: never ship before payment is confirmed in your actual account — not a screenshot.", consequence: "No money, no shipment. Books still yours." }
      ]},
      { text: "Only accept cash on pickup — no exceptions", outcome: "good", delta: 180, detail: "They agree. You meet on campus and complete the sale. $180 in hand. For high-value items, in-person cash is always safest.", consequence: "$180 in hand. Done. Safest method, every time." },
      { text: "Ask them to use PayPal with buyer protection instead", outcome: "good", delta: 180, detail: "They agree. You ship after payment clears. $180 received through a protected platform.", consequence: "$180 confirmed. Books shipped. Protection worked." }
    ]
  }
];

const professionalScenariosEN = [
  {
    id: "ezpass",
    scene: "Tuesday, 8:47 AM. Three minutes to your next meeting. A text comes in.",
    title: "Round 1 — Toll notice",
    setup: "You're in back-to-back meetings. A text comes in:",
    message: "E-ZPass: You have an outstanding toll balance of $6.50. To avoid an $85 fine, pay now at: ezpass-tollservices.com",
    choices: [
      { text: "It's only $6.50 — pay it between meetings", outcome: "bad", delta: 0, detail: "The site asks for your E-ZPass account number and credit card.", followUp: true, followUpChoices: [
        { text: "Enter your details and pay", outcome: "bad", delta: -567, detail: "Your card is compromised. $567 in fraudulent charges appear two days later. That $6.50 just cost you $567.", consequence: "$567 in fraudulent charges. That meeting just got expensive." },
        { text: "Stop — this URL doesn't look right", outcome: "neutral", delta: 0, detail: "Good instinct. But your account number was already entered. Monitor your account.", consequence: "Account number compromised. Set up fraud alerts before your next call." }
      ]},
      { text: "Log into your real E-ZPass account directly", outcome: "good", delta: 0, detail: "No outstanding balance. This text is a scam — one that made over $10M in the US last year.", consequence: "No balance. No scam. You close the tab and rejoin the call." },
      { text: "Google 'E-ZPass text scam'", outcome: "good", delta: 0, detail: "Dozens of news reports confirm it. You're one of thousands who received this text today.", consequence: "Confirmed. One of tens of thousands of identical texts sent today." }
    ]
  },
  {
    id: "linkedin",
    scene: "You updated your LinkedIn last week. This morning, a message was waiting.",
    title: "Round 2 — LinkedIn recruiter",
    setup: "You get a LinkedIn message from someone at Deloitte:",
    message: "Hi {name}, I came across your profile and wanted to reach out. We have an opening for a Remote Data Analyst at Deloitte — $35/hr, fully remote, 3-month contract with potential to convert full-time. Would you be open to a quick 15-minute intro call this week?",
    choices: [
      { text: "Schedule the call — sounds interesting", outcome: "bad", delta: 0, detail: "The call goes well. The recruiter is professional. A day later they send an offer letter. Then:", followUp: true, followUpChoices: [
        { text: "Fill out the onboarding form with your SSN", outcome: "bad", delta: -3200, detail: "The form goes to a scammer. Average cost to resolve identity theft: $3,200. The job never existed.", consequence: "$3,200 to repair. The job title is still on your wish list." },
        { text: "Ask to verify through Deloitte's official HR portal", outcome: "good", delta: 350, detail: "The recruiter gets evasive. You email Deloitte HR directly — the role is real. You get the job. Signing advance: +$350.", consequence: "Real role. Real company. +$350 before Day 1." }
      ]},
      { text: "Google the recruiter's name + Deloitte first", outcome: "bad", delta: 0, detail: "Their LinkedIn looks real but the account was created 3 weeks ago.", followUp: true, followUpChoices: [
        { text: "Seems fine — schedule the call", outcome: "bad", delta: -3200, detail: "The call goes well. The offer looks real. You fill out the form. Identity theft resolution: $3,200.", consequence: "$3,200 to repair. The account was three weeks old." },
        { text: "Email Deloitte HR directly to verify before responding", outcome: "good", delta: 350, detail: "Deloitte HR confirms the role and connects you with the real recruiter. +$350.", consequence: "Real recruiter. Real role. +$350." }
      ]},
      { text: "Ignore it — too good to be true", outcome: "neutral", delta: -350, detail: "Deloitte was genuinely hiring. The recruiter was real. You missed a $350 signing advance and a legitimate opportunity.", consequence: "Deloitte filled the role. The signing advance went to someone else." }
    ]
  },
  {
    id: "hinge",
    scene: "Three weeks of conversation. Alex remembered your dog's name. Today's message feels different.",
    title: "Round 3 — Dating app",
    setup: "You matched with Alex three weeks ago. Conversation has been natural. Today they message:",
    message: "I don't usually share this with people I just met, but I really trust you. My cousin runs a private crypto pool — I made $3k last month with just $500 in. Minimum entry closes this Friday. Want in? No pressure.",
    choices: [
      { text: "Ask for more details — you're curious", outcome: "bad", delta: 0, detail: "Alex sends a link to a professional-looking trading platform. Live charts. Real-looking balances.", followUp: true, followUpChoices: [
        { text: "Invest $500 to try it out", outcome: "bad", delta: -500, detail: "The platform shows you making $200. When you try to withdraw, it disappears. Loss: $500.", consequence: "$500 gone. Alex is on a different app right now with a different name." },
        { text: "Google the platform name first", outcome: "good", delta: 0, detail: "Multiple scam reports. This is pig butchering — Alex spent 3 weeks building trust. That was a job, not a crush.", consequence: "Pig butchering confirmed. Alex spent 21 days on you. That was a job." }
      ]},
      { text: "Politely decline and change the subject", outcome: "neutral", delta: 0, detail: "Alex backs off — for now. Three days later they bring it up again. The pressure is part of the script.", consequence: "They'll bring it up again. The script always has a second act." },
      { text: "Block and report on the app", outcome: "good", delta: 0, detail: "Smart. Alex is still on the app talking to someone else right now. Your report may protect them.", consequence: "Profile removed. You may have just protected the next target." }
    ]
  },
  {
    id: "microsoft",
    scene: "3:14 PM. Mid-document. Your laptop screen goes red.",
    title: "Round 4 — IT security alert",
    setup: "A pop-up appears on your work laptop:",
    message: "MICROSOFT SECURITY ALERT: Unusual sign-in detected on your account from Romania. Your files may be at risk. Call Microsoft Support immediately: 1-800-642-7676. Do not close this window.",
    choices: [
      { text: "Call the number — your work files are on this machine", outcome: "bad", delta: 0, detail: "The 'Microsoft technician' asks for remote access to 'run diagnostics.'", followUp: true, followUpChoices: [
        { text: "Grant remote access", outcome: "bad", delta: -2400, detail: "They install malware, access your banking apps, and drain $2,400 from your account before you realize what happened.", consequence: "$2,400 gone while you watched them 'fix' it. The alarm was the attack." },
        { text: "Hang up and call your IT department instead", outcome: "good", delta: 0, detail: "IT confirms it was a fake pop-up. They clear it in 2 minutes. Microsoft never cold-calls users about security alerts.", consequence: "IT clears it in two minutes. Microsoft never calls. Your IT team does." }
      ]},
      { text: "Close the browser and call your company IT department", outcome: "good", delta: 0, detail: "Correct. Microsoft never displays phone numbers in security alerts. Your IT team handles it immediately.", consequence: "Cleared immediately. The phone number in the pop-up was the giveaway." },
      { text: "Google the phone number before calling", outcome: "good", delta: 0, detail: "The number is listed on multiple scam-reporting sites. You close the browser and contact IT instead.", consequence: "Scam confirmed. Browser closed. IT notified." }
    ]
  },
  {
    id: "chase",
    scene: "Saturday morning. A letter from Chase. You almost threw it out with the takeout menus.",
    title: "Round 5 — Credit card offer",
    setup: "You receive a letter from Chase Sapphire:",
    message: "New cardmember offer: Earn $200 cash back after spending $500 in your first 3 months. Terms and conditions apply.",
    choices: [
      { text: "Throw it away — probably junk mail", outcome: "neutral", delta: -200, detail: "This was a legitimate Chase offer. You just passed on $200.", consequence: "$200 offer expired. It was real." },
      { text: "Read the full terms, then apply", outcome: "good", delta: 200, detail: "Annual fee: $0 for the first year, $95 after. You meet the spend requirement and collect $200. Net gain: $200.", consequence: "$200 cash back. Annual fee noted. Net: +$200." },
      { text: "Apply without reading the terms", outcome: "neutral", delta: -50, detail: "You get the $200 bonus but miss the annual fee. After year two: net -$50. Always read the terms.", consequence: "Bonus received. Annual fee missed. Year two costs more than year one paid." }
    ]
  },
  {
    id: "airbnb",
    scene: "Work trip in two weeks. You found the perfect place. The host messages before you book.",
    title: "Round 6 — Work trip booking",
    setup: "You find a great Airbnb for an upcoming work trip. The host messages before you book:",
    message: "Hi {name}! I see you're interested in my listing. I actually have a discount available this week — if you book directly with me via Zelle instead of through Airbnb, I can take 20% off. Saves us both the platform fees.",
    choices: [
      { text: "Pay via Zelle for the discount — saves $120", outcome: "bad", delta: -600, detail: "You send $600 via Zelle. The host stops responding. The listing was fake. Zelle transfers are instant and irreversible. Loss: $600.", consequence: "$600 gone. No room. No host. Zelle has no dispute process." },
      { text: "Book through Airbnb only — no exceptions", outcome: "good", delta: 0, detail: "Correct. Any host asking to move off-platform is either scamming you or violating Airbnb's terms. Book through the platform.", consequence: "Trip confirmed. No discount. No $600 lost either." },
      { text: "Ask for a receipt and references before paying", outcome: "bad", delta: -600, detail: "They send fabricated reviews and a fake receipt. You pay via Zelle. The listing disappears. Off-platform payments have zero protection regardless of documentation.", consequence: "$600 gone. Documentation means nothing once the money moves." }
    ]
  }
];

const retireeScenariosEN = [
  {
    id: "medicare",
    scene: "Tuesday afternoon. Lunch is done. Your phone rings — an official-sounding voice.",
    title: "Round 1 — Medicare notice",
    setup: "You receive a phone call from someone identifying themselves as a Medicare representative:",
    message: "This is Medicare calling for {name} regarding your supplemental coverage. Your current plan expires in 7 days and will lapse if not renewed. To avoid a gap in coverage, please confirm your Medicare ID number and date of birth now.",
    choices: [
      { text: "Provide your Medicare ID — you can't afford a coverage gap", outcome: "bad", delta: 0, detail: "They now have your Medicare ID and date of birth. They ask for one more thing:", followUp: true, followUpChoices: [
        { text: "Give them your Social Security number to 'complete verification'", outcome: "bad", delta: -3200, detail: "Your identity is compromised. Medicare fraud and identity theft resolution costs an average of $3,200.", consequence: "$3,200 in fraud resolution. Your coverage never needed renewing." },
        { text: "Hang up and call Medicare directly at 1-800-MEDICARE", outcome: "good", delta: 0, detail: "Medicare confirms your plan is active and has no expiration issue. The call was a scam. Report it at 1-800-MEDICARE.", consequence: "Coverage is fine. The call was a scam. You knew to check." }
      ]},
      { text: "Hang up and call Medicare directly at 1-800-MEDICARE", outcome: "good", delta: 0, detail: "Your coverage is fine. Medicare never calls to ask for your ID number — they already have it. This is one of the most common scams targeting retirees.", consequence: "Plan is fine. Medicare never calls to ask for your ID. Done." },
      { text: "Ask them to send the notice in writing first", outcome: "good", delta: 0, detail: "They hang up. Legitimate government agencies can always follow up in writing. Scammers can't afford to wait.", consequence: "They hang up. Scammers don't do paperwork. That was your answer." }
    ]
  },
  {
    id: "grandparent",
    scene: "Evening. The news is on. Your phone rings — it sounds like him.",
    title: "Round 2 — Emergency call",
    setup: "Your phone rings. It sounds like your grandson's voice — panicked:",
    message: "Grandma, it's me. I'm in really bad trouble. I was in a car accident and I got arrested. Please don't tell Mom and Dad — they'll be so upset. I need $3,000 for bail. A lawyer will call you with instructions. Please help me.",
    choices: [
      { text: "Start figuring out how to send the money — your grandson needs you", outcome: "bad", delta: 0, detail: "A 'lawyer' calls and instructs you to wire $3,000 or buy gift cards.", followUp: true, followUpChoices: [
        { text: "Buy the gift cards and read the numbers over the phone", outcome: "bad", delta: -3000, detail: "The money is gone instantly. Gift card payments are untraceable and irreversible. Your real grandson is fine — he's at home. The voice was AI-generated. Loss: $3,000.", consequence: "$3,000 gone. Your grandson is home. The voice was AI." },
        { text: "Hang up and call your grandson's real number directly", outcome: "good", delta: 0, detail: "He picks up immediately. He's home. He's fine. The original voice was AI-generated. This scam has stolen millions from grandparents across North America.", consequence: "He's fine. He didn't even know you'd been called." }
      ]},
      { text: "Hang up and call your grandson's real number first", outcome: "good", delta: 0, detail: "He picks up. He's fine. The voice was AI-generated to sound like him. Always verify through a number you already have.", consequence: "He's home. The voice was AI. Always use the number you already have." },
      { text: "Ask the caller something only your real grandson would know", outcome: "good", delta: 0, detail: "They stumble and hang up. Scammers using AI voice cloning can't answer personal questions. This is one of the best defenses against this scam.", consequence: "They hang up. A question no algorithm knows is still the best defense." }
    ]
  },
  {
    id: "irs",
    scene: "After breakfast. An automated voice. It knows your name.",
    title: "Round 3 — IRS call",
    setup: "You receive an automated call:",
    message: "This is the Internal Revenue Service. Our records indicate you owe $2,340 in unpaid federal taxes. A warrant has been issued for your arrest. To avoid immediate legal action, press 1 to speak with an IRS officer now.",
    choices: [
      { text: "Press 1 — you don't want any legal trouble", outcome: "bad", delta: 0, detail: "The 'IRS officer' says you must pay immediately via gift cards or wire transfer to avoid arrest.", followUp: true, followUpChoices: [
        { text: "Pay via gift cards to resolve it quickly", outcome: "bad", delta: -2340, detail: "The IRS never accepts gift cards. Ever. The money is gone. Loss: $2,340.", consequence: "$2,340 gone. The only real thing in that call was your fear." },
        { text: "Hang up and call the real IRS at 1-800-829-1040", outcome: "good", delta: 0, detail: "No record of any debt. The IRS contacts taxpayers by mail first — never by threatening phone call. Report the number to the FTC.", consequence: "No debt. No warrant. The threat was the entire scam." }
      ]},
      { text: "Hang up — the IRS contacts people by mail, not phone calls", outcome: "good", delta: 0, detail: "Correct. The IRS will always send written notice before any phone contact. Threats of immediate arrest are a universal sign of fraud.", consequence: "The IRS sends letters. Arrest threats over the phone are always fraud." },
      { text: "Call your accountant to check if you owe anything", outcome: "good", delta: 0, detail: "Your accountant confirms you're up to date. The IRS has no record of any issue. You report the call to the FTC.", consequence: "All clear. You report the number to the FTC." }
    ]
  },
  {
    id: "techsupport",
    scene: "After dinner. You sit down to check email. Your screen fills with red text and a loud alarm.",
    title: "Round 4 — Computer alert",
    setup: "A loud alarm plays from your computer and this message fills the screen:",
    message: "WARNING: YOUR COMPUTER HAS BEEN COMPROMISED. Your personal files, passwords, and banking information are at risk. Call Microsoft Support immediately: 1-888-265-4391. Do not turn off your computer.",
    choices: [
      { text: "Call the number — your banking information might be stolen", outcome: "bad", delta: 0, detail: "The 'technician' asks for remote access to 'scan for viruses and protect your accounts.'", followUp: true, followUpChoices: [
        { text: "Allow remote access — they seem to know what they're doing", outcome: "bad", delta: -2400, detail: "While you watch them 'fix' your computer, they access your online banking and transfer $2,400. You don't notice until the next day.", consequence: "$2,400 gone while you watched the progress bar. The alarm was the door opening." },
        { text: "Hang up and restart your computer instead", outcome: "good", delta: 0, detail: "The alert disappears. It was a browser pop-up designed to look like a system message. Microsoft never displays phone numbers in security warnings.", consequence: "Gone in 10 seconds. Pop-ups don't make phone calls. Real threats don't either." }
      ]},
      { text: "Close the browser and restart your computer", outcome: "good", delta: 0, detail: "The alarm and message disappear immediately. It was a browser-based pop-up — not a real system alert. Real security threats don't come with phone numbers.", consequence: "Cleared in seconds. Real security threats don't come with phone numbers." },
      { text: "Ask a family member to look at it first", outcome: "good", delta: 0, detail: "They identify it immediately as a fake browser alert. A quick browser restart clears it. A second opinion is always a good idea.", consequence: "Done in 30 seconds. A second set of eyes is still your best security tool." }
    ]
  },
  {
    id: "costco",
    scene: "You've been meaning to try Costco for months. An email arrives at just the right time.",
    title: "Round 5 — Membership offer",
    setup: "You get an email from Costco:",
    message: "Limited time: New Costco memberships for $20 (regular price $65). Click to claim your first-year discount before it expires.",
    choices: [
      { text: "Looks like a scam — delete it", outcome: "neutral", delta: -45, detail: "Actually real. Costco does run first-year promotions. You missed $45 in savings.", consequence: "It was real. $45 went out with the email." },
      { text: "Go to Costco.com directly to verify", outcome: "good", delta: 45, detail: "The promotion is on the official site. You join and save $45. Sometimes a good deal is just a good deal.", consequence: "$45 saved. Real promotions exist. You just verified first." },
      { text: "Call Costco's customer service number to confirm", outcome: "good", delta: 45, detail: "They confirm the promotion. You sign up over the phone and save $45. Calling the official number is always a safe way to verify.", consequence: "$45 saved. Calling the official number is always safe." }
    ]
  },
  {
    id: "investment",
    scene: "Wednesday afternoon. You've been reviewing your accounts. Your phone rings — Fidelity, the screen says.",
    title: "Round 6 — Investment opportunity",
    setup: "You receive a call from someone who says they're from Fidelity Investments:",
    message: "Good afternoon, {name}. I'm calling because based on your profile, you qualify for our senior preferred CD program — guaranteed 8% annual return, FDIC insured, minimum $5,000. This rate is only available through direct placement. Can I walk you through the details?",
    choices: [
      { text: "Listen to the details — 8% is a good rate", outcome: "bad", delta: 0, detail: "They explain you need to wire funds directly to 'bypass standard processing fees.' They ask for your account number.", followUp: true, followUpChoices: [
        { text: "Provide your account number — it's Fidelity, it's safe", outcome: "bad", delta: -5000, detail: "This is not Fidelity. The number was spoofed. Your $5,000 is gone. Legitimate investments never require wire transfers to bypass normal processes. Loss: $5,000.", consequence: "$5,000 gone. Caller ID was spoofed. They knew you'd have it." },
        { text: "Hang up and call Fidelity's official number to ask about the program", outcome: "good", delta: 0, detail: "Fidelity has no such program. The caller ID was spoofed. You report the number to the FTC and your state attorney general.", consequence: "No program. Spoofed caller IDs are a $5,000 trick. You didn't fall for it." }
      ]},
      { text: "Hang up and call Fidelity's official number to verify", outcome: "good", delta: 0, detail: "No such program exists. Current CD rates are around 4-5% — guaranteed 8% is a universal red flag. Always call back on the official number, never the one they give you.", consequence: "No program. 8% guaranteed doesn't exist. You already knew that." },
      { text: "Ask them to send the information in writing to your address", outcome: "good", delta: 0, detail: "They say they can't do that and pressure you to decide now. Legitimate financial advisors always provide written disclosures. The urgency confirms it's a scam.", consequence: "Urgency confirmed it. Legitimate advisors never say 'decide now.'" }
    ]
  }
];

// ─── Chinese tracks ──────────────────────────────────────────────────────────

const studentScenariosZH = [
  {
    id: "usps",
    scene: "入住週。最後一個箱子還沒拆。你的手機響了。",
    title: "第 1 關 — 配送簡訊",
    setup: "你剛網購了教科書，收到一則陌生號碼的簡訊：",
    message: "USPS：您的包裹（#US9400111899223756）無法完成配送。請點擊連結更新配送偏好：usps-redelivery-us.com",
    choices: [
      { text: "點開連結——你急著要那些書", outcome: "bad", delta: 0, detail: "網站看起來跟真的 USPS 一模一樣。先要填地址，然後要求支付 $1.99 的重新配送費。", followUp: true, followUpChoices: [
        { text: "付了 $1.99，輸入信用卡資料", outcome: "bad", delta: -341.99, detail: "你的信用卡資料被盜，一週後帳單出現 $340 不明消費。總損失：$341.99。", consequence: "書沒了，$341.99 也沒了。房租還有三週到期。" },
        { text: "感覺怪怪的——關掉頁面", outcome: "neutral", delta: 0, detail: "直覺不錯。但你已經點了連結，你的資料可能已被記錄。", consequence: "應該沒事。保險起見，去改一下密碼。" }
      ]},
      { text: "直接去 USPS.com 查詢追蹤號碼", outcome: "good", delta: 0, detail: "根本沒有這筆包裹。這是已知的釣魚簡訊，你保護了自己和信用卡。", consequence: "沒有包裹，沒有問題。教科書週四到了。" },
      { text: "撥打簡訊上的電話", outcome: "bad", delta: -200, detail: "假的 USPS 客服引導你驗證身份，你損失了 $200。", consequence: "$200 消失了。你的教科書又貴了 $200。" }
    ]
  },
  {
    id: "scholarship",
    scene: "期中考週。學費下個月到期。收件匣有 47 封未讀信件。",
    title: "第 2 關 — 獎學金詐騙信",
    setup: "你收到一封自稱「全國學生助學基金會」的 Email：",
    message: "恭喜！您已獲選獲得 $1,500 緊急助學金。請在 48 小時內填寫以下安全表格確認銀行帳戶資料，款項將立即撥付。",
    choices: [
      { text: "填表——你真的很需要這筆錢", outcome: "bad", delta: 0, detail: "表格要求你的銀行帳號、戶名和 SSN。", followUp: true, followUpChoices: [
        { text: "送出——網站看起來很正式", outcome: "bad", delta: -1500, detail: "你的銀行帳戶在 24 小時內被清空。合法的助學金絕不會預先要求銀行資料。損失：$1,500。", consequence: "帳戶一夜之間被清空。你正在電話裡等銀行客服。" },
        { text: "停下來——先 Google 這個機構", outcome: "good", delta: 0, detail: "完全沒有搜尋結果。沒有網站，沒有社群媒體。這個機構根本不存在。你保護了你的帳戶。", consequence: "什麼都沒有。那個機構根本不存在，你關掉頁面繼續讀書。" }
      ]},
      { text: "先 Google「全國學生助學基金會」", outcome: "good", delta: 0, detail: "什麼都查不到。合法的獎學金都登記在 fastweb.com 或你學校財務部門——不會用冷郵件主動聯繫。", consequence: "零結果。合法的助學金不會主動寄冷郵件給你。" },
      { text: "轉寄給學校財務部門確認", outcome: "good", delta: 0, detail: "他們確認這是針對你們學校學生的詐騙信。你的通報可能保護了其他人。", consequence: "已通報全校。三個學生已經點了。" }
    ]
  },
  {
    id: "handshake",
    scene: "春季學期。每個人都在談暑期計畫。你終於也有了一個。",
    title: "第 3 關 — 工讀職缺",
    setup: "你在 Handshake 找到一份遠端資料輸入工讀，時薪 $25，彈性工時。公司有真實網站，你應徵後當天就收到錄取通知。然後 HR 聯繫人寄來了信：",
    message: "歡迎加入，{name}！為了在週一首班前設定薪資，請填寫附件的 W-4 表格，並透過以下安全表格提供您的 SSN 和直撥帳戶資料。",
    choices: [
      { text: "填寫——你需要這份工作", outcome: "bad", delta: 0, detail: "你送出了 SSN 和銀行資料。週一到了，沒有人來信。那家公司的網站是仿冒真實企業的。", followUp: true, followUpChoices: [
        { text: "再等幾天——也許他們比較慢", outcome: "bad", delta: -3200, detail: "你的身份已被出售。身份盜竊平均處理費用：$3,200。", consequence: "用 10 分鐘造成的損害花了 $3,200 才修復。" },
        { text: "直接打給那家公司確認", outcome: "good", delta: 0, detail: "他們完全沒有你的紀錄。你立即申報 SSN 外洩，將損失降到最低。", consequence: "SSN 申報外洩，損失控制住了。重新開始找工作。" }
      ]},
      { text: "要求透過官方公司信箱確認錄取", outcome: "good", delta: 350, detail: "對方無法提供。你向 Handshake 檢舉。真正的公司正在招人——你被轉介給合法的招募人員。簽約預付：+$350。", consequence: "真公司，真招募人員。報到前先拿 $350。" },
      { text: "從公司官網打電話確認", outcome: "good", delta: 350, detail: "他們確認職缺是真實的，但那個貼文是假的，透過正式管道錄用你。+$350。", consequence: "假職缺被下架。你週一開始上班。+$350。" }
    ]
  },
  {
    id: "venmo",
    scene: "週日夜晚。洗完衣服。Venmo 通知跳出來。",
    title: "第 4 關 — Venmo 誤轉",
    setup: "一個陌生人在 Venmo 匯給你 $200，備注寫著「轉錯人了，非常抱歉！」然後他們傳訊息給你：",
    message: "你好，{name}！我不小心把要給室友的 $200 轉給你了。我知道很麻煩——這樣吧，你留 $50 當作補償，回傳給我 $150 就好？真的很不好意思！",
    choices: [
      { text: "聽起來合理——轉 $150 給他們，留下 $50", outcome: "bad", delta: -150, detail: "那筆原始的 $200 是從被盜帳戶發出的，Venmo 會撤銷。你轉出的 $150 卻來自你的真實餘額。你付了 $150，換來一筆根本不存在的 $50。", consequence: "$150 沒了。那 $200 從來不是真的。你付錢換來什麼都沒有。" },
      { text: "叫他們直接透過 Venmo 申請退款", outcome: "good", delta: 0, detail: "正確。Venmo 和 Cash App 都有官方爭議流程。你永遠不需要手動退款——真的轉錯了，平台會處理。", consequence: "不是你的問題。如果是真的誤轉，平台會處理。" },
      { text: "忽略這則訊息", outcome: "neutral", delta: 0, detail: "安全選擇。但如果真的是誤轉，忽略也不太好。正確做法是引導對方聯繫 Venmo 客服。", consequence: "安全。正確做法是引導對方聯繫 Venmo 客服。" }
    ]
  },
  {
    id: "prime",
    scene: "開學週。你一直在取消訂閱省錢。然後這封信出現了。",
    title: "第 5 關 — Amazon 學生優惠",
    setup: "你收到一封 Amazon 的 Email：",
    message: "Amazon 學生 Prime：每月只要 $7.49（原價 $14.99）享有全部 Prime 權益。用 .edu 信箱驗證身份即可領取，優惠即將截止。",
    choices: [
      { text: "看起來像釣魚信——刪除", outcome: "neutral", delta: -87, detail: "其實是真的。Amazon 學生 Prime 是合法方案，你錯過了每年 $87 的節省。", consequence: "$87 跟著信件一起離開了。那個優惠是真的。" },
      { text: "直接去 amazon.com/student 確認", outcome: "good", delta: 87, detail: "官網上確實有這個方案。你註冊並每年省下 $87。有時候好康就是好康。", consequence: "每年省 $87。不是每封信都是陷阱。" },
      { text: "點信裡的連結", outcome: "neutral", delta: 50, detail: "這次是真的，你拿到了折扣。但隨意點陌生郵件的習慣，遲早會讓你付出代價。", consequence: "折扣到手了。這個習慣不會每次都這麼幸運。" }
    ]
  },
  {
    id: "textbook",
    scene: "期末考結束。一小時前你剛掛出商品。第一則訊息來了。",
    title: "第 6 關 — 教科書買家",
    setup: "你在 Facebook Marketplace 出售用過的教科書。有人表示要用 Zelle 付全額 $180，但希望你先把書寄到他的「學生地址」。",
    message: "嘿，{name}！我要買那三本書，$180。我馬上 Zelle 給你——可以寄到我的宿舍地址嗎？期末考忙到沒辦法親自來。",
    choices: [
      { text: "對方付款後就寄出書", outcome: "bad", delta: 0, detail: "他們傳來一張 Zelle 付款確認截圖——但根本沒有真的轉帳。", followUp: true, followUpChoices: [
        { text: "等錢入帳", outcome: "bad", delta: -180, detail: "Zelle 不需要「等待入帳」——如果你的帳戶裡沒有那筆錢，就是沒有轉過來。截圖是假的。書沒了，$180 也沒了。", consequence: "書沒了，$180 也沒了。截圖不是付款。" },
        { text: "寄出前先確認 Zelle 帳戶餘額", outcome: "good", delta: 0, detail: "錢根本不在。你沒有寄書。原則：沒有在帳戶裡實際看到款項前，永遠不要寄出——截圖不算數。", consequence: "沒有錢，就不寄書。書還在。" }
      ]},
      { text: "只接受當面現金交易", outcome: "good", delta: 180, detail: "對方同意，在校園完成交易。$180 到手。高單價物品，現金當面交易永遠最安全。", consequence: "$180 到手。完成。每次都選最安全的方式。" },
      { text: "要求改用有買家保護的 PayPal", outcome: "good", delta: 180, detail: "對方同意，你等款項入帳後再寄書。透過有保護機制的平台收到 $180。", consequence: "$180 確認入帳，書寄出去了。保護機制發揮了作用。" }
    ]
  }
];

const professionalScenariosZH = [
  {
    id: "ezpass",
    scene: "週二上午 8 點 47 分。下次會議三分鐘後開始。一則簡訊進來。",
    title: "第 1 關 — 過路費通知",
    setup: "你正在連續開會，收到一則簡訊：",
    message: "E-ZPass：您有 $6.50 未繳過路費。為避免 $85 罰款，請立即至：ezpass-tollservices.com 繳費",
    choices: [
      { text: "只有 $6.50——趁開會空檔付一下", outcome: "bad", delta: 0, detail: "網站要求你輸入 E-ZPass 帳號和信用卡資料。", followUp: true, followUpChoices: [
        { text: "輸入資料並付款", outcome: "bad", delta: -567, detail: "你的信用卡被盜用。兩天後出現 $567 的詐騙消費。那 $6.50 讓你損失了 $567。", consequence: "$567 詐騙消費。那場會議變得很貴。" },
        { text: "停下來——這個網址看起來不對", outcome: "neutral", delta: 0, detail: "直覺不錯。但你的帳號已經輸入了，請密切監控帳戶。", consequence: "帳號已輸入。在下次通話前設定詐騙警示。" }
      ]},
      { text: "直接登入真正的 E-ZPass 帳戶確認", outcome: "good", delta: 0, detail: "沒有任何未繳款項。這是詐騙——去年在美國騙走超過 $1,000 萬。", consequence: "沒有未繳款，沒有詐騙。你關掉頁面，重新加入會議。" },
      { text: "Google「E-ZPass 詐騙簡訊」", outcome: "good", delta: 0, detail: "大量新聞報導確認這是詐騙。今天收到同樣簡訊的人數以千計。", consequence: "確認是詐騙。今天有數千人收到同樣的簡訊。" }
    ]
  },
  {
    id: "linkedin",
    scene: "上週你更新了 LinkedIn 個人檔案。今天早上，有一則訊息在等你。",
    title: "第 2 關 — LinkedIn 招募訊息",
    setup: "你收到一則 LinkedIn 訊息，對方自稱來自 Deloitte：",
    message: "您好，{name}，我在瀏覽人才資料時看到您的檔案，想主動聯繫。我們目前有一個遠端資料分析師的職缺——時薪 $35，完全遠端，三個月合約，表現良好可轉正職。請問您這週有空進行 15 分鐘的簡短通話嗎？",
    choices: [
      { text: "安排通話——聽起來不錯", outcome: "bad", delta: 0, detail: "通話很順利。對方專業且熟悉職位。隔天收到一封正式的 offer letter。然後：", followUp: true, followUpChoices: [
        { text: "填寫報到表格並提供 SSN", outcome: "bad", delta: -3200, detail: "表格直接送到詐騙集團手上。處理身分盜用的平均費用：$3,200。這份工作從來不存在。", consequence: "$3,200 修復費用。那份工作從來不存在。" },
        { text: "要求透過 Deloitte 官方 HR 管道確認", outcome: "good", delta: 350, detail: "招募人員開始閃避。你直接寄信給 Deloitte HR——他們確認職缺是真實的。你拿到這份工作，簽約預付：+$350。", consequence: "真實職缺，真實公司。報到前先拿 +$350。" }
      ]},
      { text: "先 Google 這位招募人員的名字 + Deloitte", outcome: "bad", delta: 0, detail: "他的 LinkedIn 看起來很真實，但帳號是三週前才建立的。", followUp: true, followUpChoices: [
        { text: "應該沒問題——安排通話", outcome: "bad", delta: -3200, detail: "通話順利，你填了報到表格。身分盜用處理費用：$3,200。", consequence: "$3,200 修復費用。那個帳號只有三週。" },
        { text: "先寄信給 Deloitte HR 確認再回覆", outcome: "good", delta: 350, detail: "Deloitte HR 確認職缺存在，並把你轉介給真正的招募人員。+$350。", consequence: "真正的招募人員，真正的職缺。+$350。" }
      ]},
      { text: "忽略——感覺太好了不像真的", outcome: "neutral", delta: -350, detail: "結果 Deloitte 真的在招人，那位招募人員也是真的。你錯過了 $350 的簽約預付和真實的工作機會。", consequence: "Deloitte 填補了那個職缺。簽約預付給了別人。" }
    ]
  },
  {
    id: "hinge",
    scene: "三週的對話。Alex 記得你狗的名字。今天的訊息感覺不一樣。",
    title: "第 3 關 — 交友 App",
    setup: "你在交友 App 上認識 Alex 已經三週了，對話一直很自然。今天他傳來：",
    message: "我通常不會這樣跟剛認識的人說，但我很信任你。我表弟在管一個私人加密貨幣投資池——我上個月只放了 $500 就賺了 $3,000。這週五截止報名，要不要一起？不一定要參加啦。",
    choices: [
      { text: "問更多細節——你有點好奇", outcome: "bad", delta: 0, detail: "Alex 傳來一個看起來很專業的交易平台連結，有即時圖表和漂亮的帳戶頁面。", followUp: true, followUpChoices: [
        { text: "投入 $500 試試", outcome: "bad", delta: -500, detail: "平台顯示你賺了 $200，鼓勵你加碼。當你想提款時，平台消失了。損失：$500。", consequence: "$500 消失了。Alex 現在用不同的名字在另一個 App 上。" },
        { text: "先 Google 這個平台的名字", outcome: "good", delta: 0, detail: "跳出大量詐騙回報。這叫做殺豬盤——Alex 花了三週在你身上，那是一份工作，不是感情。", consequence: "殺豬盤確認。Alex 在你身上花了三週，那是一份工作。" }
      ]},
      { text: "婉拒並轉換話題", outcome: "neutral", delta: 0, detail: "Alex 暫時退後——幾天後又再次提起。持續施壓是劇本的一部分。", consequence: "他們還會再提。劇本永遠有第二幕。" },
      { text: "直接封鎖並檢舉", outcome: "good", delta: 0, detail: "做得好。Alex 現在還在 App 上，對著其他人說同樣的話。你的檢舉可能保護了別人。", consequence: "帳號已移除。你可能剛保護了下一個目標。" }
    ]
  },
  {
    id: "microsoft",
    scene: "下午 3 點 14 分。文件寫到一半。你的螢幕突然變紅。",
    title: "第 4 關 — IT 安全警告",
    setup: "你的工作筆電突然跳出一個彈窗：",
    message: "微軟安全警告：偵測到您的帳號有來自羅馬尼亞的異常登入。您的檔案可能面臨風險。請立即致電微軟客服：1-800-642-7676。請勿關閉此視窗。",
    choices: [
      { text: "打那個電話——工作檔案都在這台電腦上", outcome: "bad", delta: 0, detail: "「微軟技術人員」要求遠端存取你的電腦以「執行診斷」。", followUp: true, followUpChoices: [
        { text: "允許遠端存取", outcome: "bad", delta: -2400, detail: "他們安裝了惡意軟體，存取你的銀行 App，並在你發現之前轉走 $2,400。", consequence: "你看著他們「修復」電腦時，$2,400 消失了。" },
        { text: "掛掉電話，改打給公司 IT 部門", outcome: "good", delta: 0, detail: "IT 確認是假彈窗，兩分鐘內清除。微軟從不主動打電話告知安全警告。", consequence: "IT 兩分鐘搞定。微軟從不打電話。你的 IT 部門才是。" }
      ]},
      { text: "關掉瀏覽器，聯絡公司 IT 部門", outcome: "good", delta: 0, detail: "正確。微軟的安全警告從不會顯示電話號碼。IT 立即處理。", consequence: "立刻清除。那個電話號碼就是破綻。" },
      { text: "先 Google 那個電話號碼", outcome: "good", delta: 0, detail: "該號碼出現在多個詐騙回報網站。你關掉瀏覽器，改聯絡 IT 部門。", consequence: "詐騙確認。關掉瀏覽器，通知 IT。" }
    ]
  },
  {
    id: "chase",
    scene: "週六早晨。Chase 寄來一封信。你差點把它和外賣菜單一起丟掉。",
    title: "第 5 關 — 信用卡優惠",
    setup: "你收到一封 Chase Sapphire 的信：",
    message: "新卡友優惠：前三個月消費滿 $500，即可獲得 $200 現金回饋。條款與細則適用。",
    choices: [
      { text: "丟掉——大概是垃圾信", outcome: "neutral", delta: -200, detail: "這是真正的 Chase 優惠，你錯過了 $200。", consequence: "$200 優惠到期了。是真的。" },
      { text: "閱讀完整條款後申請", outcome: "good", delta: 200, detail: "年費：第一年 $0，之後每年 $95。你達到消費門檻並獲得 $200 回饋。淨收益：$200。", consequence: "$200 現金回饋，年費記錄在案。淨收益：+$200。" },
      { text: "不看條款直接申請", outcome: "neutral", delta: -50, detail: "你拿到了 $200 回饋，但沒注意到年費。第二年之後：淨虧損 -$50。記得看條款。", consequence: "紅利到手，年費沒注意到。第二年的損失超過第一年的獲益。" }
    ]
  },
  {
    id: "airbnb",
    scene: "出差還有兩週。你找到了一個完美的地方。房東在你訂房前傳來訊息。",
    title: "第 6 關 — 出差訂房",
    setup: "你找到一間不錯的 Airbnb 準備出差使用。房東在你預訂前傳訊息：",
    message: "您好，{name}！看到您對我的房源感興趣。本週我有特別折扣——如果您透過 Zelle 直接與我交易而不走 Airbnb，可以打八折。省去平台費對我們雙方都好。",
    choices: [
      { text: "用 Zelle 付款省 $120", outcome: "bad", delta: -600, detail: "你轉了 $600。房東消失了。房源是假的。Zelle 轉帳即時且不可撤銷，沒有買家保護。損失：$600。", consequence: "$600 消失了。沒有房間，沒有房東，Zelle 沒有爭議流程。" },
      { text: "只透過 Airbnb 訂房", outcome: "good", delta: 0, detail: "正確。任何要求繞過平台交易的房東，不是在詐騙你就是違反 Airbnb 條款。無論如何，你都會失去買家保護。", consequence: "行程確認。沒有折扣。也沒有損失 $600。" },
      { text: "要求收據和推薦人再付款", outcome: "bad", delta: -600, detail: "他們提供偽造評價和假收據。你用 Zelle 付款，房源消失了。不管有沒有文件，平台外付款都沒有任何保護。", consequence: "$600 消失了。錢一轉出，文件就沒意義了。" }
    ]
  }
];

const retireeScenariosZH = [
  {
    id: "medicare",
    scene: "週二下午。午飯吃完了。電話響了——一個官方的聲音。",
    title: "第 1 關 — 醫療保險電話",
    setup: "你接到一通電話，對方自稱是 Medicare 的代表：",
    message: "您好，這裡是 Medicare，請問是 {name} 嗎？關於您的補充保險，您目前的方案將在 7 天後到期，若不續保將中斷保障。為避免保障中斷，請立即確認您的 Medicare ID 號碼和出生日期。",
    choices: [
      { text: "提供 Medicare ID——不能讓保障中斷", outcome: "bad", delta: 0, detail: "他們現在有了你的 Medicare ID 和出生日期。接著他們又問：", followUp: true, followUpChoices: [
        { text: "提供社會安全號碼完成驗證", outcome: "bad", delta: -3200, detail: "你的身份遭到盜用。Medicare 詐騙與身份盜竊的平均處理費用為 $3,200。", consequence: "$3,200 詐騙修復費用。你的保障從來不需要續保。" },
        { text: "掛掉電話，直接撥 1-800-MEDICARE", outcome: "good", delta: 0, detail: "Medicare 確認你的方案正常，沒有任何到期問題。那通電話是詐騙。請向 1-800-MEDICARE 檢舉。", consequence: "保障正常。那通電話是詐騙。你知道要去確認。" }
      ]},
      { text: "掛掉，直接撥 1-800-MEDICARE 確認", outcome: "good", delta: 0, detail: "你的保障完全正常。Medicare 從不打電話要求提供你的 ID——他們早就有了。這是針對退休人士最常見的詐騙之一。", consequence: "方案正常。Medicare 從不打電話要你的 ID。搞定。" },
      { text: "要求他們先寄書面通知", outcome: "good", delta: 0, detail: "他們掛掉電話了。合法的政府機構隨時都能提供書面通知。詐騙集團等不了。", consequence: "他們掛掉了。騙子不搞書面作業。那就是你的答案。" }
    ]
  },
  {
    id: "grandparent",
    scene: "傍晚。新聞正在播。電話響了——聽起來像是他的聲音。",
    title: "第 2 關 — 緊急求救電話",
    setup: "電話響了，聽起來是你孫子慌亂的聲音：",
    message: "奶奶，是我。我遇到大麻煩了。我發生了車禍，被警察逮捕了。拜託不要告訴爸媽——他們會很擔心的。我需要 $3,000 的保釋金。一個律師會打電話給你說怎麼匯款。求你幫幫我。",
    choices: [
      { text: "開始想辦法籌錢——孫子需要你", outcome: "bad", delta: 0, detail: "一個「律師」打電話來，指示你電匯 $3,000 或購買禮品卡。", followUp: true, followUpChoices: [
        { text: "買禮品卡，把號碼唸給他們", outcome: "bad", delta: -3000, detail: "錢立刻消失，禮品卡付款無法追蹤也無法撤銷。你的真實孫子在家，平安無事。那個聲音是 AI 合成的。損失：$3,000。", consequence: "$3,000 消失了。你的孫子在家，平安無事。那個聲音是 AI。" },
        { text: "掛掉，直接打給孫子本人的電話", outcome: "good", delta: 0, detail: "他馬上接了，在家，平安。那個聲音是 AI 模仿生成的。永遠透過你已有的號碼確認——絕對不要照對方指示行動。", consequence: "他很好，他甚至不知道你接了那通電話。" }
      ]},
      { text: "掛掉，直接打給孫子本人的電話", outcome: "good", delta: 0, detail: "他接了，他很好。那個聲音是 AI 生成的。永遠透過你自己知道的號碼驗證——不要透過對方提供的方式聯繫。", consequence: "他在家。聲音是 AI。永遠用你已有的號碼確認。" },
      { text: "問一個只有真正的孫子才知道的問題", outcome: "good", delta: 0, detail: "對方答不上來，掛掉了。使用 AI 語音複製的詐騙集團無法回答個人問題。這是對抗這種詐騙最有效的防禦方式之一。", consequence: "他們掛掉了。沒有演算法知道的問題，就是最好的防禦。" }
    ]
  },
  {
    id: "irs",
    scene: "早餐後。自動語音電話。對方知道你的名字。",
    title: "第 3 關 — 國稅局來電",
    setup: "你接到一通自動語音電話：",
    message: "這裡是美國國稅局（IRS）。根據我們的紀錄，您有 $2,340 的聯邦稅款未繳清。您的逮捕令已核發。為避免立即採取法律行動，請按 1 與 IRS 官員通話。",
    choices: [
      { text: "按 1——不想惹上法律麻煩", outcome: "bad", delta: 0, detail: "「IRS 官員」說你必須立即以禮品卡或電匯付款，否則將被逮捕。", followUp: true, followUpChoices: [
        { text: "用禮品卡付款，盡快解決", outcome: "bad", delta: -2340, detail: "IRS 從不接受禮品卡。永遠不會。錢沒了。損失：$2,340。", consequence: "$2,340 消失了。那通電話裡唯一真實的東西是你的恐懼。" },
        { text: "掛掉，直接撥 IRS 官方電話 1-800-829-1040", outcome: "good", delta: 0, detail: "沒有任何欠款紀錄。IRS 永遠先以書面通知——不會用威脅語氣打電話。請向 FTC 檢舉此號碼。", consequence: "沒有欠款，沒有逮捕令。威脅本身就是整個騙局。" }
      ]},
      { text: "掛掉——IRS 都是先寄信，不會這樣打電話", outcome: "good", delta: 0, detail: "正確。IRS 在任何電話聯繫之前都會先寄書面通知。以逮捕威脅的電話是詐騙的通用特徵。", consequence: "IRS 寄信。電話逮捕威脅永遠是詐騙。" },
      { text: "打給你的會計師確認是否真的欠稅", outcome: "good", delta: 0, detail: "會計師確認你完全沒有欠稅問題。IRS 沒有任何紀錄。你向 FTC 檢舉了這通電話。", consequence: "一切正常。你向 FTC 舉報了那個號碼。" }
    ]
  },
  {
    id: "techsupport",
    scene: "晚飯後。你坐下來查看郵件。螢幕突然充滿紅字，伴隨著巨大警報聲。",
    title: "第 4 關 — 電腦警告彈窗",
    setup: "電腦突然發出巨響，整個螢幕被這則訊息佔滿：",
    message: "警告：您的電腦已遭入侵。您的個人檔案、密碼和銀行資料面臨風險。請立即致電微軟客服：1-888-265-4391。請勿關閉電腦。",
    choices: [
      { text: "打那個號碼——我的銀行資料可能被盜了", outcome: "bad", delta: 0, detail: "「技術人員」要求遠端存取你的電腦以「掃描病毒和保護帳戶」。", followUp: true, followUpChoices: [
        { text: "允許遠端存取——他們好像很懂", outcome: "bad", delta: -2400, detail: "在你看著他們「修復」電腦的同時，他們存取了你的網路銀行並轉走 $2,400。你隔天才發現。", consequence: "在你看著進度條的同時，$2,400 消失了。" },
        { text: "掛掉，重新啟動電腦", outcome: "good", delta: 0, detail: "警報消失了。那只是一個瀏覽器彈窗，偽裝成系統訊息。微軟的安全警告從不會附帶電話號碼。", consequence: "十秒鐘搞定。彈窗不會打電話，真正的威脅也不會。" }
      ]},
      { text: "關掉瀏覽器，重新啟動電腦", outcome: "good", delta: 0, detail: "警報和訊息立刻消失。那是一個瀏覽器彈窗，不是真正的系統警告。真正的安全威脅不會附帶電話號碼。", consequence: "幾秒鐘清除。真正的安全威脅不會附帶電話號碼。" },
      { text: "先請家人看一下", outcome: "good", delta: 0, detail: "他們一眼就認出這是假的瀏覽器警告。重新啟動瀏覽器就清除了。多一個人看永遠是好主意。", consequence: "三十秒搞定。多一雙眼睛仍然是你最好的安全工具。" }
    ]
  },
  {
    id: "costco",
    scene: "你想去 Costco 好幾個月了。一封 Email 在對的時間出現。",
    title: "第 5 關 — 會員優惠",
    setup: "你收到一封 Costco 的 Email：",
    message: "限時優惠：Costco 新會員首年只要 $20（原價 $65）。點擊領取折扣，優惠即將截止。",
    choices: [
      { text: "看起來像詐騙——刪除", outcome: "neutral", delta: -45, detail: "其實是真的。Costco 確實有推出首年優惠。你錯過了 $45 的節省。", consequence: "是真的。$45 跟著信件一起離開了。" },
      { text: "直接去 Costco.com 確認", outcome: "good", delta: 45, detail: "官網上確實有這個優惠。你加入並省下 $45。有時候好康就是好康。", consequence: "每年省 $45。真實優惠存在，你只是先去確認了。" },
      { text: "打 Costco 客服電話確認", outcome: "good", delta: 45, detail: "他們確認了這個優惠。你透過電話報名並省下 $45。打官方電話永遠是安全的確認方式。", consequence: "省了 $45。打官方電話永遠是安全的確認方式。" }
    ]
  },
  {
    id: "investment",
    scene: "週三下午。你正在查看帳戶。電話響了——螢幕顯示是 Fidelity。",
    title: "第 6 關 — 投資機會",
    setup: "你接到一通電話，對方自稱來自 Fidelity Investments：",
    message: "午安，{name}。我打電話是因為根據您的資料，您符合我們的高齡優先定存方案資格——保證年報酬 8%，FDIC 保障，最低投入 $5,000。這個利率只透過直接配置方式提供。請問我可以為您說明細節嗎？",
    choices: [
      { text: "聽聽看細節——8% 是個不錯的利率", outcome: "bad", delta: 0, detail: "他們解釋你需要電匯資金以「繞過標準手續費」，並要求你的帳號。", followUp: true, followUpChoices: [
        { text: "提供帳號——是 Fidelity，很安全", outcome: "bad", delta: -5000, detail: "這不是 Fidelity。來電號碼是偽造的。你的 $5,000 消失了。合法的投資不需要電匯來繞過正常流程。損失：$5,000。", consequence: "$5,000 消失了。電話號碼是偽造的。他們知道你有這筆錢。" },
        { text: "掛掉，用官方號碼致電 Fidelity 詢問這個方案", outcome: "good", delta: 0, detail: "Fidelity 沒有這個方案。來電號碼是仿冒的。你向 FTC 和州檢察長辦公室檢舉。", consequence: "沒有這個方案。偽造來電顯示是個 $5,000 的把戲，你沒上當。" }
      ]},
      { text: "掛掉，用 Fidelity 官方號碼確認", outcome: "good", delta: 0, detail: "這個方案不存在。目前定存利率約 4-5%——保證 8% 是通用的詐騙紅旗。永遠用官方號碼回撥，不要用對方給的號碼。", consequence: "不存在。保證 8% 的方案不存在。你已經知道了，只是去確認。" },
      { text: "要求他們將資料寄到你的地址", outcome: "good", delta: 0, detail: "他們說沒辦法，並施壓要你當下決定。合法的財務顧問永遠提供書面揭露文件。這種緊迫感證明是詐騙。", consequence: "緊迫感確認了一切。真正的顧問不會說「現在就要決定」。" }
    ]
  }
];

// ─── Main content object ─────────────────────────────────────────────────────

export const CONTENT = {
  en: {
    tagline: "Think you can't be scammed?",
    sub: "Most people who got scammed thought so.",
    nameLabel: "What's your name?",
    namePlaceholder: "Enter your name",
    jobLabel: "What describes you best?",
    confirmBtn: "Lock in my answer →",
    footerNote: "Not every scenario is a scam.\u00a0 ·\u00a0 Your balance starts at $0.",
    jobs: {
      student:      { label: "Student",      icon: "GraduationCap", desc: "Campus, side hustles, job hunting", hook: "You're heading into your first year of college. Tuition, rent, groceries — all on you now, for the first time. Every decision counts." },
      professional: { label: "Professional", icon: "Briefcase",     desc: "Work, travel, recruiting",         hook: "Best stretch of your career. New title, 15% raise, company card. You're doing well — and the people around you have noticed." },
      retiree:      { label: "Retiree",      icon: "Home",          desc: "Benefits, investments, family",    hook: "Forty years in. Last day of work was Friday. First pension deposit lands Monday. You've earned the right to relax — which is exactly when the scams come looking." },
    },
    startBtn: "Find out →",
    netWorth: "Net balance",
    round: "Round",
    of: "of",
    nextBtn: "Continue →",
    finalTitle: "Your results",
    yourType: "Your scam type",
    yourWeakness: "Your weakness",
    shareText: "Share your result",
    challengeText: "Challenge a friend →",
    scamAdviser: "Even you couldn't tell? Try ScamAdviser →",
    reviveCta: "Scam University →",
    seeResults: "See results →",
    playAgain: "Play again",
    downloadCard: "Download result card ↓",
    copied: "Copied to clipboard!",
    copyFailed: "Couldn't copy — share manually",
    scenarios: {
      student:      studentScenariosEN,
      professional: professionalScenariosEN,
      retiree:      retireeScenariosEN,
    },
    types: {
      untouchable:   { label: "The Untouchable",      icon: "ShieldCheck",  desc: "Scammers have you on a blocklist. You verify before you click, and you read the fine print. Rare." },
      tooNice:       { label: "The Too-Nice One",      icon: "Heart",        desc: "You trusted the connection. Weeks of conversation felt real. The voice sounded like someone you love. Scammers invest that time because it pays off every time." },
      fomo:          { label: "The FOMO Victim",       icon: "TrendingDown", desc: "The deadline was fake. The fine was invented. But the fear of missing out — on money, on avoiding a penalty — is real. That fear is the entire attack surface." },
      chaos:         { label: "The Chaos Agent",       icon: "Shuffle",      desc: "Your threat model needs work. You avoided some traps and walked into others for no clear reason." }
    },
    weaknesses: {
      urgency:      { title: "Weakness: urgency",              body: "When someone says pay now or face consequences, your brain skips the verification step. That's not stupidity — that's how we're all wired. Scammers know this better than anyone." },
      trust:        { title: "Weakness: trust built over time", body: "You're not gullible — you're human. Whether it's weeks of conversation or a voice on the phone, enough familiarity lowers anyone's guard. That's why the con takes time, not minutes." },
      authority:    { title: "Weakness: authority",            body: "A badge, a letterhead, or a familiar brand name bypassed your skepticism. Scammers impersonate institutions precisely because it works." },
      none:         { title: "No identified weakness",         body: "You didn't fall for anything and you took the real opportunities. Either you've seen these before, or you're just wired differently. Either way — don't get cocky." }
    },
    outcomes: {
      positive: (n) => `You came out ahead: +$${Math.abs(n).toFixed(2)}`,
      zero:     ()  => `You broke even. Protected, but left money on the table.`,
      negative: (n) => `You lost: -$${Math.abs(n).toFixed(2)}`
    },
    quips: {
      high:  "Scammers don't bother people like you.",
      mid:   "A few close calls. You held your ground.",
      low:   "They saw you coming.",
      worst: "You single-handedly funded someone's vacation."
    }
  },

  zh: {
    tagline: "你覺得自己不會被騙？",
    sub: "大多數被騙過的人也這樣想過。",
    nameLabel: "你叫什麼名字？",
    namePlaceholder: "輸入你的名字",
    jobLabel: "你目前的身份是？",
    confirmBtn: "確認我的答案 →",
    footerNote: "並非每個情境都是詐騙。\u00a0 ·\u00a0 你的起始損益為 $0。",
    jobs: {
      student:      { label: "學生",    icon: "GraduationCap", desc: "校園、打工、求職", hook: "你即將開始大學第一年。學費、房租、伙食——第一次全都要自己來。每一個決定都算數。" },
      professional: { label: "上班族",  icon: "Briefcase",     desc: "工作、出差、招募", hook: "這是你這幾年來最好的一季。新頭銜、薪水漲了 15%、公司卡在手。你發展得很好——身邊的人也注意到了。" },
      retiree:      { label: "退休人士", icon: "Home",          desc: "保險、投資、家人", hook: "四十年了。上週五是最後一個上班日。週一第一筆退休金入帳。你終於值得好好休息了——而這正是詐騙開始找上門的時候。" },
    },
    startBtn: "開始測試 →",
    netWorth: "目前損益",
    round: "第",
    of: "關，共",
    nextBtn: "繼續 →",
    finalTitle: "你的結果",
    yourType: "你的被騙體質",
    yourWeakness: "你的弱點",
    shareText: "分享你的結果",
    challengeText: "挑戰朋友 →",
    scamAdviser: "連聰明的你都判斷不出？試試 ScamAdviser →",
    reviveCta: "Scam University →",
    seeResults: "查看結果 →",
    playAgain: "再玩一次",
    downloadCard: "下載結果卡片 ↓",
    copied: "已複製到剪貼簿！",
    copyFailed: "複製失敗，請手動分享",
    scenarios: {
      student:      studentScenariosZH,
      professional: professionalScenariosZH,
      retiree:      retireeScenariosZH,
    },
    types: {
      untouchable:   { label: "完全免疫型",  icon: "ShieldCheck",  desc: "詐騙集團已把你列為黑名單。你在點擊之前會先確認，也會仔細閱讀條款。這種人很少見。" },
      tooNice:       { label: "好人卡受害者", icon: "Heart",        desc: "你相信了那段感情。那段對話感覺很真實，那個聲音聽起來像你愛的人。詐騙集團花時間建立這種熟悉感，因為這每次都有效。" },
      fomo:          { label: "FOMO 型",     icon: "TrendingDown", desc: "截止日期是假的。罰款是捏造的。但那種「錯過了就糟了」的恐懼——害怕損失金錢、害怕被追罰——是真實的。那種恐懼就是整個攻擊面。" },
      chaos:         { label: "隨機應變型",  icon: "Shuffle",      desc: "你的判斷標準不太穩定——有時識破，有時中招，規律不明顯。防詐需要一套系統，不只是直覺。" }
    },
    weaknesses: {
      urgency:      { title: "你的弱點：緊迫感",       body: "當有人說現在不付就會被罰款，你的大腦會跳過驗證步驟。這不是愚蠢——這是人類的本能。詐騙集團比任何人都更了解這一點。" },
      trust:        { title: "你的弱點：時間建立的信任", body: "你不是容易上當——你只是個人。無論是幾週的對話還是電話裡熟悉的聲音，足夠的熟悉感都會讓任何人放下防線。" },
      authority:    { title: "你的弱點：權威感",       body: "一個徽章、一個信頭或一個熟悉的品牌名稱繞過了你的懷疑。詐騙集團模仿機構，正是因為這招有效。" },
      none:         { title: "未發現明顯弱點",         body: "你沒有中任何一個陷阱，也把握了真實的機會。也許你見過這些套路，也許你天生就有警覺性。不管哪種——別太自滿。" }
    },
    outcomes: {
      positive: (n) => `你賺到了：+$${Math.abs(n).toFixed(2)}`,
      zero:     ()  => `持平。沒有損失，但也錯過了一些機會。`,
      negative: (n) => `你損失了：-$${Math.abs(n).toFixed(2)}`
    },
    quips: {
      high:  "詐騙集團不會浪費時間在你身上。",
      mid:   "幾次差點中招，但你撐住了。",
      low:   "他們一眼就看出你了。",
      worst: "你一個人資助了某個詐騙犯的度假。"
    }
  }
};

// ─── Revival hooks (curiosity-driven debrief per scam scenario) ──────────────
// Replace the placeholder URLs with real Scam University lesson links when available.

const SA_CHECK_WEBSITE = 'https://www.scamadviser.com/check-website';
const SA_RESULT = SA_CHECK_WEBSITE;
const suURL = () => SA_CHECK_WEBSITE;

const REVIVE_HOOKS = {
  // Student track
  usps:       { en: { hook: "$1.99 is designed to be below your fraud-detection threshold. Scammers picked that amount because it's too small to question.", url: suURL('usps') }, zh: { hook: "$1.99 是刻意設計的，低於你的詐騙警戒門檻。詐騙集團挑這個數字，就是因為它小到讓你懶得質疑。", url: suURL('usps') } },
  scholarship: { en: { hook: "The 48-hour deadline was manufactured. Creating urgency that short-circuits verification is one of the most documented techniques in fraud psychology.", url: suURL('scholarship') }, zh: { hook: "48 小時截止日期是假造的。製造緊迫感讓人跳過核查，是詐騙心理學中記錄最完整的技術之一。", url: suURL('scholarship') } },
  handshake:  { en: { hook: "The company had a real website, a LinkedIn page, and a cloned office address. Everything except employees. Job scams targeting students rose 400% since 2022.", url: suURL('handshake') }, zh: { hook: "那家公司有真實網站、LinkedIn 頁面、複製的辦公室地址。唯獨沒有員工。針對學生的求職詐騙自 2022 年以來成長了 400%。", url: suURL('handshake') } },
  venmo:      { en: { hook: "The $200 came from a stolen card and was always going to get reversed. The apology, the $50 offer — all of it was scripted to make the $150 feel like your decision.", url: suURL('venmo') }, zh: { hook: "那筆 $200 來自被盜信用卡，一開始就會被沖銷。道歉、留 $50 的提議——全部都是劇本，目的是讓那 $150 感覺像是你主動送出去的。", url: suURL('venmo') } },
  textbook:   { en: { hook: "A screenshot is not a payment. This one was a pixel-for-pixel copy of a real Zelle notification. Zelle has no dispute process — that's why they used it.", url: suURL('textbook') }, zh: { hook: "截圖不是付款。這張截圖是真實 Zelle 通知的逐像素複製版。Zelle 沒有爭議處理流程——這就是他們選 Zelle 的原因。", url: suURL('textbook') } },
  // Professional track
  ezpass:     { en: { hook: "$6.50 is below your mental threat threshold. That number wasn't chosen randomly — it's the amount that makes most people click without thinking. This scam made over $10M in the US last year.", url: suURL('ezpass') }, zh: { hook: "$6.50 低於你的心理威脅門檻。這個數字不是隨便選的——它是讓多數人不假思索就點擊的金額。這個詐騙去年在美國騙走超過 $1,000 萬。", url: suURL('ezpass') } },
  linkedin:   { en: { hook: "Three weeks old account. Stolen headshot from a real Deloitte employee. Cloned job description. Recruiter impersonation campaigns can run dozens of targets simultaneously.", url: suURL('linkedin') }, zh: { hook: "三週大的帳號。從真實 Deloitte 員工那裡盜來的大頭照。複製的職缺描述。招募人員冒充詐騙可以同時對幾十個目標進行。", url: suURL('linkedin') } },
  hinge:      { en: { hook: "Three weeks of conversation is an investment, not patience. Pig butchering scams are named for exactly what they do: fatten the target before the slaughter.", url: suURL('hinge') }, zh: { hook: "三週的對話是投資，不是耐心。殺豬盤詐騙的名字來自它實際做的事：把目標養肥，再宰。", url: suURL('hinge') } },
  microsoft:  { en: { hook: "The pop-up copied Microsoft's exact error format. It was a browser page — not a system message. Closing the tab removes it in seconds. The entire setup existed to get you to make one phone call.", url: suURL('microsoft') }, zh: { hook: "彈窗複製了 Microsoft 的確切錯誤格式。那是一個瀏覽器頁面，不是系統訊息。關掉分頁幾秒內就能清除。整個設計只是為了讓你打那通電話。", url: suURL('microsoft') } },
  airbnb:     { en: { hook: "The 20% discount was the lure. Off-platform Zelle payments are irreversible and have zero dispute protection. Scammers know both facts. Now you do too.", url: suURL('airbnb') }, zh: { hook: "那個 20% 折扣是誘餌。平台外的 Zelle 付款無法撤回，也沒有任何爭議保護機制。詐騙集團知道這兩件事。現在你也知道了。", url: suURL('airbnb') } },
  // Retiree track
  medicare:   { en: { hook: "Medicare already has your ID — that's why they never need to call and ask for it. The 7-day expiration was manufactured to prevent you from having time to check.", url: suURL('medicare') }, zh: { hook: "Medicare 已經有你的 ID 了——這就是為什麼他們從不需要打電話來索取。那個 7 天到期日是刻意設計的，為了讓你來不及打電話查詢。", url: suURL('medicare') } },
  grandparent:{ en: { hook: "The voice was AI-generated, trained on publicly available audio. Calling his real number takes 10 seconds. This scam has stolen over $1 billion from grandparents across North America.", url: suURL('grandparent') }, zh: { hook: "那個聲音是 AI 生成的，訓練資料來自公開的音訊。打一通電話給他真正的手機號碼需要 10 秒。這個詐騙在北美已經從祖父母身上騙走超過 10 億美元。", url: suURL('grandparent') } },
  irs:        { en: { hook: "The IRS contacts taxpayers by mail first — always, by law. An arrest threat over the phone is a legal impossibility. But fear moves faster than reason.", url: suURL('irs') }, zh: { hook: "IRS 依法一律先寄信——從不例外。電話上的逮捕威脅在法律上根本不存在。但恐懼的速度比理性快。", url: suURL('irs') } },
  techsupport:{ en: { hook: "The alarm was a browser audio file. The red screen was a webpage. Closing the tab clears it in two seconds. The entire setup existed to get you to make one phone call.", url: suURL('techsupport') }, zh: { hook: "那個警報是瀏覽器的音效檔。紅色畫面是一個網頁。關掉分頁兩秒內就能清除。整個設置只為了讓你打那通電話。", url: suURL('techsupport') } },
  investment: { en: { hook: "Guaranteed 8% returns don't exist in any legitimate market. The caller ID was spoofed — your phone showed Fidelity because the scammer paid $5 to make it. That's their entire overhead on a $5,000 theft.", url: suURL('investment') }, zh: { hook: "有保證的 8% 報酬在任何合法市場都不存在。來電顯示是偽造的——手機顯示 Fidelity，是因為詐騙集團花 5 美元設定成這樣的。那就是他們竊取 $5,000 的全部成本。", url: suURL('investment') } },
};

export { SA_RESULT, SA_CHECK_WEBSITE };

export function getReviveHooks(wrongScenarios, lang) {
  return wrongScenarios
    .map(id => {
      const entry = REVIVE_HOOKS[id];
      if (!entry) return null;
      return { id, ...entry[lang] };
    })
    .filter(Boolean);
}

// ─── Result logic ────────────────────────────────────────────────────────────

const FINANCIAL_SCAM_IDS  = ['ezpass', 'usps', 'scholarship', 'medicare', 'irs'];
const TRUST_SCAM_IDS      = ['hinge', 'grandparent', 'linkedin'];
const TECH_SCAM_IDS       = ['microsoft', 'techsupport'];

export function getType(wrongScenarios, balance) {
  if (wrongScenarios.length === 0 && balance >= 0) return 'untouchable';

  const financial = wrongScenarios.filter(id => FINANCIAL_SCAM_IDS.includes(id)).length;
  const trust     = wrongScenarios.filter(id => TRUST_SCAM_IDS.includes(id)).length;
  const tech      = wrongScenarios.filter(id => TECH_SCAM_IDS.includes(id)).length;

  // Dominant category wins; ties go to financial
  if (trust > financial && trust > tech) return 'tooNice';  // trusted the relationship
  if (financial >= trust && financial > 0) return 'fomo';   // feared missing out on money
  if (tech > 0) return 'chaos';

  // Missed real offers (wrongScenarios empty, balance < 0) or no clear pattern
  return 'chaos';
}

export function getWeakness(wrongScenarios, balance) {
  if (wrongScenarios.length === 0 && balance >= 0) return 'none';

  const financial = wrongScenarios.filter(id => FINANCIAL_SCAM_IDS.includes(id)).length;
  const trust     = wrongScenarios.filter(id => TRUST_SCAM_IDS.includes(id)).length;
  const tech      = wrongScenarios.filter(id => TECH_SCAM_IDS.includes(id)).length;

  if (trust > financial && trust > tech) return 'trust';
  if (financial >= trust && financial > 0) return 'urgency';
  if (tech > 0) return 'authority';
  return 'urgency';
}

export function formatBalance(balance) {
  return balance >= 0
    ? `+$${balance.toFixed(2)}`
    : `-$${Math.abs(balance).toFixed(2)}`;
}

export function getQuip(t, balance) {
  if (balance > 100) return t.quips.high;
  if (balance >= 0)  return t.quips.mid;
  if (balance > -500) return t.quips.low;
  return t.quips.worst;
}

export function getInsightScore(wrongScenarios) {
  return Math.max(0, 6 - wrongScenarios.length);
}
