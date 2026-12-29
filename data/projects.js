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
  note: "Draft: this text comes from my CV. Pictures and links are on the way.",

  /* Tag name: color. Colors: blue, red, violet, pink, green, gold, teal, gray.
     A tag gets a filter button once at least one project uses it. */
  tags: {
    "Front end": "red",
    "Back end": "blue",
    "Machine learning": "violet",
    "UI/UX design": "pink",
    "Data analysis": "green",
    "Hardware": "gold",
    "Research": "teal"
  },

  items: [
    {
      id: "skating-choreography",
      title: "Creativity support for figure skating choreography",
      when: "Aug 2026 to present",
      building: true,
      tags: ["Research", "UI/UX design"],
      short: "My senior thesis on how creativity support tools could help choreographers and skaters.",
      more: [
        "I reviewed literature on creativity support tools, figure skating and dance to find research gaps.",
        "I then wrote the research questions and designed an exploratory study with choreographer interviews and observations of choreographer and skater pairs."
      ],
      tools: [],
      image: "",
      imageAlt: "",
      links: []
    },
    {
      id: "study-skills",
      title: "Study Skills website",
      when: "Aug 2025 to present",
      building: true,
      tags: ["Front end", "Data analysis", "Research"],
      short: "An instructor dashboard that shows how computer science students study for exams.",
      more: [
        "I built the dashboard to visualize study behaviors, and wrote Python scripts to clean, merge and analyze student interaction data across exams in multiple computer science courses.",
        "I also analyzed study strategies such as spacing and reflection to inform improvements to the study interface."
      ],
      tools: ["HTML", "CSS", "JavaScript", "Python"],
      image: "",
      imageAlt: "",
      links: []
    },
    {
      id: "toolkit-study",
      title: "Visualization toolkit complexity study",
      when: "Jun 2026 to present",
      building: true,
      tags: ["Research", "Data analysis"],
      short: "A 39-person study comparing what it is like to code with different visualization toolkits.",
      more: [
        "As a DUB REU researcher at the University of Washington, I redesigned and piloted a comparative user study, then ran it with 39 participants across the pilot and main studies.",
        "It looks at user experience, cognitive load and code complexity. I presented it at the DUB REU Research Symposium in August 2026."
      ],
      tools: [],
      image: "",
      imageAlt: "",
      links: []
    },
    {
      id: "movie-dataset",
      title: "Movie dataset",
      when: "Jun 2026 to Aug 2026",
      building: false,
      tags: ["Back end", "Data analysis"],
      short: "A validated dataset of over 11,000 movies, and the Python pipeline that collects it.",
      more: [
        "The pipeline combines web scraping, APIs and datasets from TMDB, Rotten Tomatoes, Wikidata and IMDb. I cleaned the data, matched records across sources, identified duplicates and used LLMs to complete metadata.",
        "The dataset supported a research presentation at Google. There are plans to expand it to over one million movies for public release."
      ],
      tools: ["Python"],
      image: "",
      imageAlt: "",
      links: []
    },
    {
      id: "media-mix-app",
      title: "Media mix simulator",
      when: "May 2025 to Aug 2025",
      building: false,
      tags: ["Data analysis"],
      short: "An open-source Python app that lets marketers try out spending scenarios.",
      more: [
        "I built this during my marketing analytics internship at ResMed. It simulates spend scenarios and visualizes the coefficients of a media mix model.",
        "It improved return on ad spend by 4% and reduced cost per lead by 6%."
      ],
      tools: ["Python"],
      image: "",
      imageAlt: "",
      links: []
    },
    {
      id: "wall-displays",
      title: "Interactive wall displays for makerspaces",
      when: "Aug 2024 to May 2025",
      building: false,
      tags: ["Hardware", "UI/UX design", "Research"],
      short: "Modular light-up wall tiles that help build community in makerspaces.",
      more: [
        "I created and refined interactive prototypes, and made the tiles with laser cutting, 3D printing, CAD modeling and soldering.",
        "I programmed Arduino microcontrollers to control the LEDs, the text displays and the communication between tiles."
      ],
      tools: ["Arduino", "CAD", "Laser cutting", "3D printing"],
      image: "",
      imageAlt: "",
      links: []
    },
    {
      id: "solar-graphs",
      title: "Solar cell data graphs",
      when: "Jun 2024 to Aug 2024",
      building: false,
      tags: ["Front end", "Back end"],
      short: "Graphing features for 9 data analysis pages, plus faster database queries.",
      more: [
        "During my software development internship at MicroLink Devices, I added PHP and JavaScript graphs across 9 data analysis pages, using D3 for customizable colors.",
        "I also optimized SQL queries, which cut load times by about 30% and improved access to solar cell performance data."
      ],
      tools: ["PHP", "JavaScript", "D3", "SQL"],
      image: "",
      imageAlt: "",
      links: []
    }
  ]
};
