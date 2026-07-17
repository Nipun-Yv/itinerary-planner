import { useStreamingContext } from "@/contexts/StreamingContext";
import { CalendarDays, Check, Loader2 } from "lucide-react";

const ItineraryLoadingBar = ({ count }: { count: number }) => {
  const { isComplete } = useStreamingContext();

  return (
    <div className="surface p-6">
      <div className="mb-4 flex items-center justify-between">
        <h3 className="text-lg font-semibold text-[#222222]">Itinerary status</h3>
        <div className="grid size-10 place-items-center rounded-full bg-[#f7f7f7]">
          <CalendarDays className="size-5 text-primary" aria-hidden="true" />
        </div>
      </div>

      <p className="text-sm font-medium text-[#6a6a6a]">Activities selected</p>
      <p className="mt-1 text-3xl font-semibold text-[#222222]">{count}</p>
      <p className="mt-2 text-xs text-[#6a6a6a]">
        Your schedule will appear here as the itinerary is generated.
      </p>

      <div className="my-4 h-px bg-[#dddddd]" />

      {!isComplete ? (
        <div className="flex items-center gap-2 text-sm font-medium text-[#222222]">
          <Loader2 className="size-4 animate-spin text-primary" aria-hidden="true" />
          Crafting your journey
        </div>
      ) : (
        <div className="flex items-center gap-2 text-sm font-medium text-emerald-700">
          <Check className="size-4" aria-hidden="true" />
          Itinerary complete
        </div>
      )}
    </div>
  );
};

export default ItineraryLoadingBar;
