export interface Review {
  id: number;
  name: string;
  guestType: string;
  comment: string;
  rating: number;
}

export const reviews: Review[] = [
  {
    id: 1,
    name: "Guest Name 1",
    guestType: "Sample Review",
    comment:
      "Your first verified guest review will appear here.",
    rating: 5,
  },
  {
    id: 2,
    name: "Guest Name 2",
    guestType: "Sample Review",
    comment:
      "Your second verified guest review will appear here.",
    rating: 5,
  },
  {
    id: 3,
    name: "Guest Name 3",
    guestType: "Sample Review",
    comment:
      "Your third verified guest review will appear here.",
    rating: 5,
  },
];