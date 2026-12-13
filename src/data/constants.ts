// order = keycap layout, 6 per row
export enum SkillNames {
  SQL = "sql",
  PYTHON = "python",
  R = "r",
  EXCEL = "excel",
  PANDAS = "pandas",
  SCIKITLEARN = "scikitlearn",
  POWERBI = "powerbi",
  LOOKER = "looker",
  TABLEAU = "tableau",
  STREAMLIT = "streamlit",
  KMEANS = "kmeans",
  VADER = "vader",
  SQLITE = "sqlite",
  JAVASCRIPT = "javascript",
  GITHUBACTIONS = "githubactions",
  OTREE = "otree",
  ETL = "etl",
  SEMANTICSEARCH = "semanticsearch",
  STATISTICS = "statistics",
  SENTIMENT = "sentiment",
  PLOTLY = "plotly",
  KPI = "kpi",
  VALIDATION = "validation",
  PRICING = "pricing",
}
export type Skill = {
  id: number;
  name: string;
  label: string;
  shortDescription: string;
  color: string;
  icon: string;
  /** Optional local artwork for the 3D key; falls back to icon. */
  keyboardIcon?: string;
  /** Plastic color of the 3D keycap; independent of the HTML brand accent. */
  keyboardColor?: string;
  /** Browser KeyboardEvent.code, e.g. KeyJ. Defaults to the displayed key order. */
  shortcut?: string;
};
export const SKILLS: Record<SkillNames, Skill> = {
  [SkillNames.SQL]: { id: 1, name: "sql", label: "SQL", shortDescription: "Querying data for dashboards and quality checks.", color: "#ff9408", icon: "/assets/keyboard/logos/sara/sql.svg", keyboardIcon: "/assets/keyboard/logos/sara/sql.svg", keyboardColor: "#ff9408" },
  [SkillNames.PYTHON]: { id: 2, name: "python", label: "Python", shortDescription: "Review analysis, research data and experiment code.", color: "#008fd5", icon: "/assets/keyboard/logos/sara/python.svg", keyboardIcon: "/assets/keyboard/logos/sara/python.svg", keyboardColor: "#008fd5" },
  [SkillNames.R]: { id: 3, name: "r", label: "R", shortDescription: "Part of my analytics toolkit.", color: "#00cce8", icon: "/assets/keyboard/logos/sara/r.svg", keyboardIcon: "/assets/keyboard/logos/sara/r.svg", keyboardColor: "#00cce8" },
  [SkillNames.EXCEL]: { id: 4, name: "excel", label: "Excel", shortDescription: "Performance tracking and publication analysis.", color: "#333537", icon: "/assets/keyboard/logos/sara/excel.svg", keyboardIcon: "/assets/keyboard/logos/sara/excel.svg", keyboardColor: "#333537" },
  [SkillNames.PANDAS]: { id: 5, name: "pandas", label: "Pandas", shortDescription: "Shaping listening histories and review files.", color: "#00b880", icon: "/assets/keyboard/logos/sara/pandas.svg", keyboardIcon: "/assets/keyboard/logos/sara/pandas.svg", keyboardColor: "#00b880" },
  [SkillNames.SCIKITLEARN]: { id: 6, name: "scikitlearn", label: "scikit-learn", shortDescription: "Grouping listening behavior.", color: "#1b1f2e", icon: "/assets/keyboard/logos/sara/scikitlearn.svg", keyboardIcon: "/assets/keyboard/logos/sara/scikitlearn.svg", keyboardColor: "#1b1f2e" },
  [SkillNames.POWERBI]: { id: 7, name: "powerbi", label: "Power BI", shortDescription: "Dashboards tracking 50+ datasets.", color: "#00bfd8", icon: "/assets/keyboard/logos/sara/powerbi.svg", keyboardIcon: "/assets/keyboard/logos/sara/powerbi.svg", keyboardColor: "#00bfd8" },
  [SkillNames.LOOKER]: { id: 8, name: "looker", label: "Looker", shortDescription: "Customer feedback themes for Beats by Dre.", color: "#00952c", icon: "/assets/keyboard/logos/sara/looker.svg", keyboardIcon: "/assets/keyboard/logos/sara/looker.svg", keyboardColor: "#00952c" },
  [SkillNames.TABLEAU]: { id: 9, name: "tableau", label: "Tableau", shortDescription: "Part of my reporting toolkit.", color: "#343638", icon: "/assets/keyboard/logos/sara/tableau.svg", keyboardIcon: "/assets/keyboard/logos/sara/tableau.svg", keyboardColor: "#343638" },
  [SkillNames.STREAMLIT]: { id: 10, name: "streamlit", label: "Streamlit", shortDescription: "Interactive dashboards.", color: "#ec6fa5", icon: "/assets/keyboard/logos/sara/streamlit.svg", keyboardIcon: "/assets/keyboard/logos/sara/streamlit.svg", keyboardColor: "#ec6fa5" },
  [SkillNames.KMEANS]: { id: 11, name: "kmeans", label: "K-means", shortDescription: "Turning behavior features into segments.", color: "#146888", icon: "/assets/keyboard/logos/sara/kmeans.svg", keyboardIcon: "/assets/keyboard/logos/sara/kmeans.svg", keyboardColor: "#146888" },
  [SkillNames.VADER]: { id: 12, name: "vader", label: "VADER", shortDescription: "Sentiment scores for reviews and themes.", color: "#00c51b", icon: "/assets/keyboard/logos/sara/vader.svg", keyboardIcon: "/assets/keyboard/logos/sara/vader.svg", keyboardColor: "#00c51b" },
  [SkillNames.SQLITE]: { id: 13, name: "sqlite", label: "SQLite", shortDescription: "Dated price and product observations.", color: "#333537", icon: "/assets/keyboard/logos/sara/sqlite.svg", keyboardIcon: "/assets/keyboard/logos/sara/sqlite.svg", keyboardColor: "#333537" },
  [SkillNames.JAVASCRIPT]: { id: 14, name: "javascript", label: "JavaScript", shortDescription: "The public research workspace.", color: "#ff4622", icon: "/assets/keyboard/logos/js.svg", keyboardIcon: "/assets/keyboard/logos/js.svg", keyboardColor: "#ff4622" },
  [SkillNames.GITHUBACTIONS]: { id: 15, name: "githubactions", label: "GitHub Actions", shortDescription: "Rebuilding reports when files change.", color: "#009f18", icon: "/assets/keyboard/logos/sara/githubactions.svg", keyboardIcon: "/assets/keyboard/logos/sara/githubactions.svg", keyboardColor: "#009f18" },
  [SkillNames.OTREE]: { id: 16, name: "otree", label: "oTree", shortDescription: "Game theory experiments and surveys.", color: "#009fe8", icon: "/assets/keyboard/logos/sara/otree.svg", keyboardIcon: "/assets/keyboard/logos/sara/otree.svg", keyboardColor: "#009fe8" },
  [SkillNames.ETL]: { id: 17, name: "etl", label: "ETL", shortDescription: "Moving and preparing data for analysis.", color: "#00a20b", icon: "/assets/keyboard/logos/sara/etl.svg", keyboardIcon: "/assets/keyboard/logos/sara/etl.svg", keyboardColor: "#00a20b" },
  [SkillNames.SEMANTICSEARCH]: { id: 18, name: "semanticsearch", label: "Semantic search", shortDescription: "Finding related text by meaning, not only exact words.", color: "#d97757", icon: "/assets/keyboard/logos/sara/semanticsearch.svg", keyboardIcon: "/assets/keyboard/logos/sara/semanticsearch.svg", keyboardColor: "#d97757" },
  [SkillNames.STATISTICS]: { id: 19, name: "statistics", label: "Statistics", shortDescription: "Statistical techniques for finding patterns.", color: "#f38020", icon: "/assets/keyboard/logos/sara/statistics.svg", keyboardIcon: "/assets/keyboard/logos/sara/statistics.svg", keyboardColor: "#f38020" },
  [SkillNames.SENTIMENT]: { id: 20, name: "sentiment", label: "Sentiment analysis", shortDescription: "Reading how customers feel in review text.", color: "#008fd5", icon: "/assets/keyboard/logos/sara/sentiment.svg", keyboardIcon: "/assets/keyboard/logos/sara/sentiment.svg", keyboardColor: "#008fd5" },
  [SkillNames.PLOTLY]: { id: 21, name: "plotly", label: "Plotly", shortDescription: "Interactive charts.", color: "#ff9208", icon: "/assets/keyboard/logos/sara/plotly.svg", keyboardIcon: "/assets/keyboard/logos/sara/plotly.svg", keyboardColor: "#ff9208" },
  [SkillNames.KPI]: { id: 22, name: "kpi", label: "KPI reporting", shortDescription: "Tracking the measures a team cares about.", color: "#03a9f4", icon: "/assets/keyboard/logos/sara/kpi.svg", keyboardIcon: "/assets/keyboard/logos/sara/kpi.svg", keyboardColor: "#03a9f4" },
  [SkillNames.VALIDATION]: { id: 23, name: "validation", label: "Data validation", shortDescription: "Checking records before anyone relies on them.", color: "#e57000", icon: "/assets/keyboard/logos/sara/validation.svg", keyboardIcon: "/assets/keyboard/logos/sara/validation.svg", keyboardColor: "#e57000" },
  [SkillNames.PRICING]: { id: 24, name: "pricing", label: "Pricing", shortDescription: "Quantity-based pricing for custom orders.", color: "#1b2838", icon: "/assets/keyboard/logos/sara/pricing.svg", keyboardIcon: "/assets/keyboard/logos/sara/pricing.svg", keyboardColor: "#1b2838" },
};

