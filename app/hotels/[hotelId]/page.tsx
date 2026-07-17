import { PrismaClient } from '@prisma/client';
import { notFound } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import type { ReactElement } from 'react';
import { Star, MapPin, Wifi, Car, Coffee, Dumbbell, Users, ArrowLeft, Heart, Share, Calendar, Clock, Shield, ImageIcon, CircleCheck } from 'lucide-react';
import BookingSidebar from '@/components/BookingSidebar';

// Create a global Prisma instance to avoid multiple connections
const globalForPrisma = globalThis as unknown as {
  prisma: PrismaClient | undefined;
};

const prisma = globalForPrisma.prisma ?? new PrismaClient();

if (process.env.NODE_ENV !== 'production') globalForPrisma.prisma = prisma;

interface Hotel {
  id: number;
  name: string;
  latitude: number | null;
  longitude: number | null;
  star_rating: number | null;
  user_rating: number | null;
  description: string | null;
  room_description: string | null;
  amenities_list: string | null;
  hotel_image_urls: string | null;
  room_image_url: string | null;
  price: number | null;
  address: string | null;
  locations: {
    id: string;
    name: string;
    state: string;
  } | null;
}

interface PageProps {
  params: Promise<{
    hotelId: string;
  }>;
}

async function getHotel(hotelId: string): Promise<Hotel | null> {
  try {
    const hotelIdNum = parseInt(hotelId);
    if (isNaN(hotelIdNum)) {
      return null;
    }
    const hotel = await prisma.hotels.findUnique({
      where: {
        id: hotelIdNum
      },
      include: {
        locations: {
          select: {
            id: true,
            name: true,
            state: true
          }
        }
      }
    });
    
    return hotel as Hotel | null;
  } catch (error) {
    console.error('Error fetching hotel:', error);
    return null;
  }
}

