"use client";

import SiteHeader from "@/components/SiteHeader";
import {
  Building2,
  ChevronDown,
  IndianRupee,
  Loader2,
  MapPin,
  SlidersHorizontal,
  Star,
  UserRound,
  X,
} from "lucide-react";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

type Hotel = {
  id: number;
  name: string;
  price: number;
  star_rating: number;
  user_rating: string;
  description: string;
  address: string;
  room_description: string;
  room_image_url: string;
};

type Location = {
  id: string;
  name: string;
};

export default function HotelPage() {
  const [hotels, setHotels] = useState<Hotel[]>([]);
  const [locations, setLocations] = useState<Location[]>([]);
  const [selectedLocation, setSelectedLocation] = useState("");
  const [selectedStars, setSelectedStars] = useState<number[]>([]);
  const [priceRange, setPriceRange] = useState<[number, number]>([1000, 15000]);
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  useEffect(() => {
    const fetchLocations = async () => {
      try {
        const res = await fetch("/api/locations");
        setLocations(await res.json());
      } catch (err) {
        console.error("Error fetching locations", err);
      }
    };
    fetchLocations();
  }, []);

  useEffect(() => {
    const fetchHotels = async () => {
      setLoading(true);
      try {
        const params = new URLSearchParams();
        if (selectedLocation) params.append("locationId", selectedLocation);
        if (selectedStars.length > 0) params.append("stars", selectedStars.join(","));
        params.append("minPrice", String(priceRange[0]));
        params.append("maxPrice", String(priceRange[1]));

        const res = await fetch(`/api/hotels?${params.toString()}`);
        const data = await res.json();
        if (res.ok && Array.isArray(data)) {
          setHotels(data);
        } else {
          console.error("API Error:", data);
          setHotels([]);
        }
      } catch (err) {
        console.error("Error fetching hotels:", err);
        setHotels([]);
      } finally {
        setLoading(false);
      }
    };

    const timeoutId = setTimeout(fetchHotels, 300);
    return () => clearTimeout(timeoutId);
  }, [selectedLocation, selectedStars, priceRange]);

  const toggleStar = (star: number) => {
    setSelectedStars((prev) =>
      prev.includes(star) ? prev.filter((value) => value !== star) : [...prev, star]
    );
  };

  const clearFilters = () => {
    setSelectedLocation("");
    setSelectedStars([]);
    setPriceRange([1000, 15000]);
  };

  return (
    <div className="page-shell min-h-screen">
      <SiteHeader />
      <main className="py-8 sm:py-12">
        <div className="page-container">
        <header className="mb-10 max-w-3xl">
          <p className="eyebrow mb-3">Places to stay</p>
          <h1 className="text-4xl font-semibold tracking-tight text-gray-950 sm:text-5xl">
            Find a stay that feels just right
          </h1>
          <p className="mt-4 text-lg text-gray-600">
            Explore comfortable hotels near the places on your itinerary.
          </p>
        </header>

        <section className="surface mb-10 p-5 sm:p-7">
          <div className="mb-6 flex items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <SlidersHorizontal className="h-5 w-5 text-gray-900" />
              <h2 className="text-lg font-semibold text-gray-950">Filters</h2>
            </div>
            <button onClick={clearFilters} className="secondary-button flex items-center gap-2">
              <X className="h-4 w-4" />
              Clear
            </button>
          </div>

          <div className="grid gap-7 lg:grid-cols-3">
            <div>
              <label className="mb-3 flex items-center gap-2 text-sm font-medium text-gray-800">
                <MapPin className="h-4 w-4 text-rose-500" />
                Location
              </label>
              <div className="relative">
                <select
                  value={selectedLocation}
                  onChange={(event) => setSelectedLocation(event.target.value)}
                  className="h-12 w-full appearance-none rounded-xl border border-gray-300 bg-white px-4 pr-10 text-sm text-gray-800 outline-none transition focus:border-gray-900 focus:ring-2 focus:ring-gray-200"
                >
                  <option value="">All locations</option>
                  {locations.map((location) => (
                    <option key={location.id} value={location.id}>
                      {location.name}
                    </option>
                  ))}
                </select>
                <ChevronDown className="pointer-events-none absolute right-4 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-500" />
              </div>
            </div>

            <div>
              <label className="mb-3 flex items-center gap-2 text-sm font-medium text-gray-800">
                <Star className="h-4 w-4 text-rose-500" />
                Star rating
              </label>
              <div className="flex flex-wrap gap-2">
                {[3, 4, 5].map((star) => {
                  const selected = selectedStars.includes(star);
                  return (
                    <label
                      key={star}
                      className={`filter-chip cursor-pointer gap-2 ${
                        selected ? "border-gray-950 bg-gray-950 text-white" : ""
                      }`}
                    >
                      <input
                        type="checkbox"
                        checked={selected}
                        onChange={() => toggleStar(star)}
                        className="sr-only"
                      />
                      <Star className={`h-4 w-4 ${selected ? "fill-white" : "fill-rose-500 text-rose-500"}`} />
                      {star} stars
                    </label>
                  );
                })}
              </div>
            </div>

            <div>
              <label className="mb-3 flex items-center gap-2 text-sm font-medium text-gray-800">
                <IndianRupee className="h-4 w-4 text-rose-500" />
                Nightly price
              </label>
              <div className="space-y-3 rounded-xl bg-gray-50 p-4">
                <input
                  type="range"
                  min={1000}
                  max={20000}
                  step={500}
                  value={priceRange[0]}
                  onChange={(event) => {
                    const min = Math.min(parseInt(event.target.value), priceRange[1]);
                    setPriceRange([min, priceRange[1]]);
                  }}
                  className="accent-rose-500 w-full"
                  aria-label="Minimum nightly price"
                />
                <input
                  type="range"
                  min={1000}
                  max={20000}
                  step={500}
                  value={priceRange[1]}
                  onChange={(event) => {
                    const max = Math.max(parseInt(event.target.value), priceRange[0]);
                    setPriceRange([priceRange[0], max]);
                  }}
                  className="accent-rose-500 w-full"
                  aria-label="Maximum nightly price"
                />
                <div className="flex justify-between text-sm font-medium text-gray-800">
                  <span>₹{priceRange[0].toLocaleString()}</span>
                  <span>₹{priceRange[1].toLocaleString()}</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        <div className="mb-6 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="eyebrow mb-1">Search results</p>
            <h2 className="text-2xl font-semibold text-gray-950">
              {loading ? "Finding stays" : `${hotels.length} ${hotels.length === 1 ? "stay" : "stays"}`}
            </h2>
          </div>
          {!loading && hotels.length > 0 && (
            <p className="text-sm text-gray-500">Best matches for your filters</p>
          )}
        </div>

        <div className="grid gap-x-6 gap-y-10 md:grid-cols-2 lg:grid-cols-3">
          {loading ? (
            Array.from({ length: 6 }).map((_, index) => (
              <div key={index} className="animate-pulse">
                <div className="aspect-[4/3] rounded-2xl bg-gray-200" />
                <div className="mt-4 h-4 w-3/4 rounded bg-gray-200" />
                <div className="mt-2 h-3 w-1/2 rounded bg-gray-200" />
              </div>
            ))
          ) : hotels.length === 0 ? (
            <div className="surface col-span-full flex flex-col items-center px-6 py-16 text-center">
              <Building2 className="mb-4 h-10 w-10 text-gray-400" />
              <h3 className="text-xl font-semibold text-gray-900">No stays found</h3>
              <p className="mt-2 text-gray-500">Try widening your price range or clearing a filter.</p>
            </div>
          ) : (
            hotels.map((hotel) => (
              <article
                key={hotel.id}
                onClick={() => router.push(`/hotels/${hotel.id}`)}
                className="group cursor-pointer"
                tabIndex={0}
                onKeyDown={(event) => {
                  if (event.key === "Enter") router.push(`/hotels/${hotel.id}`);
                }}
              >
                <div className="aspect-[4/3] overflow-hidden rounded-2xl bg-gray-200">
                  <img
                    src={hotel.room_image_url}
                    alt={hotel.name}
                    className="h-full w-full object-cover transition duration-300 group-hover:scale-[1.03]"
                  />
                </div>
                <div className="mt-4">
                  <div className="flex items-start justify-between gap-3">
                    <h3 className="font-semibold text-gray-950">{hotel.name}</h3>
                    <span className="flex shrink-0 items-center gap-1 text-sm text-gray-800">
                      <Star className="h-4 w-4 fill-gray-950 text-gray-950" />
                      {hotel.user_rating}
                    </span>
                  </div>
                  <p className="mt-1 line-clamp-1 text-sm text-gray-500">{hotel.address}</p>
                  <div className="mt-2 flex items-center justify-between gap-3">
                    <p className="text-sm text-gray-950">
                      <span className="font-semibold">₹{hotel.price.toLocaleString()}</span> night
                    </p>
                    <span className="flex items-center gap-1 text-xs text-gray-500">
                      <UserRound className="h-3.5 w-3.5" />
                      Guest rated
                    </span>
                  </div>
                </div>
              </article>
            ))
          )}
        </div>

        {loading && (
          <div className="mt-8 flex items-center justify-center gap-2 text-sm text-gray-500">
            <Loader2 className="h-4 w-4 animate-spin text-rose-500" />
            Updating results
          </div>
        )}
        </div>
      </main>
    </div>
  );
}
