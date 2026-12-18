export interface Room {
  id: number;
  name: string;
  image: string;
  description: string;
  guests: number;
  price: number | null;
  pricePeriod?: string;
  bookingUrl: string;
}

export const rooms: Room[] = [
  {
    id: 1,
    name: "Duplex Black Room",
    image: "/images/rooms/deluxe.jpg",
    description:
      "Black themed two-floor room with one double bed, attached bathroom, balcony and swimming pool view. Suitable for solo, double or couple travelers.",
    guests: 2,
    price: 20000,
    pricePeriod: "October 2026 – January 2027",
    bookingUrl: "#contact",
  },
  {
    id: 2,
    name: "Duplex Twin Room",
    image: "/images/rooms/twin.jpg",
    description:
      "Two floor room with two single beds, attached bathroom, balcony and swimming pool view. Suitable for solo travellers or two people.",
    guests: 2,
    price: 16000,
    pricePeriod: "October 2026 – January 2027",
    bookingUrl: "#contact",
  },
  {
    id: 3,
    name: "Captain Suite Family Room",
    image: "/images/rooms/family.jpg",
    description:
      "Spacious family suite featuring two double beds, private bathroom, air conditioning, and comfortable accommodation for up to four adults.",
    guests: 4,
    price: 40000,
    pricePeriod: "October 2026 – January 2027",
    bookingUrl: "#contact",
  },
  {
    id: 4,
    name: "Courtyard Room",
    image: "/images/rooms/room-4.jpg",
    description:
      "Spacious ground floor room with attached bathroom and a private courtyard garden. Suitable for solo, double or couple travellers.",
    guests: 2,
    price: 30000,
    pricePeriod: "October 2026 – January 2027",
    bookingUrl: "#contact",
  },
  {
    id: 5,
    name: "Budget Twin Room (Non AC)",
    image: "/images/rooms/room-5.jpg",
    description:
      "Room with two single beds, attached bathroom, balcony. Cool air conditioning is not included in this room. Suitable for solo travellers or two people or enjoy the natural tropical breeze.",
    guests: 2,
    price: 10000,
    pricePeriod: "October 2026 – January 2027",
    bookingUrl: "#contact",
  },
  {
    id: 6,
    name: "Duplex Blue Room",
    image: "/images/rooms/room-6.jpg",
    description:
      "Blue themed two floor room with one double bed, attached bathroom, balcony and swimming pool view. Suitable for solo, double or couple travelers.",
    guests: 2,
    price: 20000,
    pricePeriod: "October 2026 – January 2027",
    bookingUrl: "#contact",
  },
  {
    id: 7,
    name: "Budget Connecting Room (Non AC)",
    image: "/images/rooms/room-7.jpg",
    description:
      "Two double rooms interconnected with a door lockable from both sides. Each rooms has an attached toilet. Cool air conditioning is not included in these rooms. Suitable for group or family travellers that enjoy the natural tropical breeze.",
    guests: 4,
    price: 20000,
    pricePeriod: "October 2026 – January 2027",
    bookingUrl: "#contact",
  },
];