export type Experience = {
  id: number;
  // multiple periods = returning stint, avoids a duplicate card
  periods: { start: string; end: string }[];
  title: string;
  company: string;
  description: string[];
  skills: SkillNames[];
};

export const EXPERIENCE: Experience[] = [
  { id: 1, periods: [{ start: "Aug 2025", end: "Present" }], title: "Research Assistant, Data Analytics", company: "Purdue University Libraries, WALC", description: ["Built three dashboards in SQL, Power BI and Excel to track performance across 50+ datasets, cutting manual reporting time by 50%.", "Built a semantic search pipeline for research papers that cut manual literature discovery time by 80%.", "Resolved 30+ data quality issues by checking records with SQL and reviewing mismatches with faculty and staff.", "Worked with faculty and staff to define reporting requirements and document how research data was collected and checked."], skills: [SkillNames.SQL, SkillNames.POWERBI, SkillNames.EXCEL, SkillNames.SEMANTICSEARCH] },
  { id: 2, periods: [{ start: "2026", end: "Present" }], title: "Founder", company: "Daffodil Studio", description: ["Generated approximately $5,000 in sales to U.S. institutions and retailers in the first three months.", "Developed quantity-based pricing for custom journals and bags so buyers could compare costs at different order sizes.", "Coordinated samples, product specifications and production schedules with suppliers in India to fulfill orders for U.S. buyers."], skills: [] },
  { id: 3, periods: [{ start: "May", end: "Aug 2025" }], title: "Consumer Insights Data Analytics Extern", company: "Beats by Dre", description: ["Analyzed 10,000+ customer reviews in Python using sentiment analysis and statistical techniques to identify recurring product concerns.", "Built Looker dashboards to show which themes appeared in customer feedback and presented recommendations to inform product and marketing decisions."], skills: [SkillNames.PYTHON, SkillNames.LOOKER] },
  { id: 4, periods: [{ start: "2024", end: "2025" }], title: "Undergraduate Research Assistant", company: "Purdue University, Vernon Smith Experimental Economics Laboratory", description: ["Programmed and debugged game theory experiments and surveys in Python and oTree, then tested survey logic and cleaned participant responses.", "Analyzed participant responses in SQL and Python to identify problems in the experimental workflow and documented how the team handled the data."], skills: [SkillNames.PYTHON, SkillNames.SQL, SkillNames.OTREE] },
  { id: 5, periods: [{ start: "Oct 2023", end: "Aug 2024" }], title: "Management Executive, Office of the CEO", company: "Foruppo", description: ["Worked directly with the CEO to organize company data and coordinate growth initiatives across departments.", "Led a separate project to prepare a new startup for launch under Foruppo, coordinating work between the CEO and the core team."], skills: [] },
  { id: 6, periods: [{ start: "Apr", end: "Aug 2022" }], title: "Assistant Supervisor", company: "Aashman Foundation", description: ["Led two HR teams that recruited 400+ interns in six weeks. Received the national Best Assistant Supervisor award."], skills: [] },
  { id: 7, periods: [{ start: "Apr", end: "May 2022" }], title: "Management Information System Analyst", company: "Aashman Foundation", description: ["Reviewed recruitment data and proposed changes to improve how HR teams managed hiring."], skills: [] },
  { id: 8, periods: [{ start: "Feb", end: "Apr 2022" }], title: "Human Resources Manager", company: "Aashman Foundation", description: ["Recruited and supported new team members and earned the Best HRE award three consecutive times."], skills: [] },
  { id: 9, periods: [{ start: "Mar", end: "Apr 2022" }], title: "Fundraising Intern", company: "Free Pads for India", description: ["Exceeded the fundraising target by 33%, helping fund additional menstrual supplies."], skills: [] },
  { id: 10, periods: [{ start: "Feb", end: "Mar 2022" }], title: "Marketing Intern", company: "MyWays", description: ["Generated 75 leads in one month through LinkedIn outreach and cold calls and supported customer retention efforts."], skills: [] },
];

export const themeDisclaimers = {
  light: [
    "Warning: Light mode emits a gazillion lumens of pure radiance!",
    "Caution: Light mode ahead! Please don't try this at home.",
    "Only trained professionals can handle this much brightness. Proceed with sunglasses!",
    "Brace yourself! Light mode is about to make everything shine brighter than your future.",
    "Flipping the switch to light mode... Are you sure your eyes are ready for this?",
  ],
  dark: [
    "Light mode? I thought you went insane... but welcome back to the dark side!",
    "Switching to dark mode... How was life on the bright side?",
    "Dark mode activated! Thanks you from the bottom of my heart, and my eyes too.",
    "Welcome back to the shadows. How was life out there in the light?",
    "Dark mode on! Finally, someone who understands true sophistication.",
  ],
};
