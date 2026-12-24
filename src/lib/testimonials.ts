export const clientProjects = {
  "CALIPRO-CALIBRATION": "CaliPro Calibration",
  "VEDANT-LOGISTICS": "Vedant Logistics",
  "GAYATRI-STEEL-APP": "Gayatri Steel App",
  "GAYATRI-STEEL-WEB": "Gayatri Steel Web",
} as const;

export type ClientProject = keyof typeof clientProjects;

export const googleReviewsUrl =
  "https://www.google.com/maps/place/Gayatri+Technology/@22.2596746,70.796661,17z/data=!4m8!3m7!1s0x3959cb2258f1a629:0x7a469e79d56e96cf!8m2!3d22.2596746!4d70.796661!9m1!1b1!16s%2Fg%2F11_092q_tl";

export interface Review {
  id: string;
  name: string;
  rating: 1 | 2 | 3 | 4 | 5;
  comment?: string;
  project?: ClientProject;
}

export interface ReviewFeed {
  status: "selected" | "synced" | "unavailable";
  reviews: Review[];
}

// Only assign projects the business owner has identified. Google display names
// aren't unique, so leave ambiguous matches in the general feed.
function projectFor(name: string): ClientProject | undefined {
  switch (name.trim().toLowerCase().replace(/\s+/g, " ")) {
    case "vaibhav raval":
    case "raval vaibhav":
      return "GAYATRI-STEEL-WEB";
    case "kaushik raval":
      return "GAYATRI-STEEL-APP";
    case "jv":
      return "VEDANT-LOGISTICS";
  }
}

export function matchProjects(reviews: Review[]): Review[] {
  const counts = new Map<ClientProject, number>();
  const assignments = reviews.map(({ name }) => {
    const project = projectFor(name);
    if (project) counts.set(project, (counts.get(project) ?? 0) + 1);
    return project;
  });
  return reviews.map((review, index) => {
    const project = assignments[index];
    return project && counts.get(project) === 1 ? { ...review, project } : review;
  });
}
