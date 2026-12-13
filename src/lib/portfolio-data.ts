// ============================================================
// CONTENT FILE — edit everything about the site here.
// Components read from this file, so updating values below
// updates the whole website. No component changes needed.
// ============================================================

// ------------------------------------------------------------
// PROFILE — name, role, contact email, and intro copy.
// Used by: Hero, About, Contact, Footer, and the SEO metadata.
// ------------------------------------------------------------
export const profile = {
  name: "Mohammed-Hanan Othman",
  role: "Data Scientist & Analyst",
  email: "mohananothman@gmail.com",
  // One-sentence pitch shown under the big hero headline.
  tagline:
    "I combine analytics expertise with backend engineering to build complete, end-to-end data solutions and pipelines.",
  // Longer paragraph shown in the About section.
  intro:
    "I'm a data professional focused on turning raw, messy data into clear decisions. From cleaning and modeling to visualization and storytelling, I deliver insights that move the needle — backed by the engineering knowledge to ship reliable data pipelines.",
  // Headline of the Contact section (the call to action).
  contactCta: "Let's discuss how data can drive better decisions.",
} as const;

// ------------------------------------------------------------
// CORE SKILLS — the "Core" pill group in the Skills section.
// ------------------------------------------------------------
export const coreSkills = [
  "Data Modeling",
  "Data Visualization",
  "Data Storytelling",
  "Data Cleaning",
  "Machine Learning",
  "Predictive Modeling",
] as const;

// ------------------------------------------------------------
// TOOL SKILLS — the "Tools" pill group in the Skills section.
// ------------------------------------------------------------
export const toolSkills = [
  "Python",
  "Pandas",
  "SQL",
  "Jupyter Notebook",
  "Power BI",
  "Excel",
] as const;

// ------------------------------------------------------------
// PROJECTS — each entry renders as one card in Featured Projects.
// - problem/solution/impact: the three short paragraphs on the card
// - stack: technology tags at the bottom of the card
// - github/demo: replace the placeholder URLs with real links
// ------------------------------------------------------------
export type Project = {
  title: string;
  problem: string;
  solution: string;
  impact: string;
  stack: string[];
  github: string;
  demo: string;
};

export const projects: Project[] = [
  {
    title: "Revenue Prediction using Time Series Analysis",
    problem: "Revenue and products demand needed to be forecasted to aid inventory planning.",
    solution:
      "Built and evaluated time-series forecasting models and APIs to predict revenue and product quantities.",
    impact:
      "Developed an end-to-end forecasting pipeline that improved revenue and product demand visibility, supporting smarter inventory allocation and planning.",
    stack: ["Python", "Pandas", "LightGBM", "FastAPI", "ARIMA"],
    github: "https://github.com/Mohammed-Hanan-Othman/time-series-forecasting",
    demo: "I will add demo and then share the link here",
  },
  {
    title: "Retail Sales Analytics",
    problem:
      "A retail business needed to understand customer behaviour patterns, product trends and identify opportunities for revenue growth.",
    solution:
      "Analyzed data and uncovered trends in products, shipping impact, customer demographics and revenue growth.",
    impact:
      "Identified 67% revenue loss resulting from poor product conditions and shipping delays.",
    stack: ["Python", "Pandas", "Power BI"],
    github: "https://github.com/Mohammed-Hanan-Othman/ecommerce-sales-analysis",
    demo: "Did not create a demo for this. If I do, I'd be sure to add the link to it",
  },
  {
    title: "Customer Segmentation Analysis",
    problem:
      "Customers needed to be clustered into different groups to improve sales and marketing efforts, allowing for targeted reach.",
    solution:
      "Developed a customer segmentation model using selected behavioral and demographic features, including spending score, to identify distinct customer groups.",
    impact: "Improved marketing efforts and advertising efficiency.",
    stack: ["Python", "Pandas", "scikit-learn"],
    github: "https://github.com/Mohammed-Hanan-Othman/customer-segmentation",
    demo: "No demo for any of my projects? This is getting too sad.",
  },
  {
    title: "Real-Estate Price Prediction",
    problem:
      "Household prices needed to be accurately predicted to aid purchasing and investment decisions.",
    solution: "Built regression models using location and home features to estimate prices.",
    impact: "Prediction accuracy improved by 46%.",
    stack: ["Python", "Pandas", "scikit-learn"],
    github: "https://github.com/Mohammed-Hanan-Othman/house-price-prediction",
    demo: "Sadly, no demo for this side",
  },
];

// ------------------------------------------------------------
// CERTIFICATIONS — each entry renders as one card with an icon.
// ------------------------------------------------------------
export const certifications = [
  {
    title: "BSc Computer Science",
    issuer: "University",
  },
  {
    title: "Applied Data Science",
    issuer: "WorldQuant University",
  },
  {
    title: "AWS Certified Cloud Practitioner",
    issuer: "Amazon Web Services",
  },
  {
    title: "Data Literacy",
    issuer: "DataCamp",
  },
] as const;
