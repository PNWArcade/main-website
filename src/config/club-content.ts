export const ROOKIE_AWARD_URL = "https://www.nasa.gov/wp-content/uploads/2026/10/2025-2026-student-launch-teams.pdf#page=4"
export const STUDENT_LAUNCH_URL = "https://www.nasa.gov/learning-resources/nasa-student-launch/"
export const LAUNCH_DATE = "2027-04-10"

// Public club history and activities, available even when the project database is empty.
export const clubProjects = [
  {
    slug: "pixel-1",
    title: "PIXEL-1",
    category: "NASA Student Launch · 2026",
    image: "/club-rocketry.webp",
    description: "Our first NASA Student Launch campaign took ARCADE to Huntsville, Alabama. The team launched PIXEL-1 and Purdue Northwest earned the 2026 USLI Rookie Award.",
    source: ROOKIE_AWARD_URL,
  },
  {
    slug: "cherenkov",
    title: "Cherenkov",
    category: "NASA Student Launch · 2027",
    image: "/launch-preparation.webp",
    description: "ARCADE returns for another season of NASA Student Launch. Follow the team as it prepares for the scheduled April 2027 launch in Alabama.",
    source: STUDENT_LAUNCH_URL,
  },
  {
    slug: "rocketry-workshops",
    title: "Rocketry & hands-on learning",
    category: "Student development",
    image: "/workshop.webp",
    description: "Students can gain practical experience in rocket assembly, CAD, electronics, testing and teamwork through the club’s activities.",
    source: "https://www.pnw.edu/student-life/get-involved/organizations-listing/",
  },
] as const

export const clubGallery = [
  { src: "/club-nasa.webp", alt: "ARCADE members behind the NASA letters" },
  { src: "/club-rocketry.webp", alt: "ARCADE team with PIXEL-1 at the launch field" },
  { src: "/arcade-team-assembly-2026.webp", alt: "Students assembling equipment at the launch site" },
  { src: "/field-team.webp", alt: "Team at a rocket launch field" },
  { src: "/workshop.webp", alt: "Student working on a rocket in the workshop" },
  { src: "/preflight-team.webp", alt: "Students working together under the launch site tent" },
]
