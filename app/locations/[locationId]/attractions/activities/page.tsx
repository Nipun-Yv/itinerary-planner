"use client";

import React, { useState, useEffect } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import axios from "axios";
import {
  ArrowLeft,
  ArrowRight,
  CalendarDays,
  Clock3,
  Loader2,
  Sparkles,
  WalletCards,
} from "lucide-react";
import DraggableTextarea from "@/components/DraggableTextArea";
import { Activity, Attraction } from "@prisma/client";
import ActivityCard from "@/components/ActivityCard";
import ActivityMap from "@/components/ActivityMap";
import SiteHeader from "@/components/SiteHeader";
import { getCategoryIcon } from "@/lib/categoryIcons";

export default function ActivitiesPage({ params }: { params: any }) {
  const [activities, setActivities] = useState<Activity[]>([]);
  const [attractions, setAttractions] = useState<Attraction[]>([]);
  const [selectedActivities, setSelectedActivities] = useState<Activity[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeTabs, setActiveTabs] = useState<string[]>([]);
  const router = useRouter();
  const searchParams = useSearchParams();
  const attractionIds = searchParams.get("attractions")?.split(",") || [];

  useEffect(() => {
    if (attractionIds.length > 0) {
      fetchData();
    }
  }, []);

  const fetchData = async () => {
    try {
      const attractionsData = await Promise.all(
        attractionIds.map(async (id) => {
          const response = await fetch(`/api/attractions/${id}`);
          return response.json();
        })
      );

      const activitiesData = await Promise.all(
        attractionIds.map(async (id) => {
          const response = await fetch(`/api/attractions/${id}/activities`);
          const data = await response.json();
          return data.map((activity: Activity) => ({
            ...activity,
            attractionId: id,
          }));
        })
      );

      setAttractions(attractionsData);
      setActivities(activitiesData.flat());
    } catch (error) {
      console.error("Failed to fetch data:", error);
    } finally {
      setLoading(false);
    }
  };

  const toggleActivity = (activity: Activity) => {
    setSelectedActivities((prev) => {
      const isSelected = prev.find((a) => a.id === activity.id);
      if (isSelected) {
        return prev.filter((a) => a.id !== activity.id);
      }
      return [...prev, activity];
    });
  };

  const toggleTab = (category: string) => {
    setActiveTabs((prev) =>
      prev.includes(category)
        ? prev.filter((c) => c !== category)
        : [...prev, category]
    );
  };

  const toggleAll = () => setActiveTabs([]);

  const getTotalCost = () =>
    selectedActivities.reduce((total, activity) => total + (activity.price || 0), 0);

  const formatCurrency = (amount: number) =>
    new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(amount);

  const formatDuration = (minutes: number) => {
    if (minutes < 60) return `${minutes}m`;
    const hours = Math.floor(minutes / 60);
    const mins = minutes % 60;
    return mins > 0 ? `${hours}h ${mins}m` : `${hours}h`;
  };

  const getFilteredActivities = () => {
    if (activeTabs.length === 0) return activities;
    return activities.filter((activity) =>
      activeTabs.includes(activity.category.toLowerCase())
    );
  };

  const getUniqueCategories = () =>
    [...new Set(activities.map((a) => a.category.toLowerCase()))].sort();

  const proceedToAI = async () => {
    try {
      if (selectedActivities.length === 0) {
        alert("Please select at least one activity");
        return;
      }

      const activityIds = selectedActivities.map((a) => a.id);
      const springApiBaseUrl = process.env.NEXT_PUBLIC_SPRING_API_URL;
      const { data: user } = await axios.get("/api/user");
      if (!user) {
        router.push("/auth");
        return;
      }
      await axios.post(`${springApiBaseUrl}/activities`, {
        selectedActivities: activityIds,
        userId: user.id,
        locationId: (attractions[0] as any)?.location?.id,
      });
      router.push("/itinerary");
    } catch (err: any) {
      console.error(err.message);
    }
  };

  if (loading) {
    return (
      <div className="page-shell flex min-h-screen items-center justify-center">
        <div className="text-center">
          <Loader2 className="mx-auto mb-4 size-9 animate-spin text-[#222222]" aria-hidden="true" />
          <p className="text-sm font-medium text-[#6a6a6a]">Loading activities...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="page-shell pb-32">
      <SiteHeader />

      <div className="border-b border-[#dddddd] bg-white">
        <div className="page-container py-8">
          <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <span className="eyebrow">Step 3 of 3</span>
              <h1 className="mt-2 text-3xl font-semibold tracking-tight text-[#222222] sm:text-4xl">
                Choose your activities
              </h1>
              <p className="mt-2 text-[#6a6a6a]">
                Filter by category or describe your trip to find the right experiences.
              </p>
              <div className="mt-5 flex flex-wrap items-center gap-3">
                <label
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[#222222]"
                  htmlFor="itinerary-date"
                >
                  <CalendarDays className="size-4" aria-hidden="true" />
                  Select date
                </label>
                <input
                  type="date"
                  id="itinerary-date"
                  className="rounded-lg border border-[#dddddd] bg-white px-3 py-2 text-sm text-[#222222] outline-none focus:border-[#222222] focus:ring-1 focus:ring-[#222222]"
                />
              </div>
            </div>
            <Link
              href={`/locations/${params.locationId}/attractions`}
              className="secondary-button inline-flex items-center gap-2 self-start"
            >
              <ArrowLeft className="size-4" aria-hidden="true" />
              Back to attractions
            </Link>
          </div>

          <div className="mt-6 flex flex-wrap gap-2">
            {attractions.map((attraction) => (
              <span key={attraction.id} className="filter-chip capitalize">
                {attraction.name}
              </span>
            ))}
          </div>
        </div>
      </div>

      <div className="border-b border-[#dddddd] bg-[#f7f7f7]">
        <div className="page-container overflow-x-auto py-4">
          <div className="flex min-w-max gap-2">
            <button
              type="button"
              onClick={toggleAll}
              className={`filter-chip ${activeTabs.length === 0 ? "border-[#222222] bg-[#222222] text-white" : ""}`}
            >
              All activities ({activities.length})
            </button>
            {getUniqueCategories().map((category) => {
              const count = activities.filter(
                (a) => a.category.toLowerCase() === category
              ).length;
              const CategoryIcon = getCategoryIcon(category);
              const selected = activeTabs.includes(category);
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => toggleTab(category)}
                  className={`filter-chip capitalize ${selected ? "border-[#222222] bg-[#222222] text-white" : ""}`}
                >
                  <CategoryIcon className="size-4" aria-hidden="true" />
                  {category} ({count})
                </button>
              );
            })}
          </div>
        </div>
      </div>

      <div className="page-container relative py-8">
        <DraggableTextarea setActiveTabs={setActiveTabs} />

        {getFilteredActivities().length === 0 ? (
          <div className="surface py-16 text-center">
            <Sparkles className="mx-auto size-10 text-[#6a6a6a]" aria-hidden="true" />
            <h2 className="mt-4 text-2xl font-semibold text-[#222222]">No activities found</h2>
            <p className="mt-2 text-[#6a6a6a]">
              Try different filters or choose another set of attractions.
            </p>
          </div>
        ) : (
          <div className="grid gap-6 xl:grid-cols-[360px_minmax(0,1fr)]">
            <div className="surface sticky top-24 h-[520px] overflow-hidden p-3">
              <ActivityMap
                activities={getFilteredActivities().map((activity) => {
                  const attraction = attractions.find(
                    (a) => a.id === activity.attractionId
                  );
                  return {
                    ...activity,
                    attractionImageUrl: attraction?.imageUrl,
                    attractionName: attraction?.name,
                  };
                })}
              />
            </div>
            <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
              {getFilteredActivities().map((activity) => {
                const isSelected = Boolean(
                  selectedActivities.find((a) => a.id === activity.id)
                );
                const attraction = attractions.find(
                  (a) => a.id === activity.attractionId
                );
                return (
                  <ActivityCard
                    key={activity.id}
                    toggleActivity={toggleActivity}
                    attraction={attraction as Attraction}
                    isSelected={isSelected}
                    activity={activity}
                  />
                );
              })}
            </div>
          </div>
        )}
      </div>

      {selectedActivities.length > 0 && (
        <div className="fixed inset-x-0 bottom-0 z-20 border-t border-[#dddddd] bg-white/95 shadow-[0_-4px_18px_rgba(0,0,0,0.06)] backdrop-blur">
          <div className="page-container flex flex-col gap-4 py-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="font-semibold text-[#222222]">
                {selectedActivities.length} activit
                {selectedActivities.length !== 1 ? "ies" : "y"} selected
              </p>
              <div className="mt-1 flex flex-wrap items-center gap-4 text-sm text-[#6a6a6a]">
                <span className="inline-flex items-center gap-1.5">
                  <Clock3 className="size-4" aria-hidden="true" />
                  {formatDuration(
                    selectedActivities.reduce((sum, a) => sum + a.duration, 0)
                  )}
                </span>
                <span className="inline-flex items-center gap-1.5 font-semibold text-[#222222]">
                  <WalletCards className="size-4" aria-hidden="true" />
                  {formatCurrency(getTotalCost())}
                </span>
              </div>
            </div>
            <button type="button" onClick={proceedToAI} className="primary-button shrink-0">
              Generate itinerary
              <ArrowRight className="size-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
