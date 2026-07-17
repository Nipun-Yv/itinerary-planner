import Link from "next/link";
import {
  ArrowRight,
  Bot,
  CalendarDays,
  Hotel,
  MapPinned,
  Search,
  Sparkles,
  Wallet,
} from "lucide-react";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import { prisma } from "@/lib/prisma";

const highlights = [
  {
    icon: Bot,
    title: "AI-powered planning",
    description: "Describe your trip and get activity categories tailored to your style.",
  },
  {
    icon: MapPinned,
    title: "Dynamic itineraries",
    description: "Watch your schedule build in real time with routes and nearby stays.",
  },
  {
    icon: Wallet,
    title: "Budget-aware choices",
    description: "Compare activity costs and build a trip that fits your spend.",
  },
  {
    icon: Hotel,
    title: "Smart stay matching",
    description: "Find hotels along your route once your day plan comes together.",
  },
];

export default async function HomePage() {
  const destinations = await prisma.location.findMany({
    where: { isActive: true },
    orderBy: { name: "asc" },
    take: 4,
    select: {
      id: true,
      name: true,
      state: true,
      description: true,
      imageUrl: true,
    },
  });

  return (
    <div className="page-shell">
      <SiteHeader />

      <main>
        <section className="page-container pb-16 pt-10 md:pb-24 md:pt-16">
          <div className="mx-auto max-w-4xl text-center">
            <p className="eyebrow">Plan with confidence</p>
            <h1 className="mt-4 text-5xl font-semibold tracking-tight text-[#222222] md:text-7xl">
              Find your next trip,
              <span className="block text-primary">beautifully planned.</span>
            </h1>
            <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-[#6a6a6a]">
              Discover destinations, choose activities, and let AI shape a clean day-by-day itinerary with stays and routes in one place.
            </p>
          </div>

          <div className="mx-auto mt-10 max-w-4xl">
            <div className="surface flex flex-col gap-4 p-3 md:flex-row md:items-center md:rounded-full md:p-2">
              <div className="flex flex-1 items-center gap-3 rounded-2xl px-4 py-3 md:rounded-full">
                <Search className="size-5 text-[#6a6a6a]" aria-hidden="true" />
                <div className="text-left">
                  <p className="text-xs font-semibold uppercase tracking-wide text-[#6a6a6a]">Where</p>
                  <p className="text-sm font-medium text-[#222222]">Any destination in India</p>
                </div>
              </div>
              <div className="hidden h-8 w-px bg-[#dddddd] md:block" />
              <div className="flex flex-1 items-center gap-3 rounded-2xl px-4 py-3 md:rounded-full">
                <CalendarDays className="size-5 text-[#6a6a6a]" aria-hidden="true" />
                <div className="text-left">
                  <p className="text-xs font-semibold uppercase tracking-wide text-[#6a6a6a]">When</p>
                  <p className="text-sm font-medium text-[#222222]">Flexible dates</p>
                </div>
              </div>
              <Link href="/auth" className="primary-button w-full md:w-auto md:rounded-full md:px-8">
                Start planning
                <ArrowRight className="size-4" aria-hidden="true" />
              </Link>
            </div>
          </div>

          <div className="mt-10 flex flex-wrap justify-center gap-3">
            {highlights.map(({ icon: Icon, title }) => (
              <span key={title} className="filter-chip">
                <Icon className="size-4 text-primary" aria-hidden="true" />
                {title}
              </span>
            ))}
          </div>
        </section>

        <section className="bg-[#f7f7f7] py-16">
          <div className="page-container">
            <div className="mb-8 flex items-end justify-between gap-4">
              <div>
                <p className="eyebrow">Popular destinations</p>
                <h2 className="mt-2 text-3xl font-semibold text-[#222222]">Explore places worth visiting</h2>
              </div>
              <Link href="/locations" className="hidden text-sm font-semibold underline md:inline">
                Show all
              </Link>
            </div>
            <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
              {destinations.map((destination) => (
                <Link
                  key={destination.id}
                  href={`/locations/${destination.id}/attractions`}
                  className="group"
                >
                  <article className="overflow-hidden rounded-2xl bg-white">
                    <div
                      className="aspect-[4/3] bg-cover bg-center transition duration-300 group-hover:scale-[1.02]"
                      style={{
                        backgroundImage: destination.imageUrl
                          ? `url(${destination.imageUrl})`
                          : "linear-gradient(135deg, #f7f7f7, #dddddd)",
                      }}
                    />
                    <div className="px-1 py-4">
                      <h3 className="text-lg font-semibold text-[#222222]">{destination.name}</h3>
                      <p className="mt-1 line-clamp-1 text-sm text-[#6a6a6a]">
                        {destination.description || destination.state}
                      </p>
                    </div>
                  </article>
                </Link>
              ))}
            </div>
          </div>
        </section>

        <section className="page-container py-16">
          <div className="grid gap-6 lg:grid-cols-2">
            <div className="surface p-8">
              <Sparkles className="size-8 text-primary" aria-hidden="true" />
              <h2 className="mt-4 text-3xl font-semibold text-[#222222]">Everything in one calm workspace</h2>
              <p className="mt-4 text-[#6a6a6a] leading-7">
                Skip the tab chaos. Choose attractions, filter activities, generate an itinerary, and review nearby stays without leaving the app.
              </p>
              <Link href="/about" className="mt-6 inline-flex items-center gap-2 text-sm font-semibold underline">
                Learn how it works
                <ArrowRight className="size-4" aria-hidden="true" />
              </Link>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              {highlights.map(({ icon: Icon, title, description }) => (
                <article key={title} className="rounded-2xl border border-[#dddddd] p-5">
                  <Icon className="size-5 text-primary" aria-hidden="true" />
                  <h3 className="mt-4 font-semibold text-[#222222]">{title}</h3>
                  <p className="mt-2 text-sm leading-6 text-[#6a6a6a]">{description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="border-y border-[#dddddd] bg-[#222222] py-16 text-white">
          <div className="page-container text-center">
            <h2 className="text-4xl font-semibold">Ready to plan your next escape?</h2>
            <p className="mx-auto mt-4 max-w-2xl text-white/70">
              Create an account, pick a destination, and let TripPlanner turn your preferences into a polished itinerary.
            </p>
            <div className="mt-8 flex flex-col justify-center gap-4 sm:flex-row">
              <Link href="/auth" className="primary-button bg-white text-[#222222] hover:bg-[#f7f7f7]">
                Get started
              </Link>
              <Link
                href="/hotels"
                className="inline-flex min-h-12 items-center justify-center rounded-xl border border-white bg-transparent px-6 font-semibold text-white transition hover:bg-white/10"
              >
                Browse stays
              </Link>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
