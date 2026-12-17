export interface Experience {
  id: string;
  title: string;
  image: string;
  href: string;
}

export const experiences: Experience[] = [
  {
    id: "beach",
    title: "Beach Escapes",
    image: "/images/experiences/beach.jpg",
    href: "/experiences#beach",
  },
  {
    id: "whale-watching",
    title: "Whale Watching in Mirissa",
    image: "/images/experiences/whale-watching.jpg",
    href: "/experiences#whale-watching",
  },
  {
    id: "southern-coast",
    title: "Explore the Southern Coast",
    image: "/images/experiences/southern-coast.jpg",
    href: "/experiences#southern-coast",
  },
];