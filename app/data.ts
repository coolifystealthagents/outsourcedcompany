export const site = {
  "domain": "OutsourcedCompany.com",
  "slug": "outsourcedcompany",
  "brand": "Outsourced Company",
  "primary": "outsourced company",
  "audience": "small businesses deciding what company functions to outsource first",
  "angle": "function-by-function outsourcing plans with risk controls",
  "style": "Boardroom monochrome",
  "dark": "#111111",
  "color": "#111827",
  "accent": "#dc2626",
  "heroImage": "/images/operations-meeting.jpg",
  "serviceImage": "/images/operations-meeting.jpg",
  "alt": "two people with laptops talking across a table in a glass-walled office",
  "badge": "Outsource map"
} as const;
export const services = [
  { slug: "back-office-operations", title: "Back-Office Operations", desc: "Filipino business operations specialists can handle back-office operations with documented workflows, approval limits, and owner review." },
  { slug: "executive-administration", title: "Executive Administration", desc: "Filipino business operations specialists can handle executive administration with documented workflows, approval limits, and owner review." },
  { slug: "customer-experience-support", title: "Customer Experience Support", desc: "Filipino business operations specialists can handle customer experience support with documented workflows, approval limits, and owner review." },
  { slug: "sales-administration", title: "Sales Administration", desc: "Filipino business operations specialists can handle sales administration with documented workflows, approval limits, and owner review." },
  { slug: "finance-operations-support", title: "Finance Operations Support", desc: "Filipino business operations specialists can handle finance operations support with documented workflows, approval limits, and owner review." },
  { slug: "recruitment-coordination", title: "Recruitment Coordination", desc: "Filipino business operations specialists can handle recruitment coordination with documented workflows, approval limits, and owner review." },
  { slug: "marketing-operations", title: "Marketing Operations", desc: "Filipino business operations specialists can handle marketing operations with documented workflows, approval limits, and owner review." },
  { slug: "ecommerce-administration", title: "Ecommerce Administration", desc: "Filipino business operations specialists can handle ecommerce administration with documented workflows, approval limits, and owner review." },
  { slug: "project-coordination", title: "Project Coordination", desc: "Filipino business operations specialists can handle project coordination with documented workflows, approval limits, and owner review." },
  { slug: "data-management", title: "Data Management", desc: "Filipino business operations specialists can handle data management with documented workflows, approval limits, and owner review." },
  { slug: "vendor-administration", title: "Vendor Administration", desc: "Filipino business operations specialists can handle vendor administration with documented workflows, approval limits, and owner review." },
  { slug: "quality-assurance-support", title: "Quality Assurance Support", desc: "Filipino business operations specialists can handle quality assurance support with documented workflows, approval limits, and owner review." },
] as const;
export const blogPosts = [
  {
    "slug": "business-process-outsourcing-bpo",
    "title": "Business Process Outsourcing BPO",
    "excerpt": "Business process outsourcing (BPO) means paying an outside company to do some of that work for you. The outside company has its own team, tools, and managers. You set the goal and check the result.",
    "minutes": 14,
    "published": "2026-12-29",
    "image": "/2026-12-29/company-blog/business-process-outsourcing-bpo.png"
  },
  {
    "slug": "top-outsourced-business-support-service-providers",
    "title": "Top 50 Outsourced Business Support Service Providers",
    "excerpt": "Compare 50 providers for outsourced business support service providers, with service scope, buyer fit, and a checklist for choosing the right support.",
    "minutes": 19,
    "published": "2026-12-18",
    "image": "/2026-12-18/company-blog/top-outsourced-business-support-service-providers.png"
  },
  {
    "slug": "call-center-outsourcing-philippines",
    "title": "Call center outsourcing Philippines: a launch guide",
    "excerpt": "Scope the customer queue, set quality checks, protect access, and plan a steady first month with Filipino support staff.",
    "minutes": 12
  },
  {
    "slug": "outsource-to-the-philippines-guide",
    "title": "Outsource to the Philippines: a practical buyer's guide",
    "excerpt": "Choose the first role, compare Philippines staffing partners, protect access, and run a 30-day launch you can check.",
    "minutes": 11
  }
];
export const allBlogPosts = blogPosts;

import type { ResearchPost } from './article-research-batch';
export const researchPosts: ResearchPost[] = [];
export const allResearchPosts = researchPosts;

