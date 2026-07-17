'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import SiteHeader from '@/components/SiteHeader';
import type { Attraction } from '@prisma/client';
import {
  ArrowLeft,
  ArrowRight,
  Castle,
  Check,
  Clock3,
  FerrisWheel,
  Landmark,
  Loader2,
  MapPin,
  Mountain,
  ShoppingBag,
  Sparkles,
  Star,
  Trees,
  Utensils,
  WalletCards,
} from 'lucide-react';

export default function AttractionsPage({ params }: { params: any }) {
  const [attractions, setAttractions] = useState<Attraction[]>([]);
  const [selectedAttractions, setSelectedAttractions] = useState<Attraction[]>([]);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    fetchAttractions();
  }, []);

  const fetchAttractions = async () => {
    try {
      const response = await fetch(`/api/locations/${params.locationId}/attractions`);
      const data = await response.json();
      setAttractions(data);
    } catch (error) {
      console.error('Failed to fetch attractions:', error);
    } finally {
      setLoading(false);
    }
  };

  const toggleAttraction = (attraction: Attraction) => {
    setSelectedAttractions(prev => {
      const isSelected = prev.find(a => a.id === attraction.id);
      if (isSelected) {
        return prev.filter(a => a.id !== attraction.id);
      } else {
        return [...prev, attraction];
      }
    });
  };

  const proceedToActivities = () => {
    if (selectedAttractions.length === 0) {
      alert('Please select at least one attraction');
      return;
    }
    
    const attractionIds = selectedAttractions.map(a => a.id).join(',');
    router.push(`/locations/${params.locationId}/attractions/activities?attractions=${attractionIds}`);
  };

  const getCategoryIcon = (category: string) => {
    const icons = {
      temple: Landmark,
      museum: Landmark,
      adventure: Mountain,
      nature: Trees,
      cultural: Sparkles,
      historical: Castle,
      entertainment: FerrisWheel,
      shopping: ShoppingBag,
      food: Utensils,
    };
    return icons[category.toLowerCase() as keyof typeof icons] || MapPin;
  };

  if (loading) {
    return (
      <div className="page-shell flex min-h-screen items-center justify-center">
        <div className="text-center">
          <Loader2 className="mx-auto mb-4 h-9 w-9 animate-spin text-[#222222]" aria-hidden="true" />
          <p className="text-sm font-medium text-[#6a6a6a]">Loading attractions...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="page-shell pb-32">
      <SiteHeader />
      <main className="border-b border-[#dddddd] bg-white">
        <div className="page-container py-8 sm:py-10">
          <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <span className="eyebrow">Build your experience</span>
              <h1 className="mt-2 text-3xl font-semibold tracking-tight text-[#222222] sm:text-4xl">
                Choose attractions
              </h1>
              <p className="mt-2 text-[#6a6a6a]">Select the places you would like to visit.</p>
            </div>
            <Link href="/locations" className="secondary-button inline-flex items-center gap-2 self-start sm:self-auto">
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              Back to locations
            </Link>
          </div>
        </div>
      </main>

      {selectedAttractions.length > 0 && (
        <div className="border-b border-[#dddddd] bg-[#f7f7f7]">
          <div className="page-container flex flex-wrap items-center justify-between gap-3 py-3">
              <span className="text-sm font-semibold text-[#222222]">
                {selectedAttractions.length} attraction{selectedAttractions.length !== 1 ? 's' : ''} selected
              </span>
              <button
                type="button"
                onClick={proceedToActivities}
                className="primary-button inline-flex items-center gap-2"
              >
                View activities
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
          </div>
        </div>
      )}

      <div className="page-container py-8">
        {attractions.length === 0 ? (
          <div className="surface py-16 text-center">
            <Landmark className="mx-auto h-10 w-10 text-[#6a6a6a]" aria-hidden="true" />
            <h2 className="mt-4 text-2xl font-semibold text-[#222222]">No attractions found</h2>
            <p className="mt-2 text-[#6a6a6a]">Check back later for new attractions.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {attractions.map((attraction) => {
              const isSelected = selectedAttractions.find(a => a.id === attraction.id);
              const CategoryIcon = getCategoryIcon(attraction.category);
              
              return (
                <button
                  type="button"
                  key={attraction.id}
                  onClick={() => toggleAttraction(attraction)}
                  aria-pressed={Boolean(isSelected)}
                  className={`group overflow-hidden rounded-2xl border bg-white text-left transition focus:outline-none focus-visible:ring-2 focus-visible:ring-[#222222] focus-visible:ring-offset-2 ${
                    isSelected
                      ? 'border-[#222222] shadow-md'
                      : 'border-[#dddddd] hover:shadow-md'
                  }`}
                >
                  <div className="relative aspect-[16/10] overflow-hidden bg-[#f7f7f7]">
                    {attraction.imageUrl ? (
                      <img 
                        src={attraction.imageUrl} 
                        alt={attraction.name}
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                      />
                    ) : (
                      <div className="flex h-full w-full items-center justify-center">
                        <CategoryIcon className="h-12 w-12 text-[#6a6a6a]" aria-hidden="true" />
                      </div>
                    )}
                    
                    <div className={`absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-full border shadow-sm transition ${
                      isSelected
                        ? 'border-[#222222] bg-[#222222] text-white'
                        : 'border-[#dddddd] bg-white text-transparent'
                    }`}>
                      <Check className="h-4 w-4" aria-hidden="true" />
                    </div>
                  </div>

                  <div className="p-5">
                    <div className="mb-2 flex items-start justify-between gap-3">
                      <h2 className="text-lg font-semibold leading-tight text-[#222222]">
                        {attraction.name}
                      </h2>
                      {attraction.rating && (
                        <div className="flex shrink-0 items-center gap-1 text-sm text-[#222222]">
                          <Star className="h-4 w-4 fill-current" aria-hidden="true" />
                          <span>{attraction.rating}</span>
                        </div>
                      )}
                    </div>

                    {attraction.description && (
                      <p className="mb-4 line-clamp-2 text-sm leading-5 text-[#6a6a6a]">
                        {attraction.description}
                      </p>
                    )}

                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <span className="filter-chip inline-flex items-center gap-1.5 capitalize">
                        <CategoryIcon className="h-4 w-4" aria-hidden="true" />
                        {attraction.category}
                      </span>
                      
                      <div className="flex items-center gap-3 text-sm text-[#6a6a6a]">
                        {attraction.duration && (
                          <span className="inline-flex items-center gap-1">
                            <Clock3 className="h-4 w-4" aria-hidden="true" />
                            {attraction.duration}h
                          </span>
                        )}
                        {attraction.price && (
                          <span className="inline-flex items-center gap-1">
                            <WalletCards className="h-4 w-4" aria-hidden="true" />
                            ₹{attraction.price}
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        )}
      </div>

      {selectedAttractions.length > 0 && (
        <div className="fixed inset-x-0 bottom-0 z-20 border-t border-[#dddddd] bg-white/95 shadow-[0_-4px_18px_rgba(0,0,0,0.06)] backdrop-blur">
          <div className="page-container flex items-center justify-between gap-5 py-4">
              <div className="min-w-0">
                <p className="font-semibold text-[#222222]">
                  {selectedAttractions.length} attraction{selectedAttractions.length !== 1 ? 's' : ''} selected
                </p>
                <p className="truncate text-sm text-[#6a6a6a]">
                  {selectedAttractions.map(a => a.name).join(', ')}
                </p>
              </div>
              <button
                type="button"
                onClick={proceedToActivities}
                className="primary-button shrink-0"
              >
                Explore Activities
              </button>
          </div>
        </div>
      )}
    </div>
  );
}