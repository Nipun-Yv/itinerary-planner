"use client";

import TripCalendar from "@/components/TripCalendar";
import { useEffect, useState } from "react";
import { Activity } from "@/types/Activity";
import axios from "axios";
import { redirect } from "next/navigation";
import { CalendarDays, Loader2 } from "lucide-react";
import RouteMap from "@/components/RouteMap";
import { HotelCarousel } from "@/components/HotelCarousel";
import { useHotelContext } from "@/contexts/HotelContext";
import { useAutoScroll } from "@/hooks/useAutoScroll";
import ItineraryLoadingBar from "@/components/ItineraryLoadingBar";
import ActivityNameList from "@/components/ActivityNameList";
import SiteHeader from "@/components/SiteHeader";

const ItineraryPage = () => {
  const [selectedActivities, setSelectedActivities] = useState<Activity[]>([]);
  const { hotels } = useHotelContext();
  const carouselRef = useAutoScroll(hotels);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [locationName, setLocationName] = useState<string | null>(null);

  useEffect(() => {
    async function getActivities() {
      try {
        const { data: user } = await axios.get("/api/user");
        if (!user) {
          redirect("/auth");
        }

        const springApiBaseUrl = process.env.NEXT_PUBLIC_SPRING_API_URL;
        const response = await axios.get(
          `${springApiBaseUrl}/activities?userId=${user.id}`
        );

        const fetchedActivities = response.data.data;
        setSelectedActivities(fetchedActivities);

        if (fetchedActivities.length > 0) {
          const locationRes = await axios.get(
            `/api/location-from-activity?activityId=${fetchedActivities[0].id}`
          );
          setLocationName(locationRes.data.location || "Unknown");
        }
      } catch (err: any) {
        console.log(err.message);
      } finally {
        setIsLoading(false);
      }
    }

    getActivities();
  }, []);

  if (isLoading) {
    return (
      <div className="page-shell flex min-h-screen items-center justify-center">
        <div className="surface flex items-center gap-3 px-5 py-4 text-sm font-medium text-gray-700">
          <Loader2 className="h-5 w-5 animate-spin text-rose-500" />
          <span>Loading your itinerary…</span>
        </div>
      </div>
    );
  }

  return (
    <div className="page-shell min-h-screen">
      <SiteHeader />
      <main className="py-8 sm:py-12">
        <div className="page-container">
        <header className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="eyebrow mb-2">Your journey</p>
            <h1 className="text-3xl font-semibold tracking-tight text-gray-950 sm:text-4xl">
              Trip itinerary
            </h1>
            <p className="mt-2 max-w-2xl text-gray-600">
              Your schedule, route, and nearby stays in one place.
            </p>
          </div>
          <div className="filter-chip flex w-fit items-center gap-2">
            <CalendarDays className="h-4 w-4 text-rose-500" />
            Live itinerary
          </div>
        </header>

        <section className="mb-6 grid gap-4 lg:grid-cols-[1.2fr_0.8fr]">
          <ItineraryLoadingBar count={selectedActivities.length} />
          <ActivityNameList
            locationName={locationName}
            selectedActivities={selectedActivities}
          />
        </section>

        <section className="grid items-start gap-6 xl:grid-cols-[minmax(0,1fr)_360px]">
          <TripCalendar />
          <RouteMap />
        </section>

        <section ref={carouselRef} className="mt-10">
          <HotelCarousel hotels={hotels} />
        </section>
        </div>
      </main>
    </div>
  );
};

export default ItineraryPage;
