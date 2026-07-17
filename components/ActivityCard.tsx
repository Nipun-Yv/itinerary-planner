import { Activity, Attraction } from "@prisma/client";
import { Check, Clock3, MapPin } from "lucide-react";
import { getCategoryIcon } from "@/lib/categoryIcons";

const formatCurrency = (amount: number) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount);

const formatDuration = (minutes: number) => {
  if (minutes < 60) return `${minutes}m`;
  const hours = Math.floor(minutes / 60);
  const mins = minutes % 60;
  return mins > 0 ? `${hours}h ${mins}m` : `${hours}h`;
};

const ActivityCard = ({
  activity,
  toggleActivity,
  isSelected,
  attraction,
}: {
  activity: Activity;
  isSelected: boolean;
  attraction: Attraction;
  toggleActivity: (activity: Activity) => void;
}) => {
  const CategoryIcon = getCategoryIcon(activity.category);

  return (
    <button
      type="button"
      onClick={() => toggleActivity(activity)}
      aria-pressed={isSelected}
      className={`group w-full overflow-hidden rounded-2xl border bg-white text-left transition focus:outline-none focus-visible:ring-2 focus-visible:ring-[#222222] focus-visible:ring-offset-2 ${
        isSelected
          ? "border-[#222222] shadow-md"
          : "border-[#dddddd] hover:shadow-md"
      }`}
    >
      <div className="p-5">
        <div className="mb-3 flex items-start justify-between gap-3">
          <div className="min-w-0 flex-1">
            <h3 className="text-lg font-semibold leading-tight text-[#222222]">
              {activity.name}
            </h3>
            <p className="mt-1 inline-flex items-center gap-1.5 text-sm text-[#6a6a6a]">
              <MapPin className="size-4 shrink-0" aria-hidden="true" />
              {attraction?.name}
            </p>
          </div>
          <div
            className={`flex size-8 shrink-0 items-center justify-center rounded-full border transition ${
              isSelected
                ? "border-[#222222] bg-[#222222] text-white"
                : "border-[#dddddd] bg-white text-transparent"
            }`}
          >
            <Check className="size-4" aria-hidden="true" />
          </div>
        </div>

        {activity.description && (
          <p className="mb-4 line-clamp-3 text-sm leading-6 text-[#6a6a6a]">
            {activity.description}
          </p>
        )}

        <div className="flex flex-wrap items-center justify-between gap-3">
          <span className="filter-chip inline-flex items-center gap-1.5 capitalize">
            <CategoryIcon className="size-4" aria-hidden="true" />
            {activity.category}
          </span>
          <div className="flex items-center gap-3 text-sm text-[#6a6a6a]">
            <span className="inline-flex items-center gap-1">
              <Clock3 className="size-4" aria-hidden="true" />
              {formatDuration(activity.duration)}
            </span>
            {activity.price ? (
              <span className="font-semibold text-[#222222]">
                {formatCurrency(activity.price)}
              </span>
            ) : (
              <span>Free</span>
            )}
          </div>
        </div>
      </div>
    </button>
  );
};

export default ActivityCard;
