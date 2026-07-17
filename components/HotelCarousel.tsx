import { Hotel } from "@/types/Hotel";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { HotelCard } from "./HotelCard";

export const HotelCarousel = ({ hotels }: { hotels: Hotel[] }) => {
  if (!hotels.length) return null;

  return (
    <div>
      <div className="mb-5 flex items-end justify-between gap-4">
        <div>
          <p className="eyebrow mb-1">Along your route</p>
          <h2 className="text-2xl font-semibold tracking-tight text-gray-950">
            Stays picked for your trip
          </h2>
        </div>
        <div className="flex space-x-2">
          <button className="rounded-full border border-gray-300 bg-white p-2 text-gray-800 transition hover:border-gray-950" aria-label="Previous stays">
            <ChevronLeft className="w-5 h-5" />
          </button>
          <button className="rounded-full border border-gray-300 bg-white p-2 text-gray-800 transition hover:border-gray-950" aria-label="Next stays">
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      </div>

      <div className="-mx-4 flex snap-x gap-5 overflow-x-auto px-4 pb-4">
        {hotels.map((hotel) => (
          <HotelCard key={hotel.id} hotel={hotel} />
        ))}
      </div>
    </div>
  );
};
