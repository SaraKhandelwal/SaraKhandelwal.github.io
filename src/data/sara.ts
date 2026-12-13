// Your profile, projects and resume text. Edit this file.
export const SARA = {
  "name": "Sara Khandelwal",
  "headline": "Business analytics student at Purdue and founder of Daffodil Studio",
  "intro": "I'm a business analytics student at Purdue with minors in computer science and finance. I like taking a messy question, digging into the data and turning it into something people can actually use. I also run Daffodil Studio, where reclaimed textiles become stationery, accessories and gifts made with artisans in India.",
  "availability": [
    "Graduating May 2027",
    "Seeking full-time roles in New York City"
  ],
  "location": "West Lafayette, IN",
  "email": "khande23@purdue.edu",
  "linkedin": "https://linkedin.com/in/khande",
  "github": "https://github.com/SaraKhandelwal",
  "keyboard": [
    {
      "code": "Q",
      "cap": "SQL",
      "name": "SQL",
      "text": "Querying data for dashboards and quality checks.",
      "projects": []
    },
    {
      "code": "W",
      "cap": "Py",
      "name": "Python",
      "text": "Review analysis, research data and experiment code.",
      "projects": [
        "next-season",
        "spotify",
        "publishing",
        "customer-insight",
        "usda"
      ]
    },
    {
      "code": "E",
      "cap": "R",
      "name": "R",
      "text": "Part of my analytics toolkit.",
      "projects": []
    },
    {
      "code": "R",
      "cap": "XL",
      "name": "Excel",
      "text": "Performance tracking and publication analysis.",
      "projects": [
        "publishing"
      ]
    },
    {
      "code": "T",
      "cap": "pd",
      "name": "Pandas",
      "text": "Shaping listening histories and review files.",
      "projects": [
        "spotify",
        "customer-insight"
      ]
    },
    {
      "code": "Y",
      "cap": "sk",
      "name": "scikit-learn",
      "text": "Grouping listening behavior.",
      "projects": [
        "spotify"
      ]
    },
    {
      "code": "A",
      "cap": "BI",
      "name": "Power BI",
      "text": "Dashboards tracking 50+ datasets.",
      "projects": []
    },
    {
      "code": "S",
      "cap": "Lk",
      "name": "Looker",
      "text": "Customer feedback themes for Beats by Dre.",
      "projects": []
    },
    {
      "code": "D",
      "cap": "Tb",
      "name": "Tableau",
      "text": "Part of my reporting toolkit.",
      "projects": []
    },
    {
      "code": "F",
      "cap": "St",
      "name": "Streamlit",
      "text": "Interactive dashboards.",
      "projects": [
        "spotify",
        "publishing",
        "usda"
      ]
    },
    {
      "code": "G",
      "cap": "km",
      "name": "K-means",
      "text": "Turning behavior features into segments.",
      "projects": [
        "spotify"
      ]
    },
    {
      "code": "H",
      "cap": "V",
      "name": "VADER",
      "text": "Sentiment scores for reviews and themes.",
      "projects": [
        "customer-insight"
      ]
    },
    {
      "code": "Z",
      "cap": "db",
      "name": "SQLite",
      "text": "Dated price and product observations.",
      "projects": [
        "next-season"
      ]
    },
    {
      "code": "X",
      "cap": "JS",
      "name": "JavaScript",
      "text": "The public research workspace.",
      "projects": [
        "next-season"
      ]
    },
    {
      "code": "C",
      "cap": "GA",
      "name": "GitHub Actions",
      "text": "Rebuilding reports when files change.",
      "projects": [
        "next-season",
        "customer-insight"
      ]
    },
    {
      "code": "V",
      "cap": "oT",
      "name": "oTree",
      "text": "Game theory experiments and surveys.",
      "projects": []
    },
    {
      "code": "B",
      "cap": "ETL",
      "name": "ETL",
      "text": "Moving and preparing data for analysis.",
      "projects": []
    },
    {
      "code": "N",
      "cap": "?",
      "name": "Semantic search",
      "text": "Finding related text by meaning, not only exact words.",
      "projects": []
    }
  ],
  "projects": [
    {
      "id": "next-season",
      "key": "Markets",
      "title": "The Next Season",
      "subtitle": "Merchandise intelligence",
      "question": "Which differences between sports stores reflect the products they carry, and which simply reflect the sample?",
      "keyHint": "How category filters make store prices comparable",
      "tags": [
        "Python",
        "SQLite",
        "JavaScript",
        "GitHub Actions"
      ],
      "methods": "Python, SQLite, JSON, JavaScript, FastAPI (optional backend), GitHub Actions",
      "site": "https://sarakhandelwal.github.io/the-next-season-and-beyond/",
      "repo": "https://github.com/SaraKhandelwal/the-next-season-and-beyond",
      "problem": "A retailer selling mostly premium jackets will look more expensive than one selling T-shirts. A store-wide price comparison can mislead a buyer.",
      "contribution": "I built a research workspace that compares public product listings within matching categories.",
      "approach": "The collection workflow stores dated observations in SQLite and exports a JSON snapshot, so the public site works without a running API. A buyer can check which brands each store carries, see how much of each assortment was captured and inspect the items behind a price comparison.",
      "finding": "The reviewed snapshot contained 941 product listings from four stores, 182 matched headlines and 15 documented launches. Prices are comparable only within a matching category, read alongside the sample count.",
      "limitation": "A listing shows what a retailer offered at a particular price. It cannot show how many units sold.",
      "next": "Check how much of each store's assortment was captured in each category before relying on a gap between medians."
    },
    {
      "id": "spotify",
      "key": "ML",
      "title": "Spotify",
      "subtitle": "Listening behavior",
      "question": "When do listeners return to familiar tracks, and when do they explore?",
      "keyHint": "How listening sessions become segments",
      "tags": [
        "Python",
        "Pandas",
        "scikit-learn",
        "K-means"
      ],
      "methods": "Python, Pandas, scikit-learn, K-means, Streamlit",
      "problem": "Raw playback events do not say whether someone is returning to favorites or exploring something new.",
      "contribution": "I turned listening histories into behavior features, grouped similar profiles and built a dashboard that connects each segment to the measurements behind it.",
      "approach": "I grouped playback events into sessions using gaps longer than 30 minutes. I compared repeat plays, discovery, music and podcast engagement, devices and times of day. I standardized the features, compared candidate K-means cluster counts using silhouette scores and selected the highest-scoring option.",
      "finding": "Listening histories can be grouped by behavior such as repeat plays and discovery, with each segment traceable to its measurements. This is an exploratory result.",
      "limitation": "This is a small set of account histories. A repeat-heavy profile could reflect a workout routine or a shared device.",
      "next": "Test whether the grouping holds across several periods before using it to personalize recommendations."
    },
    {
      "id": "publishing",
      "key": "Research",
      "title": "Purdue Publishing",
      "subtitle": "Publishing intelligence",
      "question": "How concentrated is publishing activity, and how much does the answer depend on the source?",
      "keyHint": "How database choice changes rankings",
      "tags": [
        "Python",
        "Streamlit",
        "Scopus",
        "OpenAlex"
      ],
      "methods": "Python, Streamlit, Excel, Scopus, OpenAlex",
      "problem": "A research administrator needs to know how much of the publication portfolio sits with the largest publishers, and whether that answer holds across databases.",
      "contribution": "I combined Scopus and OpenAlex records, built the dashboard and presented its findings to Purdue research stakeholders.",
      "approach": "The reader switches between sources, ranks publishers and follows a cumulative share curve. A separate Agriculture view compares shared and exclusive publishers and shows what fraction of each publisher's Purdue records comes from Agriculture.",
      "finding": "Publisher rankings and citation patterns differed between Purdue overall and its Agriculture division.",
      "limitation": "Differences in database coverage can change a publisher's share even if the underlying work stays the same.",
      "next": "For any ranking that informs a decision, check first whether it holds across both databases."
    },
    {
      "id": "customer-insight",
      "key": "NLP",
      "title": "Customer Insight",
      "subtitle": "Customer voice reports",
      "question": "How can a team turn a new batch of reviews into a report without rebuilding slides each time?",
      "keyHint": "Packaging complaints alongside the rival comparison",
      "tags": [
        "Python",
        "Pandas",
        "VADER",
        "GitHub Actions"
      ],
      "methods": "Python, Pandas, VADER, regular expressions, HTML, GitHub Actions, GitHub Pages",
      "site": "https://sarakhandelwal.github.io/Customer_insight/",
      "repo": "https://github.com/SaraKhandelwal/Customer_insight",
      "sample": "https://sarakhandelwal.github.io/Customer_insight/demo-brand.html",
      "problem": "Each new batch of reviews can mean rebuilding the same slides by hand.",
      "contribution": "I built a reporting workflow that turns review files into individual web reports with recurring praise, complaints and recommended actions on one page.",
      "approach": "VADER scores each review and each sentence matched to a theme by a keyword rule. A sentence with two themes contributes the same score to both. File names route reviews to the right brand. Dates add a trend view and a competitor file adds a comparison. GitHub Actions rebuilds and publishes the pages when files change.",
      "finding": "In 420 synthetic demo reviews, 32% of packaging mentions were negative for Demo Brand versus 10% for Rival Brand.",
      "limitation": "The reviews are synthetic. The difference motivates a closer look at packaging but cannot establish customer loss.",
      "next": "Collect more reviews, including real and dated ones, and see whether the packaging gap persists."
    },
    {
      "id": "usda",
      "key": "Access",
      "title": "USDA",
      "subtitle": "Access to digital services",
      "question": "What can website traffic tell us about access to government services?",
      "keyHint": "Why traffic alone cannot establish accessibility",
      "tags": [
        "Python",
        "Streamlit",
        "Web analytics",
        "Research writing"
      ],
      "methods": "Python, Streamlit, CSV, web analytics, research writing",
      "site": "https://usdaapp.streamlit.app/",
      "repo": "https://github.com/SaraKhandelwal/USDA",
      "problem": "A single traffic total hides who reaches a service, how they reach it and whether they can use it.",
      "contribution": "I analyzed seven historical datasets covering January through June 2024 and organized a dashboard around six questions. I extended the work in a November 2026 research paper, Beyond Web Traffic.",
      "approach": "The six questions cover reach, traffic sources, downloads, language, device compatibility and potential friction. The data documentation identifies 86 hostnames and 68 language codes.",
      "finding": "Traffic data can point to patterns worth investigating, but a visit count cannot tell a successful visit from one that ran into a barrier.",
      "limitation": "The data is historical and records usage, not whether a person completed a task.",
      "next": "Pair observed usage with task completion and accessibility testing before drawing conclusions about equitable access."
    },
    {
      "id": "daffodil",
      "key": "Founder",
      "title": "Daffodil Studio",
      "subtitle": "From inquiry to wholesale order",
      "question": "How do you help a buyer move from a collection of handmade products to a specific wholesale order?",
      "keyHint": "How buyer requirements become a production plan",
      "tags": [
        "Astro",
        "JSON",
        "Product catalog",
        "Volume pricing"
      ],
      "methods": "Astro, JSON, HTML, product catalog, volume pricing",
      "site": "https://daffodilstudio.com/",
      "problem": "An early inquiry rarely says enough to produce an order: product, quantity, date and customization all need to be settled.",
      "contribution": "I founded Daffodil Studio to turn reclaimed textiles into stationery, accessories and gifts with artisans in India. I work with retailers and institutional buyers on specifications, quantity tiers, production schedules and fulfillment plans.",
      "approach": "The website gives buyers separate paths to explore collections and to request wholesale or custom work. Structured product records generate the collection and detail pages, and a publication setting controls which items appear.",
      "finding": "For one wholesale order, I coordinated 135 charms across three fabric options, turning the buyer's selection into quantities and a production schedule for suppliers in India.",
      "limitation": "Quoting and planning are done by a person. The website does not automate ordering.",
      "next": "Record which details buyers most often leave out of a first inquiry and ask for them up front."
    }
  ],
  "experience": [
    {
      "org": "Purdue University Libraries, WALC",
      "role": "Research Assistant, Data Analytics",
      "dates": "Aug 2025 to present",
      "points": [
        "Built three dashboards in SQL, Power BI and Excel to track performance across 50+ datasets, cutting manual reporting time by 50%.",
        "Built a semantic search pipeline for research papers that cut manual literature discovery time by 80%.",
        "Resolved 30+ data quality issues by checking records with SQL and reviewing mismatches with faculty and staff.",
        "Worked with faculty and staff to define reporting requirements and document how research data was collected and checked."
      ]
    },
    {
      "org": "Daffodil Studio",
      "role": "Founder",
      "dates": "2026 to present",
      "points": [
        "Generated approximately $5,000 in sales to U.S. institutions and retailers in the first three months.",
        "Developed quantity-based pricing for custom journals and bags so buyers could compare costs at different order sizes.",
        "Coordinated samples, product specifications and production schedules with suppliers in India to fulfill orders for U.S. buyers."
      ]
    },
    {
      "org": "Beats by Dre",
      "role": "Consumer Insights Data Analytics Extern",
      "dates": "May to Aug 2025",
      "points": [
        "Analyzed 10,000+ customer reviews in Python using sentiment analysis and statistical techniques to identify recurring product concerns.",
        "Built Looker dashboards to show which themes appeared in customer feedback and presented recommendations to inform product and marketing decisions."
      ]
    },
    {
      "org": "Purdue University, Vernon Smith Experimental Economics Laboratory",
      "role": "Undergraduate Research Assistant",
      "dates": "2024 to 2025",
      "points": [
        "Programmed and debugged game theory experiments and surveys in Python and oTree, then tested survey logic and cleaned participant responses.",
        "Analyzed participant responses in SQL and Python to identify problems in the experimental workflow and documented how the team handled the data."
      ]
    },
    {
      "org": "Foruppo",
      "role": "Management Executive, Office of the CEO",
      "dates": "Oct 2023 to Aug 2024",
      "points": [
        "Worked directly with the CEO to organize company data and coordinate growth initiatives across departments.",
        "Led a separate project to prepare a new startup for launch under Foruppo, coordinating work between the CEO and the core team."
      ]
    }
  ],
  "earlier": [
    {
      "org": "Aashman Foundation",
      "role": "Assistant Supervisor",
      "dates": "Apr to Aug 2022",
      "points": [
        "Led two HR teams that recruited 400+ interns in six weeks. Received the national Best Assistant Supervisor award."
      ]
    },
    {
      "org": "Aashman Foundation",
      "role": "Management Information System Analyst",
      "dates": "Apr to May 2022",
      "points": [
        "Reviewed recruitment data and proposed changes to improve how HR teams managed hiring."
      ]
    },
    {
      "org": "Aashman Foundation",
      "role": "Human Resources Manager",
      "dates": "Feb to Apr 2022",
      "points": [
        "Recruited and supported new team members and earned the Best HRE award three consecutive times."
      ]
    },
    {
      "org": "Free Pads for India",
      "role": "Fundraising Intern",
      "dates": "Mar to Apr 2022",
      "points": [
        "Exceeded the fundraising target by 33%, helping fund additional menstrual supplies."
      ]
    },
    {
      "org": "MyWays",
      "role": "Marketing Intern",
      "dates": "Feb to Mar 2022",
      "points": [
        "Generated 75 leads in one month through LinkedIn outreach and cold calls and supported customer retention efforts."
      ]
    }
  ],
  "education": {
    "school": "Purdue University, Mitch Daniels School of Business",
    "degree": "B.S. in Business Analytics and Information Management",
    "minors": "Minors in Computer Science and Finance",
    "dates": "Expected May 2027",
    "awards": [
      "SVS Academic Excellence Award",
      "Coventry University Project Management Certificate"
    ]
  },
  "leadership": [
    {
      "org": "American Lung Association",
      "role": "Silent Auction Committee Volunteer, Evening of Promise",
      "dates": "Nov 2026 to present",
      "points": [
        "Contacted local businesses for the 2027 gala and secured a golf foursome valued at $350 for the silent auction.",
        "Explored in-kind donations from golf courses, hotels and entertainment venues and followed up with prospective donors about available packages."
      ]
    },
    {
      "org": "Boiler Fashion Threads, Purdue University",
      "role": "Founder and President",
      "dates": "Jan 2025 to present",
      "points": [
        "Founded a student organization that grew to 30+ members and led event planning, promotion and partnerships.",
        "Coordinated speaker outreach, an industry panel and networking for Purdue's Sustainability in the Events Industry symposium."
      ]
    },
    {
      "org": "Purdue Student Government",
      "role": "Director of Communications",
      "dates": "Aug 2024 to May 2025",
      "points": [
        "Coordinated campus announcements and outreach to student groups and other campus stakeholders."
      ]
    }
  ],
  "skills": {
    "Analytics": "SQL, Python, R, Excel, Pandas, scikit-learn, statistical analysis, sentiment analysis",
    "Reporting": "Power BI, Looker, Tableau, Streamlit, Plotly, KPI reporting, data validation",
    "Research and operations": "Semantic search, ETL, oTree, experimental design, pricing, supplier coordination"
  }
};
