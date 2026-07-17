"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowLeft, ArrowRight, MapPin, Plane, Sparkles } from "lucide-react";

export default function PlanPage() {
  const router = useRouter();
  const handleContinue = () => router.push("/locations");

  return (
    <div className="page-shell bg-[#f7f7f7]">
      <header className="border-b border-[#dddddd] bg-white">
        <div className="page-container flex h-20 items-center justify-between">
          <Link href="/dashboard" className="flex items-center gap-2 font-bold text-primary">
            <span className="grid size-9 place-items-center rounded-full bg-primary text-white">
              <Plane className="size-5" aria-hidden="true" />
            </span>
            <span className="hidden sm:inline">TripPlanner</span>
          </Link>
          <div className="flex items-center gap-3">
            <span className="hidden text-sm text-[#6a6a6a] sm:inline">Create a trip</span>
            <span className="h-1.5 w-20 overflow-hidden rounded-full bg-[#dddddd]">
              <span className="block h-full w-1/3 rounded-full bg-primary" />
            </span>
          </div>
        </div>
      </header>

      <main className="page-container flex min-h-[calc(100vh-5rem)] items-center py-10 sm:py-16">
        <div className="mx-auto w-full max-w-5xl">
          <div className="grid overflow-hidden rounded-3xl border border-[#dddddd] bg-white shadow-[0_2px_20px_rgba(0,0,0,0.07)] lg:grid-cols-[0.8fr_1.2fr]">
            <div className="relative min-h-64 overflow-hidden bg-[#222222] p-8 text-white sm:p-10 lg:min-h-[520px]">
              <div className="absolute -left-20 -top-20 size-72 rounded-full bg-primary/30 blur-3xl" />
              <div className="relative flex h-full flex-col justify-between">
                <span className="grid size-12 place-items-center rounded-2xl bg-white/10">
                  <MapPin className="size-6 text-primary" aria-hidden="true" />
                </span>
                <div className="mt-20 lg:mt-0">
                  <p className="text-sm font-semibold uppercase tracking-[0.16em] text-white/55">Step one</p>
                  <h1 className="mt-3 text-3xl font-semibold leading-tight sm:text-4xl">
                    Start with somewhere you cannot stop thinking about.
                  </h1>
                </div>
              </div>
            </div>

            <div className="flex flex-col justify-center p-7 sm:p-12">
              <Sparkles className="size-7 text-primary" aria-hidden="true" />
              <p className="eyebrow mt-8">Plan your adventure</p>
              <h2 className="mt-3 text-3xl font-semibold sm:text-4xl">Choose your destination.</h2>
              <p className="mt-5 text-lg leading-8 text-[#6a6a6a]">
                Explore places and select the destination that will anchor your itinerary.
              </p>
              <div className="mt-8 rounded-2xl bg-[#f7f7f7] p-5">
                <p className="text-sm font-semibold">What comes next</p>
                <p className="mt-2 text-sm leading-6 text-[#6a6a6a]">
                  Select attractions, refine activities, and generate your day-by-day plan.
                </p>
              </div>
              <button onClick={handleContinue} className="primary-button mt-8 w-full sm:w-fit">
                Choose a location
                <ArrowRight className="size-4" aria-hidden="true" />
              </button>
            </div>
          </div>

          <div className="mt-6 flex items-center justify-between">
            <button
              onClick={() => router.push("/")}
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#6a6a6a] hover:text-[#222222]"
            >
              <ArrowLeft className="size-4" aria-hidden="true" />
              Back to dashboard
            </button>
            <span className="text-xs font-semibold text-[#6a6a6a]">1 of 3</span>
          </div>
        </div>
      </main>
    </div>
  );
}
