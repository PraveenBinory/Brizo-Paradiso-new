import Image from "next/image";
import { Users } from "lucide-react";

import CtaLink from "@/components/shared/CtaLink";
import { headingFont, bodyFont } from "@/lib/fonts";
import type { Room } from "@/data/rooms";

interface RoomCardProps {
  room: Room;
}

export default function RoomCard({ room }: RoomCardProps) {
  return (
    <article
      className={`
        ${bodyFont.className}
        flex h-full flex-col rounded-3xl
        bg-white p-4 not-italic
        transition-shadow duration-300
        hover:shadow-lg
      `}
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
      </div>

      {/* Room information */}
      <div className="flex flex-1 flex-col px-2 pb-3 pt-6">

        {/* Room name - EB Garamond */}
        <h3
          className={`
            ${headingFont.className}
            text-3xl font-normal not-italic
            text-neutral-950
            lg:text-4xl
          `}
        >
          {room.name}
        </h3>

        {/* Room description - DM Sans */}
        <p
          className="
            mt-4 text-base font-normal
            leading-relaxed text-neutral-600
            md:text-lg
          "
        >
          {room.description}
        </p>

        {/* Guest capacity */}
        <div className="mt-5 flex items-center gap-2">

          <Users
            aria-hidden="true"
            className="size-5 shrink-0 text-brand"
            strokeWidth={1.5}
          />

          <span
            className="
              text-base font-medium
              text-neutral-700
            "
          >
            {room.guests} {room.guests === 1 ? "Guest" : "Guests"}
          </span>

        </div>

        {/* Price and booking button */}
        <div className="mt-auto pt-6">

          {/* Divider */}
          <div className="border-t border-neutral-200" />

          <div
            className="
              mt-5 flex flex-wrap items-center
              justify-between gap-3
            "
          >
           {room.price !== null ? (
  <div>

        {/* Room price */}
        <div className="flex flex-wrap items-baseline gap-2">

          <span
            className="
              text-2xl font-medium
              tabular-nums text-neutral-950
            "
          >
            {room.price.toLocaleString("en-LK")} LKR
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

        {/* Seasonal pricing period */}
        {room.pricePeriod && (
          <p className="mt-2 text-xs font-normal text-neutral-600">
            {room.pricePeriod}
          </p>
        )}

        </div>
      ) : (
        <span className="text-sm text-neutral-600">
          Price on request
        </span>
      )}

            {/* Book Now button */}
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