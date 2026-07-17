"use client";
import React, { useEffect, useState } from "react";
import { GoogleMap, Marker, Polyline } from "@react-google-maps/api";
import { Activity } from "@/types/Activity";
import axios from "axios";
import { useStreamingContext } from "@/contexts/StreamingContext";
import { useMap } from "@/contexts/MapContext"; // <-- Import your custom hook
import { redirect } from "next/navigation";
import { useHotelContext } from "@/contexts/HotelContext";
import { Building2, Loader2, MapPin } from "lucide-react";

const containerStyle: React.CSSProperties = {
  width: "100%",
  height: "560px",
};

type DecodedPath = {
  lat: number;
  lng: number;
};

export default function RouteMap() {
  // Use the context to get the loaded state. No more direct calls to useJsApiLoader here.
  const { isLoaded, loadError } = useMap();
  const { isComplete, itineraryItems } = useStreamingContext();
  const { hotels, setHotels } = useHotelContext();
  const [locations, setLocations] = useState<DecodedPath[]>([]);
  const [hotelLocations, setHotelLocations] = useState<DecodedPath[]>([]);
  const [routePath, setRoutePath] = useState<DecodedPath[]>([]);
  const springApiBaseUrl = process.env.NEXT_PUBLIC_SPRING_API_URL;
  // ... (the rest of your component logic remains the same)
  const sum = locations.reduce(
    (accumulator, current) => ({
      lat: accumulator.lat + (current.lat || 0),
      lng: accumulator.lng + (current.lng || 0),
    }),
    { lat: 0, lng: 0 }
  );

  const center =
    locations.length > 0
      ? {
          lat: sum.lat / locations.length,
          lng: sum.lng / locations.length,
        }
      : { lat: 28.597040011417835, lng: 77.23768806238938 };

  useEffect(() => {
    async function markLocations() {
      if (!itineraryItems || itineraryItems.length === 0) return;
      try {
        const activityIds = itineraryItems.map((item) => item.activity_id);

        const { data } = await axios.post(
          `${springApiBaseUrl}/activity-details`,
          { selectedActivities: activityIds }
        );
        setLocations(
          data.data.map((element: Activity) => ({
            lat: element.latitude,
            lng: element.longitude,
          }))
        );
      } catch (err: any) {
        console.error("Error fetching activity details:", err.message);
      }
    }
    if (isComplete) {
      markLocations();
    }
  }, [isComplete, itineraryItems]);

  useEffect(() => {
    if (locations.length < 2 || !isLoaded) {
      setRoutePath([]);
      return;
    }

    const fetchRoute = async () => {
      const origin = locations[0];
      const destination = locations[locations.length - 1];
      const intermediates = locations.slice(1, -1).map((loc) => ({
        location: {
          latLng: {
            latitude: loc.lat,
            longitude: loc.lng,
          },
        },
      }));

      try {
        const response = await axios.post(
          "https://routes.googleapis.com/directions/v2:computeRoutes",
          {
            origin: {
              location: {
                latLng: { latitude: origin.lat, longitude: origin.lng },
              },
            },
            destination: {
              location: {
                latLng: {
                  latitude: destination.lat,
                  longitude: destination.lng,
                },
              },
            },
            intermediates: intermediates,
            travelMode: "DRIVE",
            polylineEncoding: "ENCODED_POLYLINE",
          },
          {
            headers: {
              "Content-Type": "application/json",
              "X-Goog-Api-Key":
                process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY || "",
              "X-Goog-FieldMask": "routes.polyline.encodedPolyline",
            },
          }
        );
        console.log(response.data);
        const encodedPolyline =
          response.data.routes[0].polyline.encodedPolyline;

        if (encodedPolyline && window.google?.maps?.geometry?.encoding) {
          const decodedPath =
            window.google.maps.geometry.encoding.decodePath(encodedPolyline);
          setRoutePath(
            decodedPath.map((p) => ({ lat: p.lat(), lng: p.lng() }))
          );
        }
      } catch (error) {
        console.error("Error fetching route from Routes API:", error);
      }
    };

    fetchRoute();
  }, [locations, isLoaded]);

  useEffect(() => {
    const fetchHotels = async () => {
      try {
        const { data: user } = await axios.get("/api/user");
        if (!user) {
          redirect("/auth");
        }
        const response = await axios.post(
          `${springApiBaseUrl}/hotels/nearby-hotels`,
          {
            userId: user.id,
            locationList: routePath,
          }
        );
        setHotelLocations(
          response.data.data.map((element: any) => ({
            lat: element.latitude,
            lng: element.longitude,
          }))
        );
        setHotels(response.data.data);
      } catch (error: any) {
        console.error(error.message);
        console.log("Failed to fetch hotel markers");
      }
    };
    if (routePath.length > 0) {
      fetchHotels();
    }
  }, [routePath, isLoaded]);
  // Handle loading and error states gracefully
  if (loadError) {
    return (
      <div className="surface flex min-h-48 items-center justify-center p-6 text-sm text-gray-600">
        The route map could not be loaded.
      </div>
    );
  }

  return (
    <aside className="min-w-0 space-y-3">
      <div className="surface p-5">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="eyebrow mb-1">Route overview</p>
            <h2 className="text-lg font-semibold text-gray-950">Map and nearby stays</h2>
            <p className="mt-1 text-sm text-gray-500">
              {hotelLocations.length === 0
                ? "Searching for stays near your route"
                : `${hotelLocations.length} nearby ${hotelLocations.length === 1 ? "stay" : "stays"} found`}
            </p>
          </div>
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-rose-50">
            {hotelLocations.length === 0 ? (
              <Loader2 className="h-5 w-5 animate-spin text-rose-500" />
            ) : (
              <Building2 className="h-5 w-5 text-rose-500" />
            )}
          </div>
        </div>
      </div>
      {isLoaded ? (
        <div className="surface overflow-hidden p-2">
        <GoogleMap mapContainerStyle={containerStyle} center={center} zoom={12}>
          {locations.map((position, idx) => (
            <Marker key={idx} position={position} />
          ))}
          {routePath.length > 0 && (
            <Polyline
              path={routePath}
              options={{
                strokeColor: "#ff385c",
                strokeOpacity: 0.9,
                strokeWeight: 4,
                geodesic: true,
              }}
            />
          )}
          {hotelLocations.map((position, idx) => {
            const price = hotels[idx]?.price || 0;

            const svg = `
              <svg xmlns="http://www.w3.org/2000/svg" width="32" height="20" viewBox="0 0 32 20">
                <defs>
                  <filter id="shadow" x="-10%" y="-10%" width="120%" height="120%">
                    <feDropShadow dx="0" dy="1" stdDeviation="0.5" flood-opacity="0.2" />
                  </filter>
                </defs>
                <g filter="url(#shadow)">
                  <rect x="2" y="0" width="18" height="9" rx="3" ry="3" fill="#ff385c"/>
                  <text x="11" y="6" text-anchor="middle" font-family="Arial, sans-serif" font-size="4" fill="white">
                    ₹${price}
                  </text>
                </g>
              </svg>
            `;

            return (
              <Marker
                key={idx}
                position={position}
                icon={{
                  url: `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(
                    svg
                  )}`,
                  scaledSize: new google.maps.Size(80, 50),
                  anchor: new google.maps.Point(40, 50), // anchor bottom-center
                }}
              />
            );
          })}
        </GoogleMap>
        </div>
      ) : (
        <div className="surface flex h-80 flex-col items-center justify-center gap-3 text-sm text-gray-500">
          <MapPin className="h-6 w-6 text-rose-500" />
          Loading map…
        </div>
      )}
    </aside>
  );
}
