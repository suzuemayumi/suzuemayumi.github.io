/* =====================================================================
   YOUR PROJECTS: this is the only file you edit to change the Projects page.

   To add a project:
     1. Copy one whole block, from its opening { to its closing },
     2. Paste it where you want it. The page shows them in this order.
     3. Change the words between the "quotes" and save.

   What each line does:
     id       short name for the link, no spaces (projects.html#study-skills)
     title    name on the card
     when     dates, any wording you like
     building true shows the "Still building" label, false hides it
     draft    true shows a "Draft text" label. Delete the line once you
              are happy with the wording
     tags     any names from the tag list just below
     short    one or two sentences on the card
     more     paragraphs in the pop-up, each in its own "quotes",
     tools    small list at the bottom of the pop-up
     image    picture path such as "images/projects/study.jpg", or "" for fabric
     imageAlt a few words describing the picture, for screen readers
     links    { label: "See the code", url: "https://..." }, as many as you like
   ===================================================================== */

window.COLLECTION = {
  /* Shown above the cards. Set to "" once everything is final. */
  note: "First draft: more pictures and links are on the way.",

  /* Tag name: color. Colors: blue, red, violet, pink, green, gold, teal, plum, sky, gray.
     A tag gets a filter button once at least one project uses it. */
  tags: {
    "Front end": "red",
    "Back end": "blue",
    "Machine learning": "violet",
    "Design": "pink",
    "UI/UX": "plum",
    "Analysis": "green",
    "Research": "teal",
    "Hardware": "gold",
    "Education": "sky"
  },

  items: [
    {
      id: "study-skills",
      title: "Study Skills Website",
      when: "Aug 2025 to present",
      building: true,
      tags: ["Front end", "Analysis", "Research"],
      short: "A dashboard that shows instructors how computer science students study.",
      more: [
        "I built the instructor dashboard with HTML, CSS, JavaScript and Python. I also wrote Python scripts to clean, merge and analyze student interaction data across exams in several courses.",
        "The analysis of spacing and reflection informs improvements to the study interface."
      ],
      tools: ["HTML", "CSS", "JavaScript", "Python"],
      image: "",
      imageAlt: "",
      links: []
    },
    {
      id: "movie-dataset",
      title: "Movie Dataset",
      when: "Jun 2026 to present",
      building: true,
      tags: ["Back end", "Analysis"],
      short: "A validated dataset of more than 11,000 movies.",
      more: [
        "I built a Python pipeline that combines web scraping, APIs and datasets from TMDB, Rotten Tomatoes, Wikidata and IMDb. I matched records across sources, identified duplicates and used large language models to complete metadata."
      ],
      tools: ["Python"],
      image: "images/projects/movie-dataset.jpg",
      imageAlt: "Top of my infographic, Critics vs. Audiences: Agree to Disagree, with a scatter plot of critic and audience scores",
      links: []
    },
    {
      id: "toolkit-study",
      title: "Visualization Toolkit Complexity Study",
      when: "Jun 2026 to present",
      building: true,
      tags: ["Research", "Analysis"],
      short: "A user study comparing how people experience data visualization toolkits.",
      more: [
        "I redesigned, piloted and ran a study with 39 participants across the pilot and main studies. It evaluates user experience, cognitive load and code complexity.",
        "I presented the work at the DUB REU Research Symposium at the University of Washington in Aug 2026."
      ],
      tools: [],
      image: "",
      imageAlt: "",
      links: []
    },
    {
      id: "skating-choreography",
      title: "Creativity Support Tools for Figure Skating Choreography",
      when: "Aug 2026 to present",
      building: true,
      tags: ["Research", "UI/UX"],
      short: "My senior thesis on creativity support tools for figure skating choreography.",
      more: [
        "I reviewed research on creativity support tools, figure skating and dance to find gaps. From that I designed an exploratory study that involves interviewing choreographers and observing them work with skaters."
      ],
      tools: [],
      image: "",
      imageAlt: "",
      links: []
    },
    {
      id: "wall-displays",
      title: "Interactive Wall Displays for Makerspaces",
      when: "Aug 2024 to May 2025",
      building: false,
      tags: ["Hardware", "Design", "Research"],
      short: "Interactive wall tiles designed to foster community in makerspaces.",
      more: [
        "I prototyped modular tiles using laser cutting, 3D printing, CAD and soldering. I programmed Arduino microcontrollers to control the LEDs and text displays, and to let tiles communicate with each other."
      ],
      tools: ["Arduino", "CAD", "laser cutting", "3D printing"],
      image: "",
      imageAlt: "",
      links: []
    },
    {
      id: "skate-for-girls",
      title: "SKATE for Girls",
      when: "Aug 2022 to present",
      building: true,
      tags: ["Education"],
      short: "A nonprofit I founded that combines figure skating with STEM education.",
      more: [
        "SKATE stands for Solving Kinesthetically and Transforming Education. Our Wilmette programs have served 43 students, with a 58% average improvement in math scores.",
        "A chapter at the University of Illinois has reached more than 100 girls in Urbana-Champaign."
      ],
      tools: [],
      image: "",
      imageAlt: "",
      links: []
    },
    {
      id: "spend-simulator",
      title: "Marketing Spend Simulator",
      when: "May to Aug 2025",
      building: false,
      tags: ["Analysis"],
      short: "An open-source Python app for testing marketing spend scenarios.",
      more: [
        "I built this during my internship at ResMed. Marketers can use it to simulate spending and see the coefficients behind a media mix model, which estimates how each channel contributes to results."
      ],
      tools: ["Python"],
      image: "",
      imageAlt: "",
      links: []
    },
    {
      id: "count-me-in",
      draft: true,
      title: "Count Me In",
      when: "",
      building: true,
      tags: ["Education"],
      short: "A math game you play over text.",
      more: [
        "I’m building Count Me In with a collaborator. It is a math game for text messaging, in the spirit of GamePigeon."
      ],
      tools: [],
      image: "",
      imageAlt: "",
      links: []
    },
    {
      id: "judge-website",
      draft: true,
      title: "Skating Judge Website",
      when: "",
      building: true,
      tags: ["Front end"],
      short: "A website for figure skating judges.",
      more: [
        "I’m building this site to help run virtual skating tests. I’m a U.S. Figure Skating judge myself."
      ],
      tools: [],
      image: "",
      imageAlt: "",
      links: []
    },
    {
      id: "solar-graphs",
      title: "Solar Cell Data Graphs",
      when: "Jun to Aug 2024",
      building: false,
      tags: ["Front end", "Back end"],
      short: "Graphing features for solar cell data at MicroLink Devices.",
      more: [
        "During my software development internship, I added PHP and JavaScript graphs across 9 data analysis pages, using D3 for customizable colors. I also optimized SQL queries, which cut load times by about 30%."
      ],
      tools: ["PHP", "JavaScript", "D3", "SQL"],
      image: "",
      imageAlt: "",
      links: []
    }
  ]
};
