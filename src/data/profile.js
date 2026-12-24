/*
  Single source of truth for identity, education, achievements and contact.
  Matches the December 2026 resume in public/resume.pdf.
*/

export const profile = {
  name: "Deep Mehta",
  location: "Mumbai, India",
  role: "Computer Science, SPIT",
  resume: "/resume.pdf",
};

export const intro = {
  headline: ["Building machine learning", "systems people can", "trust."],
  // "actually" belongs to line 2 and "trust." to line 3; kept as the approved
  // hero copy from the incumbent site.
  emphasis: { line: 1, word: "actually" },
  blurb:
    "I'm Deep — an ML engineer who likes the unglamorous parts: retrieval that doesn't hallucinate, pipelines that hold up on messy real-world data, and products that ship.",
};

export const about = {
  heading: "Still early, already building for real users.",
  paragraphs: [
    "I'm a third-year Computer Science undergrad who got pulled toward machine learning through retrieval and causal systems, the kind of ML where getting it wrong has real consequences, not just a worse leaderboard score. The same habits run through most of what I build: evidence you can check, causes rather than correlations, and results from a test that can't flatter the model.",
    "Right now that's split across two internships. At IIRS, ISRO, I work on satellite lidar and causal analysis of noisy atmospheric data. At SPJIMR, I'm building a stock market simulation platform for professors and their students.",
  ],
};

export const education = [
  {
    label: "B.Tech, Computer Science & Engineering",
    place: "Sardar Patel Institute of Technology, Mumbai",
    detail: "GPA 8.75 / 10",
    until: "June 2028",
  },
  {
    label: "Minor Degree, Fintech",
    place: "L&T EduTech",
    detail: "GPA 10 / 10",
    until: "June 2028",
  },
];

export const achievements = [
  {
    title: "Domain Winner, Quasar 4.0 National Hackathon",
    detail: "1st place, Smart Agriculture track, 500+ teams, VPPCOE, January 2026",
  },
  {
    title: "1st Place, IIT Hyderabad Blockchain Hackathon",
    detail: "Decentralized app for transparent, secure fund disbursement, January 2026",
  },
  {
    title: "Five-time National Case Study Finalist",
    detail: "Final rounds at premier engineering and business institutes across India",
  },
];

export const contact = {
  heading: "Have an idea? Let's make something wonderful.",
  blurb:
    "Open to research collaborations, internships, and anything where the data is messy and the stakes are real.",
  links: [
    {
      id: "email",
      label: "Email",
      value: "deepmehta2006@gmail.com",
      href: "mailto:deepmehta2006@gmail.com",
      external: false,
    },
    {
      id: "linkedin",
      label: "LinkedIn",
      value: "linkedin.com/in/deep-mehta-857a09304",
      href: "https://linkedin.com/in/deep-mehta-857a09304",
      external: true,
    },
    {
      id: "github",
      label: "GitHub",
      value: "github.com/DeepMehta06",
      href: "https://github.com/DeepMehta06",
      external: true,
    },
  ],
};
