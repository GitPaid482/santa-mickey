interface Site {
  name: string;
  area: string;
  /** Leave empty to keep every email mention off the site. Fill it in and they all come back. */
  email: string;
}

export const site: Site = {
  name: "Santa Mickey",
  area: "Greater Louisville and Kentuckiana",
  email: "",
};

export interface Gig {
  name: string;
  detail: string;
}

// Starter list. Swap for the visits Mickey really does.
export const gigs: Gig[] = [
  {
    name: "Home visits",
    detail:
      "Santa comes to your house and spends time with your kids. He brings a little something for each one.",
  },
  {
    name: "Family and company parties",
    detail:
      "He comes in, makes the rounds and stays for pictures with anyone who wants one.",
  },
  {
    name: "Schools, churches and daycares",
    detail:
      "Classrooms and big groups are fine. Every kid gets a turn.",
  },
  {
    name: "Photo sessions",
    detail:
      "Bring a photographer or just use your phone. Shy kids are welcome.",
  },
  {
    name: "Tree lightings and parades",
    detail:
      "He'll ride the float, light the tree and say hi to the crowd after.",
  },
  {
    name: "Video calls from the North Pole",
    detail:
      "For kids who live far away or are home sick. Give Santa their names first and he'll know them when he picks up.",
  },
  {
    name: "Not just December",
    detail:
      "Christmas in July, birthdays, summer events. He works all year, so ask about any date.",
  },
];

export const eventTypes = [
  "Home visit",
  "Family party",
  "Company party",
  "School, church or daycare",
  "Photo session",
  "Tree lighting or parade",
  "Video call",
  "Something else",
] as const;
