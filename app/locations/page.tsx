import { prisma } from '@/lib/prisma';
import SiteHeader from '@/components/SiteHeader';
import { ArrowLeft, ArrowRight, Building2, MapPin } from 'lucide-react';

export default async function LocationsPage() {
  const locations = await prisma.location.findMany({ 
    where: { isActive: true },
    include: {
      attractions: {
        where: { isActive: true },
        select: { id: true }
      }
    },
    orderBy: { name: 'asc' }
  });

  return (
    <div className="page-shell">
      <SiteHeader />
      <main className="page-container py-10 sm:py-14">
        <header className="mb-9 max-w-3xl">
          <span className="eyebrow">Find your next stay</span>
          <h1 className="mt-3 text-4xl font-semibold tracking-tight text-[#222222] sm:text-5xl">
            Choose your destination
          </h1>
          <p className="mt-4 text-lg leading-7 text-[#6a6a6a]">
            Explore remarkable places, local favourites, and experiences worth
            travelling for.
          </p>
        </header>

        {locations.length > 0 ? (
          <div className="mb-12 grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
            {locations.map((location) => (
              <a
                key={location.id}
                href={`/locations/${location.id}/attractions`}
                className="group block rounded-2xl focus:outline-none focus-visible:ring-2 focus-visible:ring-[#222222] focus-visible:ring-offset-4"
              >
                <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-[#f7f7f7]">
                  {location.imageUrl ? (
                    <img
                      src={location.imageUrl}
                      alt={location.name}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center">
                      <MapPin className="h-12 w-12 text-[#6a6a6a]" aria-hidden="true" />
                    </div>
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent" />
                </div>

                <div className="pt-4">
                  <div className="flex items-start justify-between gap-4">
                    <div className="min-w-0">
                      <h2 className="truncate text-lg font-semibold text-[#222222]">
                        {location.name}
                      </h2>
                      <p className="mt-0.5 text-sm text-[#6a6a6a]">{location.state}</p>
                    </div>
                    <div className="flex shrink-0 items-center gap-1.5 text-sm text-[#222222]">
                      <Building2 className="h-4 w-4" aria-hidden="true" />
                      <span>
                        {location.attractions.length > 0
                          ? `${location.attractions.length} attractions`
                          : 'None yet'}
                      </span>
                    </div>
                  </div>
                  {location.description && (
                    <p className="mt-2 line-clamp-2 text-sm leading-5 text-[#6a6a6a]">
                      {location.description}
                    </p>
                  )}
                  <span className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-[#222222] underline-offset-4 group-hover:underline">
                    Explore destination
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                  </span>
                </div>
              </a>
            ))}
          </div>
        ) : (
          <div className="surface py-16 text-center">
            <MapPin className="mx-auto h-10 w-10 text-[#6a6a6a]" aria-hidden="true" />
            <h2 className="mt-4 text-xl font-semibold text-[#222222]">No locations available</h2>
            <p className="mt-2 text-[#6a6a6a]">Check back soon for new destinations to explore.</p>
          </div>
        )}

        <a href="/plan" className="secondary-button mt-8 inline-flex items-center gap-2">
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Back to planning
        </a>
      </main>
    </div>
  );
}