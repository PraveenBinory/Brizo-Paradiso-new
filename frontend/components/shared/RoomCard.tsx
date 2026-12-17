import Image from "next/image";
import {
  Ruler,
  Bath,
  BedDouble,
  Users,
} from "lucide-react";

import CtaLink from "@/components/shared/CtaLink";
import { headingFont } from "@/lib/fonts";
import type { Room } from "@/data/rooms";

interface RoomCardProps {
  room: Room;
}

export default function RoomCard({ room }: RoomCardProps) {
  const features = [
    {
      icon: Ruler,
      label: `${room.area} m²`,
    },
    {
      icon: Bath,
      label: `${room.bathrooms} Bathroom${
        room.bathrooms > 1 ? "s" : ""
      }`,
    },
    {
      icon: BedDouble,
      label: room.beds,
    },
    {
      icon: Users,
      label: `${room.guests} Guests`,
    },
  ];

  return (
    <article
      className="
        flex h-full flex-col rounded-3xl
        bg-white p-4
        transition-shadow duration-300
        hover:shadow-lg
      "
    >
      {/* Room image */}
      <div
        className="
          group relative aspect-square
          overflow-hidden rounded-2xl
        "
      >
        <Image
          src={room.image}
          alt={room.name}
          fill
          sizes="
            (min-width: 1024px) 33vw,
            (min-width: 768px) 50vw,
            100vw
          "
          className="
            object-cover
            transition-transform duration-500
            group-hover:scale-105
          "
        />

        {/* Room category badge */}
        <span
          className="
            absolute left-4 top-4
            rounded-full bg-white
            px-4 py-2 text-xs font-semibold
            uppercase tracking-widest
            text-neutral-950
          "
        >
          {room.badge}
        </span>
      </div>

      {/* Room information */}
      <div className="flex flex-1 flex-col px-2 pb-3 pt-6">

        {/* Room name */}
        <h3
          className={`
            ${headingFont.className}
            text-3xl text-neutral-950
            lg:text-4xl
          `}
        >
          {room.name}
        </h3>

        {/* Room description */}
        <p
          className="
            mt-4 text-base leading-relaxed
            text-neutral-600 md:text-lg
          "
        >
          {room.description}
        </p>

        {/* Room facilities */}
        <div className="mt-5 flex flex-wrap gap-x-5 gap-y-3">
          {features.map(({ icon: Icon, label }) => (
            <div
              key={label}
              className="flex items-center gap-2"
            >
              <Icon className="size-4 shrink-0 text-brand" />

              <span
                className="
                  text-xs font-semibold uppercase
                  tracking-wider text-neutral-600
                "
              >
                {label}
              </span>
            </div>
          ))}
        </div>

        {/* Keep the price and button aligned */}
        <div className="mt-auto pt-6">

          {/* Divider */}
          <div className="border-t border-neutral-200" />

          {/* Price and booking button */}
          <div
            className="
              mt-5 flex flex-wrap items-center
              justify-between gap-3
            "
          >
            {room.price !== null ? (
              <div className="flex items-baseline gap-2">
                <span
                  className={`
                    ${headingFont.className}
                    text-4xl text-neutral-950
                  `}
                >
                  ${room.price}
                </span>

                <span
                  className="
                    text-xs font-medium uppercase
                    tracking-wider text-neutral-500
                  "
                >
                  / Night
                </span>
              </div>
            ) : (
              <span className="text-sm text-neutral-600">
                Price on request
              </span>
            )}

           <CtaLink
                href={room.bookingUrl}
                showIcon={false}
                className="
                    h-9 min-w-0 px-5
                    text-[13px] font-medium
                    uppercase tracking-[0.06em]
                "
                >
                Book Now
                </CtaLink>
          </div>
        </div>
      </div>
    </article>
  );
}