"use client";

import Image from "next/image";
import Link from "next/link";
import {
  IconCalendar,
  IconClock,
  IconMapPin,
  IconUsers,
  IconTicket,
  IconBuilding,
  IconCheck,
} from "@tabler/icons-react";
import type { PopularEventItem, PopularEventsVariant } from "../../../types/event";

interface EventDetailsProps {
  event: PopularEventItem;
  config?: PopularEventsVariant;
}

export default function EventDetails({ event, config }: EventDetailsProps) {
  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 mt-8 md:mt-10 lg:mt-14">
      <div className="grid gap-8 lg:grid-cols-[1.3fr_0.7fr]">
        
        {/* Left Column: Description and Highlights */}
        <div className="space-y-8">
          {/* Image & Description Card */}
          <div className="bg-white rounded-[2rem] border border-[#f4d4e1] p-6 sm:p-8 shadow-sm">
            <div className="relative w-full h-80 sm:h-96 rounded-[1.5rem] overflow-hidden mb-8">
              <Image
                src={event.image || "/event/corporate1.jpg"}
                alt={event.title || "Event Image"}
                fill
                className="object-cover"
                priority
                sizes="(max-width: 1024px) 100vw, 60vw"
              />
            </div>
            <h2 className="text-2xl md:text-3xl font-extrabold text-slate-900 mb-4">
              {config?.aboutTitle ?? "About The Event"}
            </h2>
            <p className="text-slate-600 text-sm sm:text-base leading-6 whitespace-pre-line">
              {event.longDescription || event.description}
            </p>
          </div>

          {/* Highlights Card */}
          {event.highlights && event.highlights.length > 0 && (
            <div className="bg-white rounded-[2rem] border border-[#f4d4e1] p-6 sm:p-8 shadow-sm">
              <h2 className="text-2xl font-extrabold text-slate-900 mb-6">
                {config?.highlightsTitle ?? "Event Highlights"}
              </h2>
              <div className="grid gap-4 sm:grid-cols-2">
                {event.highlights.map((highlight, idx) => (
                  <div key={idx} className="flex items-start gap-3">
                    <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#fde8ef] text-[#d61b58]">
                      <IconCheck className="h-4 w-4" />
                    </div>
                    <span className="text-sm sm:text-base text-slate-700 font-medium leading-6">{highlight}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Right Column: Sidebar Event Details Summary */}
        <div className="space-y-6">
          <div className="bg-white rounded-[2rem] border border-[#f4d4e1] p-6 sm:p-8 shadow-[0_30px_90px_-45px_rgba(214,27,88,0.25)] sticky top-24">
            <h3 className="text-xl font-extrabold text-slate-900 mb-6 pb-4 border-b border-[#f4d4e1]">
              {config?.summaryTitle ?? "Event Summary"}
            </h3>
            
            <div className="space-y-5">
              {/* Date */}
              {event.date && (
                <div className="flex items-center gap-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#fde8ef] text-[#d61b58]">
                    <IconCalendar className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">
                      {config?.dateLabel ?? "Date"}
                    </p>
                    <p className="text-sm font-bold text-slate-700">{event.date}</p>
                  </div>
                </div>
              )}

              {/* Time */}
              {event.time && (
                <div className="flex items-center gap-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#fde8ef] text-[#d61b58]">
                    <IconClock className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">
                      {config?.timeLabel ?? "Time"}
                    </p>
                    <p className="text-sm font-bold text-slate-700">{event.time}</p>
                  </div>
                </div>
              )}

              {/* Location */}
              {event.location && (
                <div className="flex items-center gap-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#fde8ef] text-[#d61b58]">
                    <IconMapPin className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">
                      {config?.locationLabel ?? "Location"}
                    </p>
                    <p className="text-sm font-bold text-slate-700">{event.location}</p>
                  </div>
                </div>
              )}

              {/* Seats */}
              {event.seats && (
                <div className="flex items-center gap-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#fde8ef] text-[#d61b58]">
                    <IconUsers className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">
                      {config?.seatsLabel ?? "Expected Attendees"}
                    </p>
                    <p className="text-sm font-bold text-slate-700">{event.seats} Seats</p>
                  </div>
                </div>
              )}

              {/* Price */}
              {event.price && (
                <div className="flex items-center gap-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#fde8ef] text-[#d61b58]">
                    <IconTicket className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">
                      {config?.priceLabel ?? "Pricing"}
                    </p>
                    <p className="text-sm font-bold text-slate-700">{event.price}</p>
                  </div>
                </div>
              )}

              {/* Organizer */}
              {event.organizer && (
                <div className="flex items-center gap-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#fde8ef] text-[#d61b58]">
                    <IconBuilding className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">
                      {config?.organizerLabel ?? "Organizer"}
                    </p>
                    <p className="text-sm font-bold text-slate-700">{event.organizer}</p>
                  </div>
                </div>
              )}
            </div>

            {/* Booking CTA Button */}
            <div className="mt-8">
              <Link
                href={config?.bookButtonHref ?? "/src/pages/contact"}
                className="w-full inline-flex items-center justify-center bg-[#d61b58] hover:bg-[#b01648] text-white font-bold py-4 px-6 rounded-[20px] transition-colors text-sm sm:text-base shadow-lg shadow-[#d61b58]/30"
              >
                {config?.bookButtonLabel ?? "Book Tickets Now"}
              </Link>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
