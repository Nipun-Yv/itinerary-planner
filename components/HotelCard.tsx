import { Hotel } from "@/types/Hotel";
import { Star } from "lucide-react";
import Link from "next/link";

export const HotelCard = ({ hotel }: { hotel: Hotel }) => (
  <article className="mx-4 w-80 shrink-0 overflow-hidden rounded-2xl border border-[#dddddd] bg-white shadow-[0_2px_12px_rgba(0,0,0,0.06)] transition hover:shadow-md">
    <Link href={`/hotels/${hotel.id}`}>
      <div className="relative h-48 overflow-hidden bg-[#f7f7f7]">
        {hotel.hotel_image_urls && (
          <img
            src={hotel.hotel_image_urls.split(";")[0]}
            alt={hotel.name}
            className="h-full w-full object-cover"
          />
        )}
        <div className="absolute bottom-3 right-3 rounded-full bg-white px-3 py-1 text-xs font-semibold text-[#222222] shadow-sm">
          ₹{hotel.price.toLocaleString()} / night
        </div>
      </div>

      <div className="p-5">
        <div className="flex items-start justify-between gap-3">
          <h3 className="truncate text-lg font-semibold text-[#222222]">{hotel.name}</h3>
          <div className="flex shrink-0 items-center gap-1 rounded-full bg-[#f7f7f7] px-2 py-1 text-sm">
            <Star className="size-4 fill-current text-[#222222]" aria-hidden="true" />
            <span className="font-semibold text-[#222222]">{hotel.user_rating}</span>
          </div>
        </div>

        <div className="mt-2 flex">
          {[...Array(5)].map((_, i) => (
            <Star
              key={i}
              className={`size-4 ${i < hotel.star_rating ? "fill-[#222222] text-[#222222]" : "text-[#dddddd]"}`}
              aria-hidden="true"
            />
          ))}
        </div>

        {hotel.amenities_list && (
          <div className="mt-3 flex flex-wrap gap-1">
            {hotel.amenities_list.split(";").slice(0, 3).map((amenity, index) => (
              <span
                key={index}
                className="rounded-full bg-[#f7f7f7] px-2 py-1 text-xs font-medium text-[#6a6a6a]"
              >
                {amenity.trim()}
              </span>
            ))}
          </div>
        )}
      </div>
    </Link>
  </article>
);
