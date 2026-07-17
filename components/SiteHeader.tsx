import Link from "next/link";
import { Menu, Plane } from "lucide-react";
import AuthButton from "@/components/AuthButton";

const navigation = [
  { href: "/locations", label: "Explore" },
  { href: "/hotels", label: "Stays" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Help" },
];

export default function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 border-b border-[#ebebeb] bg-white/95 backdrop-blur">
      <div className="page-container flex h-20 items-center justify-between">
        <Link href="/" className="flex items-center gap-2 text-primary">
          <span className="grid size-9 place-items-center rounded-full bg-primary text-white">
            <Plane className="size-5" aria-hidden="true" />
          </span>
          <span className="text-xl font-bold tracking-tight">TripPlanner</span>
        </Link>

        <nav className="hidden items-center gap-1 md:flex" aria-label="Primary navigation">
          {navigation.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="rounded-full px-4 py-3 text-sm font-semibold text-[#222222] transition hover:bg-[#f7f7f7]"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="hidden rounded-full border border-[#dddddd] px-4 py-2.5 shadow-sm transition hover:shadow-md md:block">
          <AuthButton />
        </div>

        <details className="relative md:hidden">
          <summary className="grid size-11 cursor-pointer list-none place-items-center rounded-full border border-[#dddddd]">
            <Menu className="size-5" aria-hidden="true" />
            <span className="sr-only">Open navigation</span>
          </summary>
          <div className="absolute right-0 mt-3 w-56 rounded-2xl border border-[#dddddd] bg-white p-2 shadow-xl">
            {navigation.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="block rounded-xl px-4 py-3 text-sm font-medium hover:bg-[#f7f7f7]"
              >
                {item.label}
              </Link>
            ))}
            <div className="border-t border-[#ebebeb] px-4 py-3">
              <AuthButton />
            </div>
          </div>
        </details>
      </div>
    </header>
  );
}
