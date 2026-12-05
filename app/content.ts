/**
 * [INPUT]: none, plain data
 * [OUTPUT]: profile, categories, works, Work type
 * [POS]: the only file to edit for copy and the work list; page.tsx reads it
 * [PROTOCOL]: update this header when the shape changes
 *
 * Images for a work go in public/works/<slug>/ (any name, sorted by file name).
 * While the folder is empty the site shows `slots` dashed placeholders.
 */

// ============================================================
//  Profile
// ============================================================

export const profile = {
  name: "PLOTO",
  roles: ["AICG Creative Direction", "Custom AI Photography | Fashion Visual Direction"],
  base: "NYC",
  timeZone: "America/New_York",
  email: "contact@plotodesign.com",
  collab: "Looking for creative partners in fashion, photography and art.",
  links: [
    { label: "Instagram", href: "https://www.instagram.com/madeby_ploto/" },
    { label: "RedNote", href: "https://www.xiaohongshu.com/user/profile/6a2b932e0000000001005400" },
  ],
};

// ============================================================
//  Work
// ============================================================

export const categories = ["Campaign", "Beauty", "Editorial", "Concept", "Lifestyle"] as const;

export type Category = (typeof categories)[number];

export type Work = {
  slug: string; // folder name under public/works/
  title: string;
  tags: Category[];
  date: string; // e.g. "2026.11", empty shows "—"
  sourceUrl?: string; // original post URL
  sources: string[]; // where the set was posted
  desc: string; // empty shows a placeholder line
  slots: number; // placeholder count while the folder is empty
  tint: string; // accent swatch shown next to the work
};

export const works: Work[] = [
  {
    slug: "airport",
    title: "Airport",
    tags: ["Campaign"],
    date: "",
    sources: ["Instagram"],
    sourceUrl: "https://www.instagram.com/p/DaHhOs5jjlL/",
    desc: "",
    slots: 6,
    tint: "rgb(100,105,98)",
  },
  {
    slug: "marc-jacobs-balloon-beauty",
    title: "Marc Jacobs — Balloon Beauty",
    tags: ["Beauty", "Campaign"],
    date: "",
    sources: ["Instagram"],
    sourceUrl: "https://www.instagram.com/p/DbX1CL2jtoa/",
    desc: "",
    slots: 5,
    tint: "rgb(115,130,84)",
  },
  {
    slug: "fragmented-stillness",
    title: "Fragmented Stillness",
    tags: ["Editorial"],
    date: "",
    sources: ["Instagram"],
    sourceUrl: "https://www.instagram.com/p/Df_OkWjloH_/",
    desc: "",
    slots: 6,
    tint: "rgb(148,144,132)",
  },
  {
    "slug": "i-see-what-isnt-there",
    "title": "I See What Isn't There",
    tags: ["Editorial"],
    "date": "",
    "sources": [
        "Instagram"
    ],
    "sourceUrl": "https://www.instagram.com/p/DfqPDX-iPhp/",
    "desc": "I See What Isn't There explores the unstable boundary between perception and reality, drawing on fashion designer Xuyi He's experience of seeing flickering light in darkness.",
    "slots": 7,
    "tint": "rgb(146,181,175)"
},
  {
    "slug": "room-pets",
    "title": "Room Pets",
    tags: ["Concept", "Campaign"],
    "date": "",
    "sources": [
        "Instagram"
    ],
    "sourceUrl": "https://www.instagram.com/reel/DbC9v0WKXxx/",
    "desc": "Every room adopts something eventually.",
    "slots": 2,
    "tint": "rgb(164,189,207)"
},
  {
    "slug": "elephant-in-the-office",
    "title": "THE ELEPHANT IN THE OFFICE",
    tags: ["Concept"],
    "date": "",
    "sources": [
        "Instagram"
    ],
    "sourceUrl": "https://www.instagram.com/p/DakFERIFqsR/",
    "desc": "Every office has an elephant. Most people simply learn to work around it.",
    "slots": 6,
    "tint": "rgb(127,128,116)"
},
  {
    "slug": "bad-place-good-clothes",
    "title": "BAD PLACE, GOOD CLOTHES.",
    tags: ["Campaign"],
    "date": "",
    "sources": [
        "Instagram"
    ],
    "sourceUrl": "https://www.instagram.com/reel/Dc4_fR4OQ93/",
    "desc": "Fashion feels more alive when something is slightly off. Less polish, more tension.",
    "slots": 6,
    "tint": "rgb(173,139,44)"
},
  {
    "slug": "seeing-spots",
    sourceUrl: "https://www.instagram.com/reel/Dcm78qxOk3_/",
    "title": "SEEING SPOTS",
    tags: ["Campaign", "Beauty", "Editorial"],
    "date": "",
    "sources": ["Instagram"],
    "desc": "Blue, dots, and a different point of view. Revisiting Viktor & Rolf Spring 2004 through a new lens.",
    "slots": 9,
    "tint": "rgb(168,209,226)"
},
  {
    "slug": "google-street-style",
    "title": "Google Street Style",
    tags: ["Lifestyle", "Concept"],
    "date": "",
    "sources": [
        "Instagram"
    ],
    "sourceUrl": "https://www.instagram.com/p/DdNolLojrzF/",
    "desc": "Street style through the lens of Google Street View.",
    "slots": 4,
    "tint": "rgb(112,111,103)"
},
  {
    "slug": "after-hours",
    "title": "After Hours",
    tags: ["Lifestyle", "Campaign"],
    "date": "",
    "sources": [
        "Instagram"
    ],
    "sourceUrl": "https://www.instagram.com/p/Ddkw-WluoDF/",
    "desc": "",
    "slots": 4,
    "tint": "rgb(70,46,40)"
},
  {
    "slug": "wool-and-company",
    "title": "Wool & Company",
    tags: ["Concept", "Campaign"],
    "date": "",
    "sources": [
        "Instagram"
    ],
    "sourceUrl": "https://www.instagram.com/p/DddB_tRuxRN/",
    "desc": "",
    "slots": 5,
    "tint": "rgb(197,192,181)"
},
  {
    "slug": "ivory-reverie",
    "title": "Ivory Reverie",
    tags: ["Concept"],
    "date": "",
    "sources": [
        "Instagram"
    ],
    "sourceUrl": "https://www.instagram.com/reel/DccarmGu_Y-/",
    "desc": "",
    "slots": 6,
    "tint": "rgb(202,211,214)"
},
  {
    "slug": "featherlight",
    "title": "Featherlight",
    tags: ["Concept"],
    "date": "",
    "sources": [
        "Instagram"
    ],
    "sourceUrl": "https://www.instagram.com/p/DgeNMT0lgSO/",
    "desc": "",
    "slots": 4,
    "tint": "rgb(206,202,202)"
},
  {
    "slug": "under-wraps",
    "title": "Under Wraps",
    tags: ["Concept"],
    "date": "",
    "sources": [
        "Instagram"
    ],
    "sourceUrl": "https://www.instagram.com/p/DgEpsJOFv2o/",
    "desc": "",
    "slots": 3,
    "tint": "rgb(206,199,193)"
},
];
