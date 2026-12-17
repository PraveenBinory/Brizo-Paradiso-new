export interface GalleryImage {
  id: number;
  title: string;
  image: string;
  alt: string;
}

export const galleryImages: GalleryImage[] = [
  {
    id: 1,
    title: "Brizo Paradiso Hotel",
    image: "/images/gallery/hotel.jpg",
    alt: "Brizo Paradiso boutique hotel",
  },
  {
    id: 2,
    title: "Swimming Pool",
    image: "/images/gallery/pool.jpg",
    alt: "Swimming pool at Brizo Paradiso Hotel",
  },
  {
    id: 3,
    title: "Our Rooms",
    image: "/images/gallery/room.jpg",
    alt: "Guest accommodation at Brizo Paradiso Hotel",
  },
  {
    id: 4,
    title: "Restaurant & Dining",
    image: "/images/gallery/restaurant.jpg",
    alt: "Restaurant at Brizo Paradiso Hotel",
  },
  {
    id: 5,
    title: "Polhena Beach",
    image: "/images/gallery/beach.jpg",
    alt: "Polhena Beach in Matara, Sri Lanka",
  },
];