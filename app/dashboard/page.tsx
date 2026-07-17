import Link from "next/link";
import { ArrowRight, CalendarDays, Clock3, Compass, MapPin, Plane, Sparkles } from "lucide-react";
import AuthButton from "@/components/AuthButton";
import { requireAuth } from "@/lib/auth";

export default async function Dashboard() {
  await requireAuth();

  const now = new Date();
  const currentTime = now.toLocaleTimeString("en-US", {
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
  });
  const currentDate = now.toLocaleDateString("en-US", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  });
  const hour = now.getHours();
  const greeting =
    hour < 12 ? "Good morning" : hour < 17 ? "Good afternoon" : hour < 21 ? "Good evening" : "Good night";

  const steps = [
    [MapPin, "Pick a destination"],
    [CalendarDays, "Build your itinerary"],
    [Plane, "Review routes and stays"],
  ] as const;

  return (
    <div className="page-shell bg-[#f7f7f7]">
      <header className="border-b border-[#dddddd] bg-white">
        <div className="page-container flex h-20 items-center justify-between">
          <Link href="/" className="flex items-center gap-2 font-bold text-primary">
            <span className="grid size-9 place-items-center rounded-full bg-primary text-white">
              <Plane className="size-5" aria-hidden="true" />
            </span>
            <span className="hidden sm:inline">TripPlanner</span>
          </Link>
          <nav className="flex items-center gap-2" aria-label="Dashboard navigation">
            <Link href="/locations" className="hidden rounded-full px-4 py-2 text-sm font-semibold hover:bg-[#f7f7f7] sm:block">
              Explore
            </Link>
            <Link href="/hotels" className="hidden rounded-full px-4 py-2 text-sm font-semibold hover:bg-[#f7f7f7] sm:block">
              Stays
            </Link>
            <div className="rounded-full border border-[#dddddd] px-4 py-2.5 shadow-sm">
              <AuthButton />
            </div>
          </nav>
        </div>
      </header>

      <main className="page-container py-10 sm:py-14">
        <section className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <div>
            <p className="eyebrow">Your travel workspace</p>
            <h1 className="mt-3 text-4xl font-semibold sm:text-5xl">{greeting}.</h1>
            <p className="mt-3 text-[#6a6a6a]">{currentDate}</p>
          </div>
          <div className="filter-chip w-fit">
            <Clock3 className="size-4 text-primary" aria-hidden="true" />
            {currentTime}
          </div>
        </section>

        <section className="mt-10 grid gap-6 lg:grid-cols-[1.4fr_0.6fr]">
          <div className="relative overflow-hidden rounded-3xl bg-[#222222] p-7 text-white sm:p-10">
            <div className="absolute -right-16 -top-20 size-72 rounded-full bg-primary/25 blur-2xl" />
            <div className="relative max-w-xl">
              <span className="grid size-12 place-items-center rounded-2xl bg-white/10">
                <Compass className="size-6 text-primary" aria-hidden="true" />
              </span>
              <p className="mt-10 text-sm font-semibold uppercase tracking-[0.16em] text-white/55">
                Create a new trip
              </p>
              <h2 className="mt-3 text-3xl font-semibold sm:text-4xl">Where would you like to go next?</h2>
              <p className="mt-4 leading-7 text-white/65">
                Choose a destination, tell us what you enjoy, and shape a day-by-day journey around your pace.
              </p>
              <Link href="/plan" className="primary-button mt-8">
                Begin your journey
                <ArrowRight className="size-4" aria-hidden="true" />
              </Link>
            </div>
          </div>

          <div className="surface flex flex-col p-7">
            <Sparkles className="size-6 text-primary" aria-hidden="true" />
            <h2 className="mt-6 text-xl font-semibold">A simple way to start</h2>
            <div className="mt-6 grid gap-5">
              {steps.map(([Icon, label], index) => (
                <div key={label} className="flex items-center gap-4">
                  <span className="grid size-9 place-items-center rounded-full bg-[#f7f7f7] text-primary">
                    <Icon className="size-4" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-xs font-semibold text-[#6a6a6a]">Step {index + 1}</p>
                    <p className="text-sm font-semibold">{label}</p>
                  </div>
                </div>
              ))}
            </div>
            <Link href="/locations" className="mt-auto pt-8 text-sm font-semibold underline">
              Browse destinations
            </Link>
          </div>
        </section>
      </main>
    </div>
  );
}
