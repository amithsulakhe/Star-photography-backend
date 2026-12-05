const img = (id) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=2000&q=80`;

const gallery = [
  {
    title: "Ridge of Milk",
    slug: "ridge-of-milk",
    category: "milky-way",
    location: "Atacama Desert, Chile",
    year: "2024",
    caption: "Moonless core over a windless ridge",
    story:
      "A still April night above the salt. We waited out a thin haze, then kept the shutter open while the galactic core cleared the ridge. This is the frame they asked to print a meter wide.",
    image: img("1419242902214-272b3f66ee7a"),
    frame: "wide",
    featured: true,
    order: 1,
  },
  {
    title: "Snow and Orion",
    slug: "snow-and-orion",
    category: "landscape",
    location: "Lofoten, Norway",
    year: "2023",
    caption: "A short exposure on bright snow",
    story:
      "The mountain was already lit by itself, so the sky only needed a little time. Orion sits where the ridge breaks. We left before the wind turned the snow into noise.",
    image: img("1519681393784-d120267933ba"),
    frame: "tall",
    featured: true,
    order: 2,
  },
  {
    title: "Violet Core",
    slug: "violet-core",
    category: "deep-sky",
    location: "Dark-sky reserve, Utah",
    year: "2024",
    caption: "Hours on a tracked rig",
    story:
      "A study more than a landscape. The color is what the sensor gathered after the eye had given up. Printed small, it reads as cloth. Printed large, it reads as weather.",
    image: img("1464802686167-b939a6910659"),
    frame: "wide",
    featured: true,
    order: 3,
  },
  {
    title: "Green Quiet",
    slug: "green-quiet",
    category: "aurora",
    location: "Skaftafell, Iceland",
    year: "2025",
    caption: "A modest forecast, ignored",
    story:
      "The forecast was polite. The sky was not. We shot from the knees so the horizon would stay low and honest, and we stopped when the green started to look like a poster.",
    image: img("1531366936337-7c912a4589a7"),
    frame: "wide",
    featured: true,
    order: 4,
  },
  {
    title: "Lake of Lights",
    slug: "lake-of-lights",
    category: "aurora",
    location: "Finnish Lakeland",
    year: "2024",
    caption: "Still air, headlamps off",
    story:
      "The reflection was brighter than the shore. We kept every lamp dark and let the lake make the second exposure. The edit is one frame, not a stack.",
    image: img("1483347756197-71ef80e95f73"),
    frame: "wide",
    featured: true,
    order: 5,
  },
  {
    title: "Pines After Dark",
    slug: "pines-after-dark",
    category: "landscape",
    location: "Sierra Nevada, California",
    year: "2023",
    caption: "Blue hour into full night",
    story:
      "A short walk from the road, then a long stand under the first stars. The pines read as ink. This is the photograph we send people who ask what a quiet night looks like.",
    image: img("1475274047050-1d0c0975c63e"),
    frame: "tall",
    featured: true,
    order: 6,
  },
  {
    title: "Still Water",
    slug: "still-water",
    category: "milky-way",
    location: "Crater Lake, Oregon",
    year: "2022",
    caption: "Water and sky, blended once",
    story:
      "Two frames only: one for the water, one for the sky. A third pass started to look invented, so we stopped. The lake was glass for eleven minutes.",
    image: img("1470813740244-df37b8c1edcb"),
    frame: "wide",
    featured: false,
    order: 7,
  },
  {
    title: "Desert Arc",
    slug: "desert-arc",
    category: "milky-way",
    location: "Wadi Rum, Jordan",
    year: "2024",
    caption: "A moonless panorama",
    story:
      "The arch of the galaxy over red sand. Tea went cold while the core climbed. We worked until it dropped, then walked back by starlight alone.",
    image: img("1516339901601-2e1b62dc0c45"),
    frame: "tall",
    featured: false,
    order: 8,
  },
  {
    title: "Two Under Orion",
    slug: "two-under-orion",
    category: "portrait",
    location: "Big Bend, Texas",
    year: "2025",
    caption: "Faces lit lower than a phone screen",
    story:
      "A portrait that still belongs to the sky. The light on them is warm and dim, and the stars stay the subject. They stood still longer than they thought they could.",
    image: img("1505506874110-6a7a69069a08"),
    frame: "tall",
    featured: false,
    order: 9,
  },
  {
    title: "Nebula Study",
    slug: "nebula-study",
    category: "deep-sky",
    location: "Mauna Kea, Hawaiʻi",
    year: "2023",
    caption: "A kind wind on the summit",
    story:
      "Made while the air stayed kind. This is the frame collectors ask to see in person. On a screen it is color. On paper it is depth.",
    image: img("1462331940025-496dfbfc7564"),
    frame: "square",
    featured: false,
    order: 10,
  },
];

const services = [
  {
    name: "Horizon Portrait",
    slug: "horizon-portrait",
    kicker: "A short night",
    summary: "Two and a half hours after twilight, for a couple or a small family who want the sky in the frame with them.",
    description:
      "We meet at astronomical twilight, walk a short way into the dark, and make portraits while the first stars settle. The light on faces stays dimmer than a phone. You leave with a small, finished set — not a dump of files.",
    duration: "2.5 hours · up to 3 people",
    priceFrom: 680,
    includes: [
      "Scouting and a moon-phase check before the night",
      "On-location direction, kept quiet",
      "25 edited photographs",
      "A private online gallery for 90 days",
    ],
    image: img("1520034475321-cbe63696469a"),
    order: 1,
  },
  {
    name: "Milky Way Night",
    slug: "milky-way-night",
    kicker: "Most requested",
    summary: "A full night on location. Landscape and portrait frames, with the galactic core as the reason for staying up.",
    description:
      "We choose the site for the core’s position, not for the nearest parking lot. The night runs until the sky has given us the picture, or until weather closes it. If the sky fails, the date moves. We do not invent a Milky Way that was not there.",
    duration: "One night · up to 4 people",
    priceFrom: 1450,
    includes: [
      "Site plan, timing, and a weather call",
      "Landscape and portrait frames",
      "45 edited photographs",
      "One large print credit",
    ],
    image: img("1516339901601-2e1b62dc0c45"),
    order: 2,
  },
  {
    name: "Dark-Sky Expedition",
    slug: "dark-sky-expedition",
    kicker: "For travelers",
    summary: "Two or three nights in a true dark-sky reserve. The trip is built around the photographs, not the other way around.",
    description:
      "For people who want the sky to be the reason for the journey. We plan the nights, the drives, and the fallback sites. Days are for sleep. The edit is private and slow, and you see it only when it is finished.",
    duration: "Two or three nights · up to 4 people",
    priceFrom: 4800,
    includes: [
      "A written night plan before you travel",
      "Guided field sessions after dark",
      "A finished edit of 60 photographs",
      "Print guidance for the frames worth paper",
    ],
    image: img("1462331940025-496dfbfc7564"),
    order: 3,
  },
  {
    name: "Aurora Watch",
    slug: "aurora-watch",
    kicker: "Seasonal",
    summary: "A chased night in a high-latitude season. We wait with you. If the lights stay home, the night is rescheduled.",
    description:
      "Aurora is weather with opinions. We watch the forecast, move if the clouds move, and keep the group small so the waiting stays calm. The photographs are quieter than the sky usually is. That is the point.",
    duration: "One chased night · up to 4 people",
    priceFrom: 2200,
    includes: [
      "Forecast watch in the days before",
      "A mobile plan with fallback horizons",
      "Edited photographs from the night that lands",
      "A reschedule if the sky stays dark",
    ],
    image: img("1483347756197-71ef80e95f73"),
    order: 4,
  },
];

const testimonials = [
  {
    quote:
      "They treated the cold as part of the portrait. We have a print of the ridge and, somehow, of the way the night felt.",
    name: "Lena V.",
    detail: "Atacama, 2024",
    order: 1,
  },
  {
    quote:
      "No rush, no drone, no spotlight on our faces. Just Orion, and a photographer who knew when to stop.",
    name: "Jonah M.",
    detail: "Big Bend, 2025",
    order: 2,
  },
  {
    quote:
      "The aurora showed up late and green and a little angry. The photographs are quieter than that, which is why we love them.",
    name: "Sigrid A.",
    detail: "Iceland, 2025",
    order: 3,
  },
];

module.exports = { gallery, services, testimonials };