export default async function HotelDetailsPage({ params }: PageProps) {
  const { hotelId } = await params;
  const hotel = await getHotel(hotelId);

  if (!hotel) {
    notFound();
  }

  // Parse amenities and images
  const amenities: string[] = hotel.amenities_list ? hotel.amenities_list.split(';').map(a => a.trim()) : [];
  const hotelImages: string[] = hotel.hotel_image_urls ? hotel.hotel_image_urls.split(',').map(url => url.trim()) : [];
  const roomImages: string[] = hotel.room_image_url ? hotel.room_image_url.split(';').map(url => url.trim()) : [];
  
  // Filter out invalid URLs and clean the image URLs
  const cleanImageUrl = (url: string): string => {
    // Handle multiple URLs separated by semicolon, take the first one
    return url.split(';')[0].trim();
  };
  
  const allImages: string[] = [...hotelImages, ...roomImages]
    .map(cleanImageUrl)
    .filter(url => url && url.startsWith('http'));

  // Generate star rating
  const starRating: number = hotel.star_rating || 0;
  const userRating: number = parseFloat(hotel.user_rating?.toString() || '0') || 0;

  return (
    <main className="page-shell min-h-screen">
      {/* Header Navigation */}
      <nav className="sticky top-0 z-50 border-b border-gray-200 bg-white/95 backdrop-blur-lg">
        <div className="page-container py-4">
          <div className="flex justify-between items-center">
            <Link href="/hotels" className="group flex items-center gap-2 font-medium text-gray-800 transition-colors hover:text-gray-950">
              <ArrowLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
              <span className="font-semibold">Back to Hotels</span>
            </Link>
            
            <div className="flex items-center gap-2">
              <button className="secondary-button group flex items-center gap-2">
                <Share className="w-4 h-4 group-hover:scale-110 transition-transform" />
                <span className="hidden sm:inline font-medium">Share</span>
              </button>
              <button className="secondary-button group flex items-center gap-2">
                <Heart className="w-4 h-4 group-hover:scale-110 transition-transform" />
                <span className="hidden sm:inline font-medium">Save</span>
              </button>
            </div>
          </div>
        </div>
      </nav>

      <div className="page-container py-8 sm:py-10">
        {/* Hotel Title Section */}
        <div className="mb-8 border-b border-gray-200">
          <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-4 mb-6">
            <div className="flex-1">
              <p className="eyebrow mb-2">Hotel stay</p>
              <h1 className="mb-4 text-3xl font-semibold leading-tight tracking-tight text-gray-950 md:text-5xl">{hotel.name}</h1>
              
              <div className="flex flex-wrap items-center gap-6 text-sm mb-4">
                {/* Star Rating */}
                <div className="filter-chip flex items-center gap-2">
                  <div className="flex items-center gap-1">
                    {[...Array(5)].map((_, i) => (
                      <Star 
                        key={i} 
                        className={`w-4 h-4 ${i < starRating ? 'fill-gray-950 text-gray-950' : 'text-gray-300'}`}
                      />
                    ))}
                  </div>
                  <span className="font-semibold text-gray-700">{starRating} Star Hotel</span>
                </div>

                {/* User Rating */}
                {userRating > 0 && (
                  <div className="filter-chip flex items-center gap-2">
                    <div className="rounded-full bg-gray-950 px-3 py-1 text-sm font-bold text-white">
                      {userRating}
                    </div>
                    <span className="font-semibold text-gray-700">Guest Rating</span>
                  </div>
                )}
              </div>

              {/* Location */}
              {hotel.locations && (
                <div className="flex items-center gap-2 text-gray-600 mb-2">
                  <MapPin className="w-5 h-5 text-rose-500" />
                  <span className="font-medium">{hotel.locations.name}, {hotel.locations.state}</span>
                </div>
              )}

              {hotel.address && (
                <p className="text-gray-600 text-lg">{hotel.address}</p>
              )}
            </div>

            {/* Quick Actions */}
            <div className="flex flex-col sm:flex-row lg:flex-col gap-3 lg:w-48">
              <div className="surface p-4">
                <div className="text-center">
                  <div className="text-3xl font-semibold text-gray-950">₹{hotel.price?.toLocaleString()}</div>
                  <div className="text-sm text-gray-500">per night</div>
                </div>
              </div>
              <div className="flex sm:flex-col gap-2">
                <button className="primary-button flex-1">
                  Book Now
                </button>
                <button className="secondary-button flex-1">
                  Check Availability
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Enhanced Image Gallery */}
        <div className="mb-10">
          {allImages.length > 0 ? (
            <div className="grid grid-cols-1 lg:grid-cols-4 gap-4 h-96 lg:h-[500px]">
              {/* Main Image */}
              <div className="lg:col-span-2 lg:row-span-2 relative overflow-hidden rounded-2xl bg-gray-200">
                <Image
                  src={allImages[0]}
                  alt={`${hotel.name} - Main View`}
                  fill
                  className="object-cover hover:scale-105 transition-transform duration-500"
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 50vw"
                  priority
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
              </div>
              
              {/* Side Images */}
              {allImages.slice(1, 5).map((image, index) => (
                <div key={index} className="relative overflow-hidden rounded-2xl bg-gray-200">
                  <Image
                    src={image}
                    alt={`${hotel.name} - View ${index + 2}`}
                    fill
                    className="object-cover hover:scale-105 transition-transform duration-500"
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 25vw, 25vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/10 to-transparent" />
                </div>
              ))}
              
              {/* Show More Button */}
              {allImages.length > 5 && (
                <div className="relative overflow-hidden rounded-2xl bg-gray-200">
                  <Image
                    src={allImages[5]}
                    alt={`${hotel.name} - View 6`}
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 25vw, 25vw"
                  />
                  <div className="absolute inset-0 bg-black/60 flex items-center justify-center">
                    <button className="text-white font-semibold text-lg hover:text-gray-200 transition-colors">
                      +{allImages.length - 5} More Photos
                    </button>
                  </div>
                </div>
              )}
            </div>
          ) : (
            <div className="flex h-96 items-center justify-center rounded-2xl bg-gray-100">
              <div className="text-center text-gray-600">
                <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-white">
                  <ImageIcon className="w-8 h-8 text-gray-500" />
                </div>
                <p className="text-lg font-medium">No images available</p>
              </div>
            </div>
          )}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-10">
            {/* Hotel Description */}
            {hotel.description && (
              <section className="surface p-6 sm:p-8">
                <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-3">
                  <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-rose-50">
                    <Shield className="w-4 h-4 text-rose-500" />
                  </div>
                  About This Hotel
                </h2>
                <p className="text-gray-700 leading-relaxed text-lg">{hotel.description}</p>
              </section>
            )}

            {/* Room Description */}
            {hotel.room_description && (
              <section className="surface p-6 sm:p-8">
                <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-3">
                  <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-rose-50">
                    <Calendar className="w-4 h-4 text-rose-500" />
                  </div>
                  Room Details
                </h2>
                <p className="text-gray-700 leading-relaxed text-lg">{hotel.room_description}</p>
              </section>
            )}

            {/* Amenities */}
            {amenities.length > 0 && (
              <section className="surface p-6 sm:p-8">
                <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-3">
                  <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-rose-50">
                    <Clock className="w-4 h-4 text-rose-500" />
                  </div>
                  Amenities & Services
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {amenities.map((amenity, index) => (
                    <div key={index} className="flex items-center gap-4 rounded-xl border border-gray-200 p-4 transition-colors hover:bg-gray-50">
                      <div className="flex-shrink-0">
                        {getAmenityIcon(amenity)}
                      </div>
                      <span className="text-gray-700 font-medium">{amenity}</span>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* Location with Interactive Map */}
            {(hotel.latitude && hotel.longitude) && (
              <section className="surface p-6 sm:p-8">
                <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-3">
                  <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-rose-50">
                    <MapPin className="w-4 h-4 text-rose-500" />
                  </div>
                  Location & Map
                </h2>
                <div className="space-y-4">
                  <div className="flex items-center gap-4 rounded-xl bg-gray-50 p-4">
                    <MapPin className="w-5 h-5 text-rose-500" />
                    <div>
                      <p className="font-medium text-gray-900">{hotel.address}</p>
                      <p className="text-sm text-gray-600">
                        Coordinates: {hotel.latitude.toFixed(6)}, {hotel.longitude.toFixed(6)}
                      </p>
                    </div>
                  </div>
                  
                  <div className="rounded-xl overflow-hidden shadow-sm border border-gray-200">
                    <iframe
                      src={`https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3000!2d${hotel.longitude}!3d${hotel.latitude}!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zM${Math.abs(hotel.latitude)}°${hotel.latitude >= 0 ? 'N' : 'S'}%20${Math.abs(hotel.longitude)}°${hotel.longitude >= 0 ? 'E' : 'W'}!5e0!3m2!1sen!2sin!4v1638360721111!5m2!1sen!2sin`}
                      width="100%"
                      height="400"
                      style={{ border: 0 }}
                      allowFullScreen
                      loading="lazy"
                      referrerPolicy="no-referrer-when-downgrade"
                      title={`${hotel.name} Location Map`}
                    />
                  </div>
                  
                  <div className="flex flex-wrap gap-3">
                    <a
                      href={`https://www.google.com/maps/dir/?api=1&destination=${hotel.latitude},${hotel.longitude}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="primary-button flex items-center gap-2"
                    >
                      <MapPin className="w-4 h-4" />
                      Get Directions
                    </a>
                    <a
                      href={`https://www.google.com/maps/search/?api=1&query=${hotel.latitude},${hotel.longitude}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="secondary-button flex items-center gap-2"
                    >
                      <MapPin className="w-4 h-4" />
                      View on Google Maps
                    </a>
                  </div>
                </div>
              </section>
            )}
          </div>

          {/* Enhanced Booking Sidebar */}
          <div className="lg:col-span-1">
            <div className="sticky top-24">
              <BookingSidebar 
                hotelName={hotel.name}
                price={hotel.price}
              />
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}

function getAmenityIcon(amenity: string): ReactElement {
  const amenityLower = amenity.toLowerCase();
  
  if (amenityLower.includes('wifi') || amenityLower.includes('internet')) {
    return <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-gray-100"><Wifi className="h-5 w-5 text-gray-700" /></div>;
  } else if (amenityLower.includes('parking') || amenityLower.includes('car')) {
    return <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-gray-100"><Car className="h-5 w-5 text-gray-700" /></div>;
  } else if (amenityLower.includes('coffee') || amenityLower.includes('breakfast')) {
    return <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-gray-100"><Coffee className="h-5 w-5 text-gray-700" /></div>;
  } else if (amenityLower.includes('gym') || amenityLower.includes('fitness')) {
    return <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-gray-100"><Dumbbell className="h-5 w-5 text-gray-700" /></div>;
  } else if (amenityLower.includes('pool') || amenityLower.includes('spa')) {
    return <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-gray-100"><Users className="h-5 w-5 text-gray-700" /></div>;
  } else {
    return <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-gray-100"><CircleCheck className="h-5 w-5 text-gray-700" /></div>;
  }
}