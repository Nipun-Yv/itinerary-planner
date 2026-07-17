import Link from "next/link";
import { ArrowRight, CalendarDays, Hotel, Map, Route, Sparkles, Target, WalletCards } from "lucide-react";
import SiteFooter from "@/components/SiteFooter";
import SiteHeader from "@/components/SiteHeader";

const steps = [
  [Sparkles, "Share your travel style", "Tell us where you want to go, what you enjoy, and the budget you want to keep."],
  [CalendarDays, "See your days take shape", "Your ideas become a practical itinerary organized around time, distance, and pace."],
  [Hotel, "Find the right stay", "Explore accommodations that make sense for the places already on your route."],
];

const features = [
  [Map, "Interactive maps", "See each stop in context and understand how your days connect."],
  [Route, "Practical routes", "Spend less time in transit with activities grouped thoughtfully."],
  [WalletCards, "Budget awareness", "Compare choices and keep the trip within your comfort zone."],
  [Sparkles, "Personal recommendations", "Discover options shaped by your interests, not a generic checklist."],
];

export default function AboutPage() {
  return (
    <div className="page-shell">
      <SiteHeader />
      <main>
        <section className="page-container grid gap-10 py-16 lg:grid-cols-[1fr_.85fr] lg:items-center lg:py-24">
          <div>
            <p className="eyebrow">About TripPlanner</p>
            <h1 className="mt-4 text-4xl font-semibold tracking-[-.04em] sm:text-6xl">
              Planning should feel like part of the adventure.
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-[#6a6a6a]">
              We bring destinations, activities, routes, and stays into one calm workspace so you can spend less time coordinating and more time looking forward to your trip.
            </p>
          </div>
          <div className="relative min-h-80 overflow-hidden rounded-3xl bg-[#f7f7f7] p-8 sm:p-12">
            <div className="absolute -right-16 -top-16 size-64 rounded-full bg-primary/10" />
            <div className="relative flex min-h-64 flex-col justify-between">
              <span className="grid size-14 place-items-center rounded-2xl bg-primary text-white">
                <Target className="size-7" aria-hidden="true" />
              </span>
              <div>
                <p className="text-sm font-semibold text-primary">Our mission</p>
                <p className="mt-3 text-2xl font-semibold leading-snug">
                  Make thoughtful, personalized travel planning accessible to every kind of traveler.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="border-y border-[#dddddd] bg-[#f7f7f7] py-20">
          <div className="page-container">
            <p className="eyebrow">How it works</p>
            <h2 className="mt-3 text-3xl font-semibold sm:text-4xl">From an idea to a trip you can follow.</h2>
            <div className="mt-10 grid gap-5 md:grid-cols-3">
              {steps.map(([Icon, title, copy], index) => (
                <article key={title as string} className="surface p-7">
                  <div className="flex justify-between">
                    <Icon className="size-6 text-primary" aria-hidden="true" />
                    <span className="text-sm text-[#6a6a6a]">0{index + 1}</span>
                  </div>
                  <h3 className="mt-8 text-xl font-semibold">{title as string}</h3>
                  <p className="mt-3 text-sm leading-6 text-[#6a6a6a]">{copy as string}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="page-container grid gap-12 py-20 lg:grid-cols-[.75fr_1.25fr]">
          <div>
            <p className="eyebrow">Built differently</p>
            <h2 className="mt-3 text-3xl font-semibold">One connected view of your journey.</h2>
            <p className="mt-4 leading-7 text-[#6a6a6a]">
              Every activity, route, and stay remains part of the same thoughtful plan.
            </p>
          </div>
          <div className="grid gap-x-8 gap-y-10 sm:grid-cols-2">
            {features.map(([Icon, title, copy]) => (
              <article key={title as string} className="border-t border-[#dddddd] pt-6">
                <Icon className="size-5 text-primary" aria-hidden="true" />
                <h3 className="mt-4 font-semibold">{title as string}</h3>
                <p className="mt-2 text-sm leading-6 text-[#6a6a6a]">{copy as string}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="page-container pb-20">
          <div className="rounded-3xl bg-[#222222] px-6 py-14 text-center text-white">
            <h2 className="text-3xl font-semibold">Ready to make a trip your own?</h2>
            <p className="mx-auto mt-4 max-w-xl text-white/70">
              Start with a destination and build around what matters to you.
            </p>
            <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
              <Link href="/auth" className="primary-button">
                Start planning
                <ArrowRight className="size-4" aria-hidden="true" />
              </Link>
              <Link
                href="/contact"
                className="inline-flex min-h-12 items-center justify-center rounded-xl border border-white px-6 font-semibold hover:bg-white/10"
              >
                Get in touch
              </Link>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
