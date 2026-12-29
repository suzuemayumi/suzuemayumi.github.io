/* =====================================================================
   YOUR MEDIA: this is the only file you edit to change the Media page.

   It works like data/projects.js, with a few extra lines:
     video        a YouTube or Vimeo link, or a file such as "images/media/trailer.mp4".
                  It plays inside the pop-up. Use "" for none.
     role         optional: what you did, such as "Filmmaker". Shows as a small tag beside the date.
     awards       optional: a list. The card shows the first one in place of
                  the short line, the pop-up shows them all.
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
      tags: [],
      short: "Selected for screening at Ebertfest",
      more: ["A trailer from MACS 260 at the University of Illinois."],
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
      short: "Winner of the Best Editing Award in MACS 260",
      more: ["I was one of two editors on this film from MACS 260 at the University of Illinois."],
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
      more: ["I filmed and edited this video."],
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