export const guideDetails = {
  "outsourced-company-planning": {
    "answer": "Choose one company function and describe the work as it happens now. Name the tools, the schedule, the approval limits, and the person who will review early work. That brief gives a Philippines-focused staffing partner something concrete to hire against.",
    "prepare": [
      "Five examples of completed work from the same queue",
      "A list of tools and the lowest access level the role needs",
      "The choices a Filipino team member may make without approval",
      "The name of the person who will check the first live batch"
    ],
    "questions": [
      "Can another person follow the current steps without asking the owner each time?",
      "Which mistakes are easy to spot before they reach a customer?",
      "What must come back to a manager?",
      "Which part of the work is still too unclear to hand off?"
    ]
  },
  "outsourced-company-tasks-to-outsource": {
    "answer": "Start with work that repeats and leaves a record. Inbox sorting, order updates, CRM cleanup, routine reports, and first-line ticket replies are easier to teach than work built around judgment or one-off decisions.",
    "prepare": [
      "A short list of tasks that return each day or week",
      "One good and one poor example for each task",
      "A clear done check for the first queue",
      "A list of money, policy, or customer decisions that stay in-house"
    ],
    "questions": [
      "Does the task have a clear starting point and finish?",
      "Can your team review the result without doing the work again?",
      "Will the role need broad account access to begin?",
      "Who answers questions when the written guide is not enough?"
    ]
  },
  "outsourced-company-onboarding-checklist": {
    "answer": "Keep the first week small. Let the new Filipino team member practice on past work, check every draft, and open one live queue only after the rules make sense. Add access and responsibility as the work becomes steady.",
    "prepare": [
      "Named accounts with only the permissions needed for the first queue",
      "Finished examples and a short checklist for common errors",
      "A daily handoff note for open questions and blocked work",
      "A review time with the internal owner at the end of each shift"
    ],
    "questions": [
      "Who can approve access changes?",
      "Where should the new hire record questions?",
      "Which issue should stop the queue and trigger a manager review?",
      "What must be true before a second task is added?"
    ]
  }
};

