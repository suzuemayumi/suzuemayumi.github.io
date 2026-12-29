/* =====================================================================
   YOUR MEDIA: this is the only file you edit to change the Media page.

   It works like data/projects.js, with two extra lines:
     video        a YouTube or Vimeo link, or a file such as "images/media/trailer.mp4".
                  It plays inside the pop-up. Use "" for none.
     placeholder  true stamps "Placeholder" on the card. Delete the line,
                  or set it to false, once the piece is real.
   ===================================================================== */

window.COLLECTION = {
  /* Shown above the cards. Set to "" once everything is final. */
  note: "Draft: pieces stamped Placeholder are examples. Videos and pictures are on the way.",

  /* Tag name: color. Colors: blue, red, violet, pink, green, gold, teal, gray. */
  tags: {
    "Film": "blue",
    "Video editing": "red",
    "Photography": "green",
    "Graphic design": "violet"
  },

  items: [
    {
      id: "film-trailer",
      title: "Film trailer",
      when: "Apr 2025",
      building: false,
      tags: ["Film"],
      short: "Selected for screening at Ebertfest.",
      more: ["I made this trailer for MACS 260 at the University of Illinois."],
      tools: [],
      image: "",
      imageAlt: "",
      video: "",
      links: []
    },
    {
      id: "film-project",
      title: "Film project",
      when: "May 2025",
      building: false,
      tags: ["Film", "Video editing"],
      short: "Winner of the Best Editing Award in MACS 260.",
      more: ["This was my film project for MACS 260 at the University of Illinois."],
      tools: [],
      image: "",
      imageAlt: "",
      video: "",
      links: []
    },
    {
      id: "sample-video",
      placeholder: true,
      title: "Your video title",
      when: "Month Year",
      building: false,
      tags: ["Video editing"],
      short: "One or two sentences about this video go here.",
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
      building: false,
      tags: ["Photography"],
      short: "One or two sentences about these photos go here.",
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
      building: true,
      tags: ["Graphic design"],
      short: "One or two sentences about this design go here.",
      more: ["Use this space to say who it was for and how you made it."],
      tools: [],
      image: "",
      imageAlt: "",
      video: "",
      links: []
    }
  ]
};
