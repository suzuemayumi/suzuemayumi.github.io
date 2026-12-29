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
     draft    true shows a "Draft text" label. Delete the line once you
              are happy with the wording
     tags     any names from the tag list just below
     short    one or two sentences on the card
     more     paragraphs in the pop-up, each in its own "quotes",
     tools    small list at the bottom of the pop-up
     image    picture path such as "images/projects/study.jpg", or "" for fabric
     cover    optional: a different picture for the card, while the pop-up
              keeps the one in "image"
     imageAlt a few words describing the picture, for screen readers
     image2   optional: a second picture beside the first in the pop-up.
              A square one fits best. Describe it in image2Alt
     links    { label: "See the code", url: "https://..." }, as many as you like
              [] shows "Links coming soon" and "none" shows nothing
   ===================================================================== */

window.COLLECTION = {
  /* Tag name: color. Colors: blue, red, violet, pink, green, gold, teal, plum, sky, gray.
     A tag joins the dropdown once at least one project uses it.
     The dropdown is always alphabetical. */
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

  // In order of importance, not by date.
  items: [
    {
      id: "study-skills",
      title: "Study Skills Website",
      when: "Aug 2025 – Present",
      tags: ["Front end", "Analysis", "Research"],
      short: "Dashboard that shows instructors how computer science students study",
      more: [
        "I built the instructor dashboard with HTML, CSS, JavaScript and Python. I also wrote Python scripts to clean, merge and analyze student interaction data across exams in several courses.",
        "The analysis of spacing and reflection informs improvements to the study interface."
      ],
      tools: ["HTML", "CSS", "JavaScript", "Python"],
      cover: "images/projects/study-skills-cover.png",
      image: "images/projects/study-skills.png",
      imageAlt: "A word cloud where the biggest words are solution, answer, supposed, conclusion, think, feel and right",
      links: "none"   // the study's data is not public yet, so no link here
    },
    {
      id: "movie-dataset",
      title: "Movie Dataset",
      when: "Jun 2026 – Aug 2026",
      tags: ["Back end", "Analysis"],
      short: "Validated dataset of more than 11,000 movies",
      more: [
        "I built a Python pipeline that combines web scraping, APIs and datasets from TMDB, Rotten Tomatoes, Wikidata and IMDb. I matched records across sources, identified duplicates and used large language models to complete metadata."
      ],
      tools: ["Python"],
      cover: "images/projects/movie-dataset-cover.jpg",
      image: "images/projects/movie-dataset-analysis.jpg",
      imageAlt: "The Big Picture, from my infographic: the average critic score is 61.35% and the average audience score is 65.18%, beside a scatter plot of the two scores. Critics and audiences generally agree, but audiences are more divided on films that receive lower critic scores.",
      links: [{ label: "GitHub", url: "https://github.com/janemcarney/Movie-Dataset" }]
    },
    {
      id: "critics-audiences",
      title: "Critics vs. Audiences: Agree to Disagree",
      when: "",
      tags: ["Analysis", "Design"],
      short: "Infographic on how critics and audiences rate movies",
      more: [
        "I made this infographic for MACS 203 at the University of Illinois, using my Movie Dataset. It explores how critic and audience ratings compare, and what that can tell us about the way we experience films."
      ],
      tools: ["Canva"],
      cover: "images/projects/critics-audiences-cover.jpg",
      image: "images/projects/critics-audiences.jpg",
      imageAlt: "Top of the infographic Critics vs. Audiences: Agree to Disagree, with red film reels, the average critic score of 61.35%, the average audience score of 65.18% and a scatter plot of the two",
      links: "none"
    },
    {
      id: "toolkit-study",
      title: "Visualization Toolkit Complexity Study",
      when: "Jun 2026 – Present",
      tags: ["Research", "Analysis"],
      short: "User study comparing how people experience data visualization toolkits",
      more: [
        "This study is still in progress, so this is preliminary information only. It looks at user experience, cognitive load and code complexity.",
        "I presented the work at the DUB REU Research Symposium at the University of Washington in Aug 2026."
      ],
      tools: [],
      image: "images/projects/toolkit-study.jpg",
      imageAlt: "A bar chart of counts for the letters A to I, beside the code that draws it",
      links: "none"
    },
    {
      id: "skating-choreography",
      title: "Creativity Support Tools for Figure Skating Choreography",
      when: "Aug 2026 – Present",
      tags: ["Research", "UI/UX"],
      short: "My senior thesis on creativity support tools for figure skating choreography",
      more: [
        "I reviewed research on creativity support tools, figure skating and dance to find gaps. From that I designed an exploratory study that involves interviewing choreographers and observing them work with skaters."
      ],
      tools: [],
      image: "images/projects/skating-choreography.jpg",
      imageAlt: "Legs and ice skates of a group of skaters lined up on the ice",
      links: []
    },
    {
      id: "wall-displays",
      title: "Interactive Wall Displays for Makerspaces",
      when: "Aug 2024 – May 2025",
      tags: ["Hardware", "Design", "Research"],
      short: "Interactive wall tiles designed to foster community in makerspaces",
      more: [
        "I prototyped modular tiles using laser cutting, 3D printing, CAD and soldering. I programmed Arduino microcontrollers to control the LEDs and text displays, and to let tiles communicate with each other."
      ],
      tools: ["Arduino", "CAD", "laser cutting", "3D printing"],
      image: "images/projects/wall-display.jpg",
      imageAlt: "One wall tile: a white 3D-printed frame holding a circuit board, colored wires and a display lit up with the number 15 in red",
      image2: "images/projects/wall-hexagons.jpg",
      image2Alt: "Eleven hexagon tiles in wood and clear acrylic, fitted together on a wooden board",
      links: "none"
    },
    {
      id: "film-festival-archive",
      title: "Student Film Festival Archive",
      when: "",
      tags: ["Front end"],
      short: "Five years of Illinois Student Film Festival films in one place",
      more: [
        "For MACS 366 at the University of Illinois, I built the Past Festivals section of the Illinois Student Film Festival website and uploaded every festival from 2021 through 2025.",
        "I also made how-to videos so future semesters can keep the archive going."
      ],
      tools: [],
      cover: "images/projects/film-festival-cover.jpg",
      image: "images/projects/film-festival.jpg",
      imageAlt: "The Past Festivals page: the 2025, 2024 and 2023 festival posters, each with a link to that year’s films",
      links: [{ label: "Past Festivals", url: "https://publish.illinois.edu/studentfilmfest/past-festivals/" }]
    },
    {
      id: "count-me-in",
      title: "Count Me In",
      when: "Dec 2026 – Present",
      tags: ["Education"],
      short: "Math text game",
      more: [
        "I’m building Count Me In, a multiplayer math game played over text."
      ],
      tools: [],
      image: "images/projects/count-me-in.jpg",
      imageAlt: "The numbers 8, 3, 5 and 4 arranged in a ring inside a big circle",
      links: []
    },
    {
      id: "judge-website",
      title: "Skating Judge Website",
      when: "Dec 2025 – Present",
      tags: ["Front end"],
      short: "Website for judging figure skating tests",
      more: [
        "I’m building this site to help run virtual skating tests. So far, I’ve interviewed seven test chairs and two judges. I’m also a judge!"
      ],
      tools: [],
      image: "images/projects/judge-website.jpg",
      imageAlt: "A clipboard with scribbled notes and a red check mark",
      links: []
    }
  ]
};