export const blogDetails = {
  "call-center-outsourcing-philippines": {
    "updated": "2026-07-25",
    "keyword": "call center outsourcing philippines",
    "marker": "call-center-philippines-queue-map-2026",
    "takeaway": "Call center outsourcing in the Philippines starts with a clear customer queue, written limits, and a manager who owns the result. Filipino staff can answer routine contacts, record each case, and send exceptions to the right person. Your company should keep policy choices, sensitive approvals, and access control.",
    "stats": [
      {
        "value": "59.55%",
        "label": "Philippine jobs in services",
        "note": "World Bank estimate for 2025, rounded from 59.548% of total employment. Source 1."
      },
      {
        "value": "745,000",
        "label": "Deaths tied to long hours",
        "note": "WHO and ILO global estimate for 2016, published in 2021. Source 2."
      },
      {
        "value": "35%",
        "label": "Higher stroke risk",
        "note": "Global estimate for 55+ hours versus 35–40 hours a week. Source 2."
      },
      {
        "value": "9%",
        "label": "People working long hours",
        "note": "Share of the total global population reported by WHO in 2021. Source 2."
      }
    ],
    "comparison": [
      {
        "weak": "We need agents who can handle every customer issue.",
        "strong": "We need Filipino staff to answer order-status questions, log each contact, and send refunds or policy exceptions to our support manager."
      },
      {
        "weak": "Quality should stay high.",
        "strong": "Our reviewer will check the same five fields in a sample of contacts and record the reason for each miss."
      },
      {
        "weak": "The team can use our customer tools.",
        "strong": "Each worker gets a named account with only the queue, customer fields, and actions needed for the assigned contact type."
      }
    ],
    "sections": [
      {
        "heading": "Start with the queue, not the headcount",
        "body": [
          "A call center brief should name the contacts that move first. Write down the channel, common reasons, expected volume, busy windows, source of truth, and the person who answers a blocked question.",
          "Do not begin with a broad request for a team that can do everything. A narrow queue lets candidates practice the actual work and gives your manager a fair way to judge the first live batch."
        ]
      },
      {
        "heading": "Separate routine answers from company decisions",
        "body": [
          "Filipino support staff can follow an approved answer, update a record, tag a reason, and route the next step. They should not have to invent policy when a customer asks for an exception, threatens legal action, reports fraud, or raises a safety concern.",
          "Write a stop rule for each sensitive case. The rule should say what the worker records, who receives the case, and how quickly the internal owner should respond."
        ]
      },
      {
        "heading": "Plan channels as different jobs",
        "body": [
          "Phone, email, live chat, and social messages do not place the same load on a worker. A phone call happens in real time, while email gives the worker room to check a source and draft a careful answer.",
          "Choose one main channel for the first launch. Add another only after the team can identify the customer, find the right record, use the approved answer, and close or route the case without losing context."
        ]
      },
      {
        "heading": "Build a shift that people can sustain",
        "body": [
          "The Philippines uses UTC+8, so a North American daytime queue may require overnight work. State the exact local shift, live meeting window, break plan, weekend rule, and holiday coverage before interviews.",
          "Long weekly hours are a real health concern, not a badge of commitment. Use relief coverage and clean handoffs instead of making one person stay after a shift whenever the queue is busy."
        ]
      },
      {
        "heading": "Define quality with checks a reviewer can repeat",
        "body": [
          "A score such as 'good call' is too loose. For an order question, a reviewer might check identity, order status, answer accuracy, case notes, and whether the worker followed the next-step rule.",
          "Review a small stated sample and record why an item missed. The reason matters because a bad source article, a confusing rule, and a skipped step need different fixes."
        ]
      },
      {
        "heading": "Limit customer-data access from day one",
        "body": [
          "The Philippine Data Privacy Act says a controller remains responsible for safeguards when personal-information processing is subcontracted. It also calls for organizational, physical, and technical measures to protect personal information.",
          "Give each worker a named account and the smallest set of rights needed for the queue. Keep exports, deletion, account administration, broad searches, and sensitive changes with a named internal owner unless a reviewed process says otherwise."
        ]
      },
      {
        "heading": "Test the work the role will really do",
        "body": [
          "A generic interview will not show whether someone can handle your queue. Use a short work sample with a normal case, a case with missing information, and a case that should stop and move to a manager.",
          "Score every candidate against the same written checks. Remove real customer details from test material, and tell candidates which tools, schedule, and contact types belong to the role."
        ]
      },
      {
        "heading": "Keep an internal owner close to the launch",
        "body": [
          "The provider may recruit, coach, or supervise staff, but your company still owns its customer promise. Name one person who can answer policy questions, approve source changes, review misses, and decide when a new case type is safe to add.",
          "Watch manager load during the first month. If the same question keeps returning, fix the guide or source instead of asking the worker to remember another unwritten exception."
        ]
      }
    ],
    "decisionTable": {
      "heading": "Call-center task and owner-control table",
      "intro": "Use this as a starting split. Change it to match your contracts, customer promises, systems, and legal duties.",
      "columns": [
        "Work item",
        "Filipino support staff may handle",
        "Internal owner keeps"
      ],
      "rows": [
        [
          "Order status",
          "Find the approved record, explain the current status, and note the contact",
          "Change fulfillment policy or promise an unapproved date"
        ],
        [
          "Account help",
          "Follow the approved identity check and guide the normal reset path",
          "Override identity controls or unlock a flagged account"
        ],
        [
          "Refund request",
          "Collect the reason and required records, then route the case",
          "Approve the exception and release funds"
        ],
        [
          "Complaint",
          "Listen, record the facts, use the approved reply, and tag the reason",
          "Handle threats, legal claims, safety issues, or policy changes"
        ],
        [
          "Customer data",
          "View fields needed for the assigned case and update allowed notes",
          "Export records, delete data, or change broad permissions"
        ]
      ]
    },
    "expertQuote": {
      "text": "Working 55 hours or more per week is a serious health hazard",
      "attribution": "Dr Maria Neira, Director, Department of Environment, Climate Change and Health, World Health Organization",
      "sourceNumber": 2
    },
    "chart": {
      "title": "Philippine employment in services, 2021–2025",
      "description": "A bar chart showing the share of total Philippine employment in services rising from 56.81 percent in 2021 to 59.55 percent in 2025.",
      "data": [
        {
          "year": "2021",
          "value": 56.81
        },
        {
          "year": "2022",
          "value": 58.72
        },
        {
          "year": "2023",
          "value": 59.02
        },
        {
          "year": "2024",
          "value": 59.32
        },
        {
          "year": "2025",
          "value": 59.55
        }
      ],
      "methods": "Method: World Bank indicator SL.SRV.EMPL.ZS, modeled ILO estimate, downloaded July 25, 2026. Values are shares of total Philippine employment, not call-center employment or a measure of worker quality."
    },
    "processGraphic": {
      "title": "A customer case should have one clear path",
      "description": "A four-step diagram moving a customer contact through identity and context, an approved answer, a stop-rule check, and either closure or manager review.",
      "steps": [
        {
          "label": "1. Receive",
          "note": "Confirm identity and case context"
        },
        {
          "label": "2. Answer",
          "note": "Use the approved source"
        },
        {
          "label": "3. Check",
          "note": "Apply the stop rule"
        },
        {
          "label": "4. Record",
          "note": "Close or route to the owner"
        }
      ]
    },
    "workflow": [
      {
        "step": "Days 1–3",
        "title": "Map the queue",
        "body": "Collect contact reasons, approved answers, source links, access needs, and stop rules. Remove outdated or conflicting guidance."
      },
      {
        "step": "Days 4–8",
        "title": "Test the role",
        "body": "Run the same work sample for each candidate. Include one normal case and one case that must go to a manager."
      },
      {
        "step": "Days 9–14",
        "title": "Practice safely",
        "body": "Use test records or old cases without personal details. Review every answer, note, and route before opening live work."
      },
      {
        "step": "Days 15–21",
        "title": "Open one live lane",
        "body": "Start with one channel and a small case group. Keep the reviewer available during the full shift."
      },
      {
        "step": "Days 22–30",
        "title": "Fix the weak points",
        "body": "Group misses by cause, repair the source material, and check access. Add work only when the first lane is steady."
      }
    ],
    "script": [
      "Which customer reasons will this Filipino team handle first, and which reasons stay with our own staff?",
      "Show us how a normal case, a missing-information case, and a sensitive exception move through your first-week review.",
      "Which named accounts and permissions does each worker need, and who can approve or remove access?",
      "How will you cover breaks, absences, and queue spikes without extending one person beyond the agreed shift?"
    ],
    "banners": [
      {
        "eyebrow": "Role scope",
        "heading": "Turn the contact queue into a clear Filipino support role.",
        "body": "Bring the channels, common questions, schedule, tools, and stop rules to the staffing intake.",
        "href": "/contact",
        "label": "Map the role"
      },
      {
        "eyebrow": "Quality check",
        "heading": "Decide what the reviewer will check before live work starts.",
        "body": "Use the same written checks for work samples, practice cases, and the first live batch.",
        "href": "/contact",
        "label": "Plan the review"
      },
      {
        "eyebrow": "Philippines staffing",
        "heading": "Build the handoff before candidate matching begins.",
        "body": "Write the shift, access limits, manager path, and customer cases that belong in the first queue.",
        "href": "/contact",
        "label": "Start the brief"
      }
    ],
    "sourcesNumbered": true,
    "sources": [
      {
        "name": "World Bank: Employment in services, Philippines",
        "url": "https://api.worldbank.org/v2/country/PH/indicator/SL.SRV.EMPL.ZS?format=json&per_page=10",
        "note": "The 2025 modeled ILO estimate is 59.548005% of total Philippine employment. The series is broader than outsourcing and call-center work."
      },
      {
        "name": "WHO and ILO: Long working hours and health",
        "url": "https://www.who.int/news/item/17-05-2021-long-working-hours-increasing-deaths-from-heart-disease-and-stroke-who-ilo",
        "note": "The May 17, 2021 release reports 745,000 deaths in 2016, a 29% rise since 2000, plus global risk estimates for people working at least 55 hours a week."
      },
      {
        "name": "Lawphil: Philippine Data Privacy Act of 2012",
        "url": "https://lawphil.net/statutes/repacts/ra2012/ra_10173_2012.html",
        "note": "Sections 14 and 20 cover subcontracted processing and safeguards for personal information."
      },
      {
        "name": "Lawphil: 1987 Philippine Constitution",
        "url": "https://lawphil.net/consti/cons1987.html",
        "note": "Article XIV, Section 7 names Filipino and English as official languages for communication and instruction."
      },
      {
        "name": "Lawphil: Telecommuting Act",
        "url": "https://lawphil.net/statutes/repacts/ra2018/ra_11165_2018.html",
        "note": "Republic Act No. 11165 defines telecommuting for private-sector employees and sets fair-treatment duties."
      }
    ],
    "faqs": [
      {
        "question": "What should a Philippine call-center team handle first?",
        "answer": "Start with one common contact group that has an approved source and a clear finish. Order status, routine account guidance, appointment changes, or simple intake may fit when exceptions return to an internal owner."
      },
      {
        "question": "Can Filipino staff work overnight coverage?",
        "answer": "Some candidates choose overnight work, but the schedule must be clear before interviews. Plan local shift times, breaks, handoffs, absences, weekends, holidays, and relief coverage rather than assuming one person can stay whenever the queue grows."
      },
      {
        "question": "Who owns call-center quality?",
        "answer": "Your company should name the standard and the person who can answer policy questions. A provider may help review work, but the internal owner should still approve source changes, sensitive exceptions, and the point when a new case type enters the queue."
      },
      {
        "question": "How should customer data be protected?",
        "answer": "Use named accounts, limited rights, multi-factor login where available, and a written access record. Keep broad exports, deletion, account administration, and sensitive changes with approved owners, and get qualified advice for regulated or cross-border data."
      }
    ],
    "relatedLinks": [
      {
        "label": "Read the Philippines outsourcing buyer guide",
        "href": "/blog/outsource-to-the-philippines-guide"
      },
      {
        "label": "See customer experience support",
        "href": "/services/customer-experience-support"
      },
      {
        "label": "See quality assurance support",
        "href": "/services/quality-assurance-support"
      },
      {
        "label": "Prepare provider questions",
        "href": "/blog"
      },
      {
        "label": "Use the first-week checklist",
        "href": "/blog"
      }
    ]
  },
  "outsource-to-the-philippines-guide": {
    "updated": "2026-07-21",
    "takeaway": "Outsourcing to the Philippines works best when you start with one clear queue, not a loose list of chores. Pick work that repeats, show what good work looks like, limit access, and name the manager who will check the first batch. Then ask a Philippines-focused staffing partner to hire for that written role.",
    "stats": [
      {
        "value": "59.5%",
        "label": "Philippine jobs in services",
        "note": "World Bank value for 2025, rounded from 59.548%."
      },
      {
        "value": "UTC+8",
        "label": "Philippine time",
        "note": "Use this to plan live overlap with your home team."
      },
      {
        "value": "5 samples",
        "label": "Good starting brief",
        "note": "A planning number, not an industry rule. Use real finished work."
      },
      {
        "value": "30 days",
        "label": "First launch window",
        "note": "Keep the first month narrow enough to review closely."
      }
    ],
    "sections": [
      {
        "heading": "Why buyers look at the Philippines",
        "body": [
          "The Philippines has a large service workforce. World Bank data says services employed 59.548% of workers in 2025. That figure covers the whole service economy, not outsourcing alone, but it shows the depth of service work in the country.",
          "English is also an official language under the Philippine Constitution. Those facts do not prove that every worker or provider will fit your company. You still need a work sample, a clear schedule, and a manager who can answer questions."
        ]
      },
      {
        "heading": "Choose one queue before you choose a person",
        "body": [
          "A weak outsourcing brief says: 'Help our busy team with admin, support, research, and anything else.' No candidate can tell which skill matters most.",
          "A stronger brief names one queue, its daily volume, the tools used, the due time, and the decisions that stay with your team. Good first queues repeat and leave a record. Think ticket sorting, order updates, CRM cleanup, calendar work, weekly reports, or checks against a written list.",
          "Bring five finished examples and one example with errors marked. If the work changes every day or depends on the founder's judgment, fix the process before you hire. A staffing partner can find Filipino talent, but it cannot read rules that remain in your head."
        ]
      },
      {
        "heading": "Pick the service model that matches the work",
        "body": [
          "The word outsourcing covers several deals. Direct staffing gives you a person who works inside your process while you manage the daily work.",
          "Managed outsourcing gives a provider more control over the process and team. A fixed project has an agreed output and end point. None is always best.",
          "Direct staffing can fit a steady role when your manager knows the work. A managed team can fit a larger queue when you want the provider to own staffing and daily checks. A project can fit a defined build or cleanup.",
          "Ask who sets priorities, who reviews work, who supplies tools, and who replaces a poor fit. If those answers are missing, the model is still unclear."
        ]
      },
      {
        "heading": "Plan the hours in plain numbers",
        "body": [
          "The Philippines uses UTC+8. Do the time math before interviews, and account for daylight-saving changes in your own country.",
          "A US company may want two to four live hours for questions and handoffs rather than a full night shift. An Australian team may have much more daytime overlap.",
          "Write the required hours, paid breaks, meeting times, weekend rules, and public-holiday plan in the role brief. Then ask the provider how it handles shift changes and attendance.",
          "Do not hide a night schedule until the last interview. It wastes everyone's time and may leave you with a worker who accepted the skill match but cannot sustain the hours."
        ]
      },
      {
        "heading": "Protect data with less access, not more trust",
        "body": [
          "The Philippine Data Privacy Act of 2012 sets rules for processing personal information. Your own country and industry may add more duties.",
          "Start with named accounts and the lowest access needed for the first queue. Separate draft rights from send, refund, delete, export, and admin rights.",
          "Use a password manager instead of sharing passwords in chat. Turn on multi-factor login when the tool supports it.",
          "Keep banking, payroll, legal decisions, hiring decisions, and broad customer-data exports with an internal owner unless you have a reviewed reason to move them. Record each account, permission, owner, and removal date.",
          "This is basic access control, not legal advice. Ask qualified counsel about regulated data or cross-border duties."
        ]
      },
      {
        "heading": "Compare providers by the work behind the promise",
        "body": [
          "A sales page may promise skill, speed, and low cost. Ask what happens after the call.",
          "Who writes the job scorecard? How many work samples does the candidate complete? Who checks identity and references?",
          "Who reviews the first ten live items? What happens if the worker leaves or is not a fit?",
          "Ask to see a blank weekly report, a sample access checklist, and the written replacement steps. You do not need a provider to name another client or expose private data. You need to see the system it will use for your role.",
          "Compare the full deal as well: pay, provider fee, tools, training time, management time, shift costs, taxes, and exit terms. A cheap line item can still create an expensive handoff."
        ]
      },
      {
        "heading": "Build a scorecard your manager can use",
        "body": [
          "Do not judge the first month by activity alone. A worker can close many tickets and still miss the hard ones.",
          "Pick three to five checks tied to the queue. For support, you might track reply accuracy, missed escalations, reopened tickets, and response time. For admin work, check record accuracy, deadlines, and open items that lack an owner.",
          "Define each measure before work starts. For example, 'accurate' might mean the right customer, status, date, and source are present. Review every item in a small first batch.",
          "Once the process is steady, move to a stated sample, such as ten items each week. Change the sample when risk or error rates change. Keep coaching and employment decisions with the proper manager."
        ]
      },
      {
        "heading": "Know what should stay with your team",
        "body": [
          "Outsource work, not ownership of your company. Your team should keep policy choices, final budget approval, legal judgment, staff discipline, and sensitive exceptions unless the contract and controls clearly say otherwise.",
          "Write stop rules for the Filipino team member. A support worker might pause on threats, safety issues, chargebacks, or refund requests above a set amount. An operations worker might stop when the source file is missing or a price changed.",
          "The stop rule is useful only when it names the person who will reply and the time they have to do it. Clear limits help the worker move faster on normal work because they are not forced to guess at unusual cases."
        ]
      }
    ],
    "decisionTable": {
      "heading": "A first-role filter",
      "intro": "Score the work before you search for candidates. These are planning ranges, not performance claims.",
      "columns": [
        "Check",
        "Good first-role sign",
        "Pause and fix first"
      ],
      "rows": [
        [
          "Frequency",
          "Returns daily or weekly",
          "Appears once or changes each time"
        ],
        [
          "Examples",
          "You have 5 good samples",
          "The standard lives in one person's head"
        ],
        [
          "Review",
          "A manager can check 10 early items",
          "No one owns quality"
        ],
        [
          "Access",
          "The role can start with limited rights",
          "It needs full admin access on day one"
        ],
        [
          "Decisions",
          "Stop rules and approval limits are written",
          "The worker must guess policy"
        ]
      ]
    },
    "comparison": [
      {
        "weak": "We need a rockstar who can do a bit of everything.",
        "strong": "We need a Filipino operations assistant to update 30 to 50 order records each weekday from an approved source file."
      },
      {
        "weak": "Quality is very important to us.",
        "strong": "Our manager will check the first 10 records for customer, status, date, and source, then log each error by type."
      },
      {
        "weak": "The person can ask us if anything goes wrong.",
        "strong": "Stop the queue when a source is missing, a price changes, or a refund is requested. Tag the operations manager in the handoff log."
      }
    ],
    "workflow": [
      {
        "step": "Days 1–3",
        "title": "Write the role",
        "body": "Choose one queue. Record volume, hours, tools, done rules, approval limits, and five real examples."
      },
      {
        "step": "Days 4–10",
        "title": "Screen the match",
        "body": "Review communication, run a paid work sample when allowed, check the schedule, and compare the result with the same scorecard for every candidate."
      },
      {
        "step": "Days 11–15",
        "title": "Practice safely",
        "body": "Use past work or a test space. Give limited accounts. Review every item and fix the guide when questions repeat."
      },
      {
        "step": "Days 16–23",
        "title": "Open one live queue",
        "body": "Keep the volume small. Hold a short daily handoff and let the internal owner clear blocked or sensitive work."
      },
      {
        "step": "Days 24–30",
        "title": "Review the launch",
        "body": "Check quality, volume, open questions, access, and manager load. Add work only when the first queue is steady."
      }
    ],
    "script": [
      "We want to move one queue first: [name the queue]. It averages [number] items per [day or week]. Which parts of your screening test this exact work?",
      "Please show us the first 30 days. Who checks the work, how often do we meet, and what written report will we receive?",
      "The role starts with [name the tools] and limited permissions. How do you request, record, change, and remove access?",
      "If the match is poor, what steps happen before replacement, what is the expected timeline, and which onboarding notes carry over?"
    ],
    "sources": [
      {
        "name": "World Bank: Employment in services, Philippines",
        "url": "https://data.worldbank.org/indicator/SL.SRV.EMPL.ZS?locations=PH",
        "note": "Reports that services employed 59.548% of Philippine workers in 2025."
      },
      {
        "name": "Lawphil: 1987 Philippine Constitution, Article XIV",
        "url": "https://lawphil.net/consti/cons1987.html",
        "note": "Section 7 names Filipino and English as the official languages for communication and instruction."
      },
      {
        "name": "Lawphil: Republic Act No. 10173",
        "url": "https://lawphil.net/statutes/repacts/ra2012/ra_10173_2012.html",
        "note": "The official text of the Philippine Data Privacy Act of 2012."
      },
      {
        "name": "IANA Time Zone Database",
        "url": "https://www.iana.org/time-zones",
        "note": "The maintained source for world time-zone rules; the Philippines uses Asia/Manila (UTC+8)."
      }
    ],
    "faqs": [
      {
        "question": "What work should I outsource to the Philippines first?",
        "answer": "Start with one recurring queue that has examples, a clear finish, limited access, and an internal reviewer. Admin updates, ticket sorting, order records, and routine reports can fit when the rules are written."
      },
      {
        "question": "How much does it cost to outsource to the Philippines?",
        "answer": "There is no honest single rate for every role. Build a full budget with worker pay, provider fees, required benefits or taxes, tools, shift needs, training, your manager's time, and exit costs. Ask each provider to label every item."
      },
      {
        "question": "Is outsourcing to the Philippines safe?",
        "answer": "No location or provider removes risk. Use a written scope, limited named accounts, multi-factor login, access logs, manager review, and clear stop rules. Get legal and security advice when the work uses regulated or sensitive data."
      },
      {
        "question": "Do Filipino outsourced staff work US hours?",
        "answer": "Some roles use US hours, but do not assume every candidate wants or can sustain a night shift. State the exact schedule and live-overlap need before interviews. A two-to-four-hour overlap may be enough for some queues."
      },
      {
        "question": "How long should the first outsourcing launch take?",
        "answer": "A 30-day launch is a useful planning window, not a guarantee. Use the first days for the brief and screening, then practice before opening one live queue. Add tasks only after the quality and handoff are steady."
      }
    ],
    "relatedLinks": [
      {
        "label": "Plan the company function first",
        "href": "/blog"
      },
      {
        "label": "Questions for an outsourcing provider",
        "href": "/blog"
      },
      {
        "label": "Use the first-week outsourcing checklist",
        "href": "/blog"
      },
      {
        "label": "See back-office operations support",
        "href": "/services/back-office-operations"
      },
      {
        "label": "See customer experience support",
        "href": "/services/customer-experience-support"
      },
      {
        "label": "See executive administration support",
        "href": "/services/executive-administration"
      },
      {
        "label": "See quality assurance support",
        "href": "/services/quality-assurance-support"
      }
    ]
  },
  "outsourced-company-provider-questions": {
    "updated": "2026-07-20",
    "takeaway": "A good outsourcing provider can explain who screens the worker, who checks the work, how tool access is limited, and what happens if the fit is wrong. If the answers stay vague, do not rush the contract.",
    "sections": [
      {
        "heading": "Ask who owns quality after the first week",
        "body": "Many buyers ask about hourly rates first. Ask about review instead. You want to know who checks the first ten tickets, reports, calls, or admin tasks before the role becomes normal. The provider should name the manager, the review window, and the replacement path. A simple answer is better than a polished one."
      },
      {
        "heading": "Check the access plan before sharing tools",
        "body": "Filipino staff may need inboxes, CRMs, drives, phones, or billing systems. That does not mean they need full access on day one. Ask for limited permissions, named accounts, password-manager use, and a rule for sensitive customer data. The FTC tells small businesses to keep only the data they need, limit access, and protect it during use and storage."
      },
      {
        "heading": "Make the provider explain the first 14 days",
        "body": "Keep the first assignment narrow. Give the staff member a small set of recurring tasks, examples of good work, and a clear daily target. Review the work at the end of week one and week two. If the provider cannot describe that launch plan, you may end up managing the whole handoff yourself."
      },
      {
        "heading": "Ask what happens when the fit is poor",
        "body": "A provider should be calm about this question. Hiring sometimes misses. Ask how fast they can replace a worker, what notes they keep from the failed match, and whether you restart onboarding from zero. The answer shows whether the company has a real support layer or only a resume pipeline."
      }
    ],
    "comparison": [
      {
        "weak": "We have great people.",
        "strong": "Your first worker is reviewed by a named manager after the first five sample tasks."
      },
      {
        "weak": "We can use all your tools.",
        "strong": "Start with named accounts, limited permissions, and a written access list."
      },
      {
        "weak": "We replace people if needed.",
        "strong": "Replacement starts after a written fit review, with notes carried into the next match."
      }
    ],
    "script": [
      "Who reviews the first week of work, and what do they check?",
      "Which tools should this role have on day one, and which should wait?",
      "If the worker is not a fit, what is the replacement process and timeline?",
      "Can you show me a sample weekly report or scorecard?"
    ],
    "sources": [
      {
        "name": "FTC",
        "url": "https://www.ftc.gov/business-guidance/resources/protecting-personal-information-guide-business",
        "note": "Small-business guidance on limiting access to personal information and protecting customer data."
      },
      {
        "name": "NIST Cybersecurity Framework 2.0",
        "url": "https://www.nist.gov/cyberframework",
        "note": "Useful for asking providers how they identify, protect, detect, respond, and recover around systems access."
      },
      {
        "name": "SBA",
        "url": "https://www.sba.gov/business-guide/manage-your-business/hire-manage-employees",
        "note": "Plain guidance on hiring and managing workers, useful when building role expectations and review rules."
      }
    ],
    "faqs": [
      {
        "question": "Should I ask an outsourced company about price first?",
        "answer": "Ask about scope and management first. Price matters, but the cheapest plan can become expensive if you have to rebuild the work yourself."
      },
      {
        "question": "What is a safe first task for an outsourced worker?",
        "answer": "Start with repeatable work that has examples, clear rules, and low account risk. Tickets, inbox sorting, reporting, and admin updates are easier to check than open-ended judgment work."
      },
      {
        "question": "How many provider questions are enough?",
        "answer": "Use enough questions to cover screening, quality review, tool access, reporting, replacement, schedule, and escalation rules. Ask for examples when an answer stays broad."
      }
    ]
  }
};

