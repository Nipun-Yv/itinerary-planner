import { Activity } from "@/types/Activity";
import { MapPin } from "lucide-react";

const ActivityNameList = ({
  locationName,
  selectedActivities,
}: {
  locationName: string | null;
  selectedActivities: Activity[];
}) => {
  return (
    <div className="surface flex h-full flex-col overflow-hidden p-6">
      <div className="mb-4 flex items-center justify-between">
        <div>
          <p className="text-sm font-medium text-[#6a6a6a]">Trip to</p>
          <p className="text-2xl font-semibold text-[#222222]">
            {locationName || "Loading..."}
          </p>
        </div>
        <div className="grid size-10 place-items-center rounded-full bg-[#f7f7f7]">
          <MapPin className="size-5 text-primary" aria-hidden="true" />
        </div>
      </div>

      <div className="flex-1 overflow-y-auto">
        {selectedActivities.length > 0 ? (
          <ul className="space-y-2 pr-1">
            {selectedActivities.map((activity) => (
              <li
                key={activity.id}
                className="rounded-xl border border-[#dddddd] px-3 py-2 text-sm font-medium text-[#222222]"
              >
                {activity.name}
              </li>
            ))}
          </ul>
        ) : (
          <div className="flex h-full items-center justify-center text-sm text-[#6a6a6a]">
            No activities selected yet
          </div>
        )}
      </div>
    </div>
  );
};

export default ActivityNameList;
