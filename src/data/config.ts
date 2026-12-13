import { SARA } from "./sara";

const site = "https://sarakhandelwal.github.io";

const config = {
  title: "Sara Khandelwal | Business Analytics",
  description: { long: SARA.intro, short: SARA.headline },
  keywords: ["Sara Khandelwal", "business analytics", "Purdue", "data analyst", "portfolio"],
  author: SARA.name,
  tagline: "Business Analytics Student",
  email: SARA.email,
  site,
  social: { linkedin: SARA.linkedin, github: SARA.github },
};
export { config };
