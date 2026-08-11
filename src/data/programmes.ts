export type Programme = {
  id: string;
  name: string;
  age: string;
  line: string;
  emblem: "bear" | "owl" | "elephant" | "bunny" | "blocks" | "kite";
  tint: string;
};

export const programmes: Programme[] = [
  {
    id: "infant-care",
    name: "Infant Care",
    age: "6 – 18 months",
    line: "One caregiver for every three babies, with sleep, feed and play logged daily.",
    emblem: "bear",
    tint: "bg-blush",
  },
  {
    id: "pre-toddler",
    name: "Pre-Toddler",
    age: "18 months – 2 years",
    line: "First steps into a group: sensory play, movement and a very steady routine.",
    emblem: "owl",
    tint: "bg-sky",
  },
  {
    id: "toddler",
    name: "Toddler",
    age: "2 – 3 years",
    line: "Language, self-help skills and the beginnings of playing alongside others.",
    emblem: "elephant",
    tint: "bg-meadow-soft",
  },
  {
    id: "lkg",
    name: "LKG",
    age: "3 – 4 years",
    line: "Phonics, early number sense and projects that run across a whole week.",
    emblem: "bunny",
    tint: "bg-butter",
  },
  {
    id: "ukg",
    name: "UKG",
    age: "4 – 6 years",
    line: "Reading, writing and the confidence to walk into big school unbothered.",
    emblem: "blocks",
    tint: "bg-accent",
  },
  {
    id: "daycare",
    name: "Daycare",
    age: "6 months – 6 years",
    line: "Extended hours with homework help, hot meals and quiet time until pickup.",
    emblem: "kite",
    tint: "bg-cream-deep",
  },
];
