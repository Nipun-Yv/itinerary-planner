import { useMap } from '@/contexts/MapContext';
import { Activity } from '@prisma/client';
import { GoogleMap, Marker } from '@react-google-maps/api';
import { AlertCircle, Loader2 } from 'lucide-react';
import React from 'react';
const containerStyle: React.CSSProperties = {
  width: "100%",
  height: "100%",
  zIndex: 0,
};
function getRoundedBoxIcon(name:string,count:number, width = 76, height = 30, radius = 15, bgColor = "#222222", textColor = '#FFFFFF') {
  return {
    url: 'data:image/svg+xml;utf-8,' +
      encodeURIComponent(
        `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}">
          <rect
            x="0"
            y="0"
            width="${width}"
            height="${height}"
            rx="${radius}"
            ry="${radius}"
            fill="${bgColor}"
          />
          <text
            x="50%"
            y="38%"
            text-anchor="middle"
            fill="${textColor}"
            font-family="Arial"
            font-size="8"
            font-weight="bold"
            alignment-baseline="middle"
          >
            ${name}
          </text>
        <text
            x="50%"
            y="68%"
            text-anchor="middle"
            fill="#dddddd"
            font-family="Arial"
            font-weight="200"
            font-size="7"
            alignment-baseline="middle"
          >
            ${count} activities
        </text>
        </svg>`
      ),
    scaledSize: new google.maps.Size(width, height)
  };
}

const ActivityMap = ({activities}:{activities:(Activity & {attractionName?:string,attractionImageUrl?:string | null})[]}) => {
    const locations=activities.map((activity)=>({lat:activity.latitude as number,lng:activity.longitude as number,
        imageUrl:activity.attractionImageUrl,name:activity.attractionName || "Attraction",attractionId:activity.attractionId}))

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
  const { isLoaded, loadError } = useMap();
  if (loadError) {
    return (
      <div className="flex h-full min-h-72 w-full flex-col items-center justify-center gap-2 rounded-2xl bg-[#f7f7f7] text-sm text-[#6a6a6a]">
        <AlertCircle className="h-6 w-6" aria-hidden="true" />
        <span>Error loading map</span>
      </div>
    );
  }

  return (
    <div className="flex h-full min-h-72 w-full items-center justify-center overflow-hidden rounded-2xl bg-[#f7f7f7]">
        {isLoaded ? (
        <GoogleMap
          mapContainerStyle={containerStyle}
          zoom={12}
          center={center}
          options={{ mapId: "ad42606e9487d04c" }}
        >
          {locations.map((position, idx) => {
            return (
              <Marker
                key={position.attractionId+idx.toString()}
                position={{lat:position.lat,lng:position.lng}}
                icon={ getRoundedBoxIcon(position.name,4)}
              />
            );
          }
          )}
            <Marker
                position={center}
            />
        </GoogleMap>
      ) : (
        <div className="flex items-center gap-2 text-sm font-medium text-[#6a6a6a]">
          <Loader2 className="h-5 w-5 animate-spin" aria-hidden="true" />
          Loading map...
        </div>
      )}
    </div>
  );
};

export default ActivityMap