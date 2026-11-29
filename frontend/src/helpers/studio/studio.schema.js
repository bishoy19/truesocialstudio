export const ABOUT_PARAGRAPHS = [
  {
    lead: true,
    text: "The reference is a dark/lime React social marketing site. This implementation uses React/Vite with Express, Sequelize and MySQL. It is independent code, not a purchased template or an exact tutorial reproduction.",
  },
  {
    lead: false,
    text: "No borrowed people, client logos, ratings, testimonials, growth counters or priced plans. Three original CSS art families support six invented campaign studies. A service comparison and effort allocation lab replace real sales and campaign flows.",
  },
  {
    lead: false,
    text: "Database/TLS/API setup patterns are shared with this project series. Content, layout and mix allocation rules are specific to this project. Reference source and deviations are documented in the Arabic README.",
  },
];

export const PRIVACY_SECTIONS = [
  {
    heading: "Local browser state",
    paragraphs: [
      "tsstudio-compare-v1 stores up to three service IDs. tsstudio-mix-v1 stores campaign ID and point allocation. Alias and consent are not stored locally. Clear buttons reset browser selections only.",
    ],
  },
  {
    heading: "Optional SQL snapshot",
    hasDataLimitsNotice: true,
    paragraphsBeforeNotice: [
      "A save stores a fictional alias, campaign ID, channel IDs and points, server-calculated total/active count, consent, UUID and timestamps. Do not enter real names or private information.",
    ],
    paragraphsAfterNotice: [
      "Database records are managed manually by the operator. An uncertain acknowledgement can leave a row, so check the database before retrying.",
    ],
  },
  {
    heading: "No real campaign",
    paragraphs: [
      "Points are sample effort units, not money, hours, forecasts or results. No social connections, publication, email, newsletter, advertising, payment or customer claims exist.",
    ],
  },
  {
    heading: "Implementation limits",
    paragraphs: [
      "Same-origin checks, strict JSON validation, body limits and an in-memory rate limit are included. They are not production identity, a distributed limiter, CSRF tokens, retention policy or compliance certification. Use fictional data only.",
      "Catalog options load SQL when configured, with labeled static fallback. Detail and journal content uses bundled seed. No external fonts, trackers or asset services are used.",
    ],
  },
];
