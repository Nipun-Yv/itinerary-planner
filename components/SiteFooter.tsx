import Link from "next/link";
import { Plane } from "lucide-react";

export default function SiteFooter() {
  return (
    <footer className="border-t border-[#dddddd] bg-[#f7f7f7]">
      <div className="page-container grid gap-10 py-12 md:grid-cols-[1.5fr_1fr_1fr]">
        <div>
          <Link href="/" className="inline-flex items-center gap-2 font-bold text-[#222222]">
            <Plane className="size-5 text-primary" aria-hidden="true" />
            TripPlanner
          </Link>
          <p className="mt-4 max-w-sm text-sm leading-6 text-[#6a6a6a]">
            Thoughtful itineraries, memorable activities, and stays that fit your journey.
          </p>
        </div>
        <div>
          <h2 className="text-sm font-semibold">Explore</h2>
          <div className="mt-4 grid gap-3 text-sm text-[#6a6a6a]">
            <Link href="/locations" className="hover:text-[#222222]">Destinations</Link>
            <Link href="/hotels" className="hover:text-[#222222]">Stays</Link>
            <Link href="/plan" className="hover:text-[#222222]">Plan a trip</Link>
          </div>
        </div>
        <div>
          <h2 className="text-sm font-semibold">Support</h2>
          <div className="mt-4 grid gap-3 text-sm text-[#6a6a6a]">
            <Link href="/about" className="hover:text-[#222222]">About</Link>
            <Link href="/contact" className="hover:text-[#222222]">Contact</Link>
            <Link href="/auth" className="hover:text-[#222222]">Account</Link>
          </div>
        </div>
      </div>
      <div className="border-t border-[#dddddd]">
        <div className="page-container py-5 text-xs text-[#6a6a6a]">
          TripPlanner. Built for better journeys.
        </div>
      </div>
    </footer>
  );
}
