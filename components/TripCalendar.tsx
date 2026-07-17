"use client";
import { Calendar, dayjsLocalizer, View } from "react-big-calendar";
import dayjs from "dayjs";
import "react-big-calendar/lib/css/react-big-calendar.css";
import { useEffect, useRef, useState } from "react";
import {
  CalendarDays,
  MapPin,
  Clock,
  Car,
  Compass,
  BedDouble,
  X,
} from "lucide-react";
import { CalendarActivity } from "@/types/Activity";
import useStreaming from "@/hooks/useStreaming";

const localizer = dayjsLocalizer(dayjs);

const eventTypes = {
  adventure: { icon: Compass, label: "Adventure" },
  "tourist attraction": { icon: MapPin, label: "Attraction" },
  commute: { icon: Car, label: "Travel" },
  rest: { icon: BedDouble, label: "Rest" },
};

const TripCalendar = () => {
  const {
    events,
    connectionStatus,
  } = useStreaming();

  const [date, setDate] = useState<Date>(new Date());
  const [view, setView] = useState<View>("week");

  const [selectedEvent, setSelectedEvent] = useState<CalendarActivity | null>(
    null
  );
  const calendarContainerRef = useRef<HTMLDivElement>(null);

  // Add a useEffect to scroll to the latest event when events change
  useEffect(() => {
    if (events.length > 0 && calendarContainerRef.current) {
      // Example: scroll to the last event (assuming events are sorted by time)
      const lastEvent = events[events.length - 1];
      const eventElements =
        calendarContainerRef.current.querySelectorAll(".rbc-event");
      let targetElement = null;
      for (const el of eventElements) {
        if (el.textContent && el.textContent.includes(lastEvent.title)) {
          targetElement = el;
          break;
        }
      }
      if (targetElement) {
        targetElement.scrollIntoView({ behavior: "smooth", block: "center" });
      }
    }
  }, [events]);

  const customEventPropGetter = (event: CalendarActivity) => ({
    style: {
      backgroundColor: event.color,
      color: event.color === "#f5f5f4" ? "#292524" : "white",
      border: "1px solid rgba(255,255,255,0.55)",
      borderRadius: "8px",
      fontSize: "13px",
      fontWeight: "500",
      cursor: "pointer",
      boxShadow: "none",
      transition: "all 0.2s ease-in-out",
    },
  });
  return (
    <div className="min-w-0">
      <div className="surface overflow-hidden p-2 sm:p-4" ref={calendarContainerRef}>
        <Calendar
          localizer={localizer}
          events={events}
          startAccessor="start"
          endAccessor="end"
          onNavigate={(newDate) => setDate(newDate)}
          onView={(newView) => setView(newView)}
          onSelectEvent={setSelectedEvent}
          step={10}
          timeslots={1}
          view={view}
          date={date}
          style={{ height: "680px" }}
          eventPropGetter={customEventPropGetter}
          popup={true}
        />
      </div>
      <div className="mt-3 flex items-center gap-2 px-1">
        <div
          className={`w-3 h-3 rounded-full transition-colors ${
            connectionStatus === "connected"
              ? "bg-green-500"
              : connectionStatus === "connecting"
              ? "bg-gray-400 animate-pulse"
              : connectionStatus === "error"
              ? "bg-red-500"
              : connectionStatus === "completed"
              ? "bg-rose-500"
              : "bg-gray-500"
          }`}
        ></div>
        <span className="text-sm text-gray-600 capitalize">
          {connectionStatus}
        </span>
      </div>
      {/* Modal */}
      {selectedEvent && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4 backdrop-blur-sm"
          onClick={() => setSelectedEvent(null)}
        >
          <div
            className="surface w-full max-w-md p-6 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center space-x-3">
                <div
                  className="w-12 h-12 rounded-xl flex items-center justify-center shadow-lg"
                  style={{ backgroundColor: selectedEvent.color }}
                >
                  {(() => {
                    const EventIcon =
                      eventTypes[selectedEvent.activity_type]?.icon || CalendarDays;
                    return <EventIcon className="w-6 h-6 text-white" />;
                  })()}
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-gray-900">
                    {selectedEvent.title}
                  </h3>
                  <p className="text-sm font-medium text-rose-500">
                    {eventTypes[selectedEvent.activity_type]?.label}
                  </p>
                </div>
              </div>
              <button
                onClick={() => setSelectedEvent(null)}
                className="flex h-8 w-8 items-center justify-center rounded-full text-gray-400 transition-colors hover:bg-gray-100 hover:text-gray-700"
                aria-label="Close event details"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="space-y-3 mb-6">
              <div className="flex items-center space-x-3 rounded-lg bg-gray-50 p-3 text-sm text-gray-600">
                <Clock className="w-4 h-4 text-rose-500" />
                <span className="font-medium">
                  {dayjs(selectedEvent.start).format("MMM DD, YYYY HH:mm")} -
                  {dayjs(selectedEvent.end).format("HH:mm")}
                </span>
              </div>

            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default TripCalendar;
