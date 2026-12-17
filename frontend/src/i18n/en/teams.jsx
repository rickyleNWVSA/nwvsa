// Names, pronouns and school names are not translated, so they live in
// src/pages/MeetTheTeams.jsx with the rest of the roster.
export default {
  eyebrow: "Get to know us",
  title: "Meet the Teams",
  hintPhone: "Pick a board below to meet its members.",
  hint: "Use the arrows or click a side album to rotate the shelf, then click the center album to open it.",
  boardPicker: "Board",
  previousBoard: "Previous board",
  nextBoard: "Next board",
  boards: {
    executive: "Executive Board",
    cabinet: "Cabinet Board",
    directors: "Board of Directors",
  },
  // Every role used in the roster, looked up by its English name. A role that
  // isn't listed here is shown in English.
  roles: {
    President: "President",
    "Co-President": "Co-President",
    "Vice President": "Vice President",
    "Internal Vice President": "Internal Vice President",
    "External Vice President": "External Vice President",
    "Vice President of Operations": "Vice President of Operations",
    Secretary: "Secretary",
    Treasurer: "Treasurer",
    Director: "Director",
    "Council of Regional Representatives": "Council of Regional Representatives",
    "Alumni Relations Coordinator": "Alumni Relations Coordinator",
    "IT & Website Development": "IT & Website Development",
  },
  iccEyebrow: "Across the region",
  iccTitle: "Intercollegiate Council",
  iccText:
    "The ICC creates a diverse, visible representation of active Vietnamese Student Association chapters across the Pacific Northwest — a strong network of developing leaders and contributors to NWVSA.",
  schoolLogoAlt: (school) => `${school} logo`,
};
