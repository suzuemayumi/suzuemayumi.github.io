/* =====================================================================
   YOUR MEDIA: this is the only file you edit to change the Media page.

   It works like data/projects.js, with a few extra lines:
     video        a YouTube or Vimeo link, or a file such as "images/media/trailer.mp4".
                  It plays inside the pop-up. Use "" for none.
     role         optional: what you did, such as "Filmmaker". Shows as a small tag beside the date.
     awards       optional: a list. The card shows the first one in place of
                  the short line, the pop-up shows them all.
     tall         optional: true for a long picture. The pop-up shows it full width under the text.
     photo        optional: one extra photo under the awards in the pop-up, { src, alt, width, height }.
     images       optional: several photos for the pop-up, each { src, alt }.
     placeholder  true hides the piece from the page. The examples below use it.
                  Fill one in, then delete this line and it appears.
   ===================================================================== */

window.COLLECTION = {
  /* Tag name: color. Colors: blue, red, violet, pink, green, gold, teal, plum, sky, gray. */
  tags: {
    "Video editing": "red",
    "Photography": "green",
    "Graphic design": "violet"
  },

  items: [
    {
      id: "ebertfest-trailer",
      title: "Ebertfest Trailer",
      when: "Apr 2025",
      role: "Editor",
      tags: [],
      short: "Trailer for the 2025 Ebertfest films",
      more: ["A trailer for Ebertfest 2025, edited from clips of the trailers for that year’s selected films. I made it for MACS 260 at the University of Illinois."],
      awards: ["Selected for screening at Ebertfest (2025)"],
      tools: [],
      image: "images/media/ebertfest-trailer.jpg",
      imageAlt: "Two people looking at each other in a dim workshop",
      video: "https://www.youtube.com/watch?v=Eoz0IDVZP_I",
      links: [{ label: "YouTube", url: "https://www.youtube.com/watch?v=Eoz0IDVZP_I" }]
    },
    {
      id: "spill-your-secrets",
      title: "Spill Your Secrets!",
      when: "May 2025",
      role: "Co-Editor",
      tags: [],
      short: "Comedy inspired by game shows",
      more: ["A fun comedy take on game shows, made for MACS 260 at the University of Illinois. I was one of two editors."],
      awards: ["Best Editing Award in MACS 260 (2025)"],
      tools: [],
      image: "images/media/spill-your-secrets.jpg",
      imageAlt: "A person in a black blazer smiling with both arms raised",
      video: "https://www.youtube.com/watch?v=wwX86pqVuxY",
      links: [{ label: "YouTube", url: "https://www.youtube.com/watch?v=wwX86pqVuxY" }]
    },
    {
      id: "being-asian-is-fun",
      title: "Being Asian is Fun",
      when: "May 2022",
      role: "Filmmaker",
      tags: [],
      short: "Short film with 16 high schoolers for AAPI Month",
      more: ["I filmed and edited this short film, inspired by Asian American Pacific Islander (AAPI) Month. In it, 16 high schoolers share their experiences."],
      awards: [
        "Greg Harris Film Festival Audience Choice Award (2023)",
        "All American High School Film Festival Official Selection (2022)",
        "Student World Impact Film Festival Nominee (2023)"
      ],
      tools: ["Adobe Premiere Pro"],
      image: "images/media/being-asian-is-fun.jpg",
      imageAlt: "The title Being Asian is Fun over a grid of the students in the film",
      video: "https://www.youtube.com/watch?v=eMf8cc5xQTk",
      links: [{ label: "YouTube", url: "https://www.youtube.com/watch?v=eMf8cc5xQTk" }]
    },
    {
      id: "breakfast-table",
      title: "Breakfast Table",
      when: "Dec 2026",
      role: "Co-Cinematographer",
      tags: [],
      short: "Comedy drama about a birthday brunch gone wrong",
      more: [
        "Two friends reveal their new relationship to their closest friends at a birthday brunch, and buried secrets and hidden resentments begin to surface.",
        "I helped create this film for MACS 370 at the University of Illinois as co-cinematographer, then edited it."
      ],
      tools: [],
      image: "images/media/breakfast-table.jpg",
      imageAlt: "Two people walking out of an apartment building, one smiling and one looking worried, with snow on the ground",
      video: "https://www.youtube.com/watch?v=RJYfAQFkd4Y",
      links: [{ label: "YouTube", url: "https://www.youtube.com/watch?v=RJYfAQFkd4Y" }]
    },
    {
      id: "acrid",
      title: "Acrid",
      when: "Jan 2022",
      role: "Filmmaker",
      tags: [],
      short: "Video about one randomly chosen dictionary word",
      more: ["I filmed and edited this video, which embodies and describes a randomly chosen dictionary word: acrid."],
      tools: ["Adobe Premiere Pro"],
      image: "images/media/acrid.jpg",
      imageAlt: "Close-up of a person biting into a lemon slice",
      video: "https://www.youtube.com/watch?v=HAUVe1oNr4c",
      links: [{ label: "YouTube", url: "https://www.youtube.com/watch?v=HAUVe1oNr4c" }]
    },
    {
      id: "the-meal",
      title: "The Meal",
      when: "Mar 2023",
      role: "Filmmaker",
      tags: [],
      short: "My own interpretation of the prompt “The Meal”",
      more: ["My interpretation of the prompt “The Meal.” I filmed and edited it, using unique editing techniques to tell a story about eating disorders."],
      awards: ["Greg Harris Film Festival Best Editing (2023)"],
      tools: ["Adobe Premiere Pro"],
      image: "images/media/the-meal.jpg",
      imageAlt: "A person in bed under deep blue light",
      video: "https://www.youtube.com/watch?v=1NYwnlZdJgU",
      links: [{ label: "YouTube", url: "https://www.youtube.com/watch?v=1NYwnlZdJgU" }]
    },
    {
      id: "growing-up-in-reverse",
      title: "Growing Up in Reverse",
      when: "Oct 2021",
      role: "Filmmaker",
      tags: [],
      short: "Short film played entirely in reverse",
      more: ["I made this film with videos from different parts of my life. The music is a piano version of “Runaway” by Kanye West and Pusha T."],
      awards: ["Film stills displayed at the Winnetka Community House"],
      photo: { src: "images/media/growing-up-in-reverse-display.jpg", alt: "Five film stills of feet splashing through water, mounted on a gray board", width: 1400, height: 264 },
      tools: ["Adobe Premiere Pro"],
      image: "images/media/growing-up-in-reverse.jpg",
      imageAlt: "Mayumi as a kid, blowing out candles on birthday cupcakes",
      video: "https://www.youtube.com/watch?v=mph_JeJJwh0",
      links: [{ label: "YouTube", url: "https://www.youtube.com/watch?v=mph_JeJJwh0" }]
    },
    {
      id: "jetty-ad",
      title: "Jetty Ad",
      when: "Oct 2022",
      role: "Editor",
      tags: [],
      short: "Commercial made in 48 hours at a film festival",
      more: ["I edited this commercial in 48 hours at the All American High School Film Festival in New York City, as part of its Brand Marketing Challenge."],
      tools: ["Adobe Premiere Pro"],
      image: "images/media/jetty-ad.jpg",
      imageAlt: "Black and white shot of a person on a bench holding up a paper in the city",
      video: "https://www.youtube.com/watch?v=PcTOrjGnU4c",
      links: [{ label: "YouTube", url: "https://www.youtube.com/watch?v=PcTOrjGnU4c" }]
    },
    {
      id: "chicken-scratch",
      title: "Chicken Scratch",
      when: "Sep 2024",
      role: "Designer",
      tags: [],
      short: "TV show poster about my identity",
      more: ["I made this poster for MACS 150 at the University of Illinois. The prompt was to design a TV show poster about your identity, so I came up with a show about math and figure skating. It was used as an example for the class!"],
      tools: [],
      cover: "images/media/chicken-scratch-cover.jpg",
      image: "images/media/chicken-scratch.jpg",
      imageAlt: "Poster for a made-up show called Chicken Scratch: Where Math Meets the Ice. A figure skater in a blue dress glides in a spiral, surrounded by handwritten physics and math equations",
      video: "",
      links: "none"
    },
    {
      id: "critics-audiences",
      title: "Critics vs. Audiences: Agree to Disagree",
      when: "",
      role: "Designer",
      tags: [],
      short: "Infographic on how critics and audiences rate movies",
      more: [
        "I made this infographic for MACS 203 at the University of Illinois, using my Movie Dataset. It explores how critic and audience ratings compare, and what that can tell us about the way we experience films."
      ],
      tools: ["Canva"],
      cover: "images/media/critics-audiences-cover.jpg",
      image: "images/media/critics-audiences.jpg",
      imageAlt: "The full infographic. Average critic score 61.35%, average audience score 65.18%. Audiences rate nearly every genre higher than critics. Neither score strongly correlates with box office revenue. Step Up and Spy Kids are the exceptions, where critics and audiences disagree most. Takeaway: critics and audiences often agree, but ratings by themselves cannot predict a film’s commercial success.",
      tall: true,
      video: "",
      links: [{ label: "Full size", url: "images/media/critics-audiences.jpg" }]
    },
    {
      id: "film-festival-archive",
      title: "Student Film Festival Archive",
      when: "Jan 2026 – May 2026",
      role: "Web Designer",
      tags: [],
      short: "Five years of Illinois Student Film Festival films in one place",
      more: [
        "For MACS 366 at the University of Illinois, I built the Past Festivals section of the Illinois Student Film Festival website and uploaded every festival from 2021 through 2025.",
        "I also updated the website for the Spring 2026 festival, and made how-to videos so future semesters can keep the archive going."
      ],
      tools: [],
      cover: "images/media/film-festival-cover.jpg",
      image: "images/media/film-festival.jpg",
      imageAlt: "The Past Festivals page: the 2025, 2024 and 2023 festival posters, each with a link to that year’s films",
      video: "",
      links: [{ label: "Past Festivals", url: "https://publish.illinois.edu/studentfilmfest/past-festivals/" }]
    },
    {
      id: "sample-video",
      placeholder: true,
      title: "Your video title",
      when: "Month Year",
      tags: [],
      short: "One or two sentences about this video go here",
      more: ["Use this space to say what you made, why, and what your part was."],
      tools: [],
      image: "",
      imageAlt: "",
      video: "",
      links: []
    },
    {
      id: "sample-photos",
      placeholder: true,
      title: "Your photo series",
      when: "Month Year",
      tags: ["Photography"],
      short: "One or two sentences about these photos go here",
      more: ["Use this space to say where you took them and what you were looking for."],
      tools: [],
      image: "",
      imageAlt: "",
      video: "",
      links: []
    },
    {
      id: "sample-design",
      placeholder: true,
      title: "Your poster or graphic",
      when: "Month Year",
      tags: ["Graphic design"],
      short: "One or two sentences about this design go here",
      more: ["Use this space to say who it was for and how you made it."],
      tools: [],
      image: "",
      imageAlt: "",
      video: "",
      links: []
    }
  ]
};
