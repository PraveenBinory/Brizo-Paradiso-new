import RoomCard from "@/components/shared/RoomCard";
import { headingFont } from "@/lib/fonts";
import { rooms } from "@/data/rooms";

export default function RoomsSection() {
  return (
    <section
      id="rooms"
      aria-labelledby="rooms-heading"
      className="rooms-background px-6 py-20 md:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-7xl">

        {/* Section heading - EB Garamond */}
        <h2
          id="rooms-heading"
          className={`
            ${headingFont.className}
            mb-12 text-center
            text-5xl font-normal not-italic
            leading-[1.15] text-neutral-950
            md:text-6xl lg:text-7xl
          `}
        >
          Featured Rooms & Stays
        </h2>

        {/* Reusable room cards */}
        <div
          className="
            grid grid-cols-1 gap-6
            md:grid-cols-2
            lg:grid-cols-3
          "
        >
          {rooms.map((room) => (
            <RoomCard
              key={room.id}
              room={room}
            />
          ))}
        </div>

      </div>
    </section>
  );
}