export const stats = [
  { label: 'Talent source', value: 'Philippines', note: 'Filipino talent only' },
  { label: 'Role scope', value: 'One queue', note: 'begin with work that is easy to show and check' },
  { label: 'First review', value: 'Named owner', note: 'decide who checks the first live batch' },
] as const;

export const staffingOffer = {
  partner: 'a Philippines-focused staffing partner',
  promise: 'Get a role brief for Filipino talent built around the work you need to hand off.',
  fit: [
    'business owners who want Filipino talent but need help turning loose tasks into one role',
    'teams that want a written handoff and a clear manager path',
    'companies planning Filipino support for admin, operations, customer service, reporting, development, or marketing work',
  ],
  included: [
    'a role outline built from the queue, tools, schedule, and approval limits',
    'candidate requirements tied to the work rather than a generic wish list',
    'a first-week handoff for examples, access, review, and open questions',
    'a simple record of who owns quality checks and escalations',
  ],
  proof: [
    'clear task scope before hiring',
    'a written review rhythm',
    'named accountability and escalation paths',
    'an access list for tools and shared accounts',
  ],
} as const;

export const leadQuestions = [
  'Which queue or recurring task should move first?',
  'Which tools, inboxes, phones, CRMs, or systems does the role need?',
  'Which hours and response windows matter?',
  'Who checks the first live batch?',
  'Which decisions must always come back to your team?',
] as const;

export const staffingProcess = [
  { step: '1', title: 'Sort the work', body: 'Pull one recurring queue out of the general task pile. Bring a few examples of work that is already done well.' },
  { step: '2', title: 'Write the limits', body: 'List the tools the role needs, the choices it can make, and the issues that must come back to your team.' },
  { step: '3', title: 'Match in the Philippines', body: 'A Philippines-focused staffing partner can look for Filipino talent with the right schedule, communication style, and skill level.' },
  { step: '4', title: 'Check the first batch', body: 'Review early work closely. Fix the guide while the questions are fresh, then add more responsibility when the queue is steady.' },
] as const;

export const staffingFitNote = 'Every role depends on the work, schedule, tools, and review load. Requests may be routed to a staffing partner that recruits and hires only in the Philippines.';
