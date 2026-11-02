/*
  Single source of truth for identity, education, achievements and contact.
  Every value here already existed in the repository before the redesign —
  nothing has been added, upgraded or invented.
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
    "I'm a Computer Science undergrad who got pulled toward machine learning through retrieval and causal systems — the kind of ML where getting it wrong has real consequences, not just a worse leaderboard score. Most of what I've built has gone toward people outside a classroom: insurance consumers, rural health workers, farmers.",
    "Lately that's meant atmospheric data research as an ML Research Intern at IIRS, ISRO — applying causal discovery methods like PCMCI+ and Granger causality to disentangle aerosol and moisture signals in noisy satellite data. It's one part of a broader interest in making models trustworthy on data that was never clean to begin with.",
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
    detail: "1st place, Smart Agriculture track, 100+ teams",
  },
  {
    title: "1st Place, IIT Hyderabad Blockchain Hackathon",
    detail: "Decentralized app for financial transparency",
  },
  {
    title: "Five-time National Case Study Finalist",
    detail: "Across engineering and business institutes",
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
