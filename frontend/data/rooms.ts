export interface Room {
  id: number;
  name: string;
  badge: string;
  image: string;
  description: string;
  area: number;
  bathrooms: number;
  beds: string;
  guests: number;
  price: number | null;
  bookingUrl: string;
}

export const rooms: Room[] = [
  {
    id: 1,
    name: "Deluxe Room",
    badge: "Comfortable Stay",
    image: "/images/rooms/deluxe.jpg",
    description:
      "Enjoy a peaceful and comfortable stay with a relaxing tropical atmosphere.",
    area: 28,
    bathrooms: 1,
    beds: "1 King Bed",
    guests: 2,
    price: 150,
    bookingUrl: "#contact",
  },
  {
    id: 2,
    name: "Twin Room",
    badge: "Ideal for Friends",
    image: "/images/rooms/twin.jpg",
    description:
      "A welcoming space designed for a relaxing getaway with friends.",
    area: 30,
    bathrooms: 1,
    beds: "2 Single Beds",
    guests: 2,
    price: 80,
    bookingUrl: "#contact",
  },
  {
    id: 3,
    name: "Family Room",
    badge: "For Families",
    image: "/images/rooms/family.jpg",
    description:
      "A spacious retreat offering comfort and convenience for the whole family.",
    area: 40,
    bathrooms: 1,
    beds: "2 Beds",
    guests: 4,
    price: 120,
    bookingUrl: "#contact",
  },
  {
  id: 4,
  name: "Room 4",
  badge: "Relaxing Stay",
  image: "/images/rooms/room-4.jpg",
  description:
    "A comfortable space designed for a peaceful coastal getaway.",
  area: 28,
  bathrooms: 1,
  beds: "1 Double Bed",
  guests: 2,
  price: null,
  bookingUrl: "#contact",
},
{
  id: 5,
  name: "Room 5",
  badge: "Cozy Retreat",
  image: "/images/rooms/room-5.jpg",
  description:
    "Enjoy a relaxing stay with comfort and local charm.",
  area: 30,
  bathrooms: 1,
  beds: "1 Double Bed",
  guests: 2,
  price: null,
  bookingUrl: "#contact",
},
{
  id: 6,
  name: "Room 6",
  badge: "Premium Stay",
  image: "/images/rooms/room-6.jpg",
  description:
    "A welcoming retreat for a memorable holiday.",
  area: 32,
  bathrooms: 1,
  beds: "1 King Bed",
  guests: 2,
  price: null,
  bookingUrl: "#contact",
},
{
  id: 7,
  name: "Room 7",
  badge: "Comfortable Escape",
  image: "/images/rooms/room-7.jpg",
  description:
    "Unwind in a comfortable setting after exploring the southern coast.",
  area: 30,
  bathrooms: 1,
  beds: "1 Double Bed",
  guests: 2,
  price: null,
  bookingUrl: "#contact",
},
];