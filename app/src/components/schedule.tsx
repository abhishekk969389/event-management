"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { getScheduleData } from "../lib/getData";

const ScheduleSection = () => {
  const scheduleItems = getScheduleData() as any[];
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );

    observer.observe(section);
    return () => observer.disconnect();
  }, []);
  const schedule = (scheduleItems[0] as any) || {
    pretitle: "Schedule",
    title: "Event Schedule",
    currentDate: "30 Sep 2021",
    event: {
      time: "10.00 AM - 11.30 PM",
      room: "Room No - 01",
      speaker: {
        name: "John Loganin",
        role: "Marketing",
        image: "/event/slideban1.jpg",
      },
      topicTitle: "Nulla Nisl Tellus Hendrerit Nec Dignissim Pellentesque Posu In Est Suspendisse Bibendum.",
      description:
        "Cras semper, massa vel aliquam luctus, eros odio tempor turpis, ac placerat metus tortor eget magna. Donec mattis posuere pharetra. Donec vestibulum ornare velit ut sollicitudin ut sollicitudin.",
      topics: ["Color", "Typography", "Allignment", "Development", "Graphic Design", "Web Design"],
    },
  };

  const dateParts = schedule.currentDate?.split(" ") ?? ["30", "Sep", "2021"];
  const calendarDay = dateParts[0] ?? "30";
  const calendarMonthYear = dateParts.slice(1).join(" ");
  const calendarDays = [27, 28, 29, 30, 1, 2, 3];

  return (
    <section ref={sectionRef} className="w-full bg-white py-16">
      <div className="mx-auto w-full max-w-7xl px-6 lg:px-8">
        <div className="mb-12 text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.25em] text-[#d61b58]">
            {schedule.pretitle}
          </p>
          <h2 className="mt-2 text-3xl sm:text-3xl md:text-4xl lg:text-5xl font-extrabold tracking-tight text-slate-900">
            {schedule.title}
          </h2>
          {schedule.currentDate && (
            <p className="mx-auto mt-4 max-w-2xl text-base text-slate-600">
              {schedule.currentDate}
            </p>
          )}
        </div>

        <div className="grid gap-10 lg:grid-cols-[1.6fr_1fr] items-start">
          <article className={`overflow-hidden rounded-4xl border border-slate-200 bg-slate-50 shadow-sm transition duration-700 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'} hover:-translate-y-1 hover:shadow-xl`}>
            <div className="border-b border-slate-200 bg-[#fff0f4] p-6 text-slate-900">
              <p className="text-sm font-semibold uppercase tracking-[0.24em] text-[#d61b58]">
                {schedule.pretitle}
              </p>
              <h3 className="mt-4 text-2xl font-bold leading-tight">{schedule.title}</h3>
              <p className="mt-2 text-sm text-slate-600">{schedule.currentDate}</p>
            </div>
            <div className="space-y-5 p-6">
              <div className="rounded-3xl bg-white p-5 shadow-sm">
                <p className="text-xs uppercase tracking-[0.24em] text-slate-500">Time</p>
                <p className="mt-2 text-lg font-semibold text-slate-900">{schedule.event.time}</p>
              </div>
              <div className="rounded-3xl bg-white p-5 shadow-sm">
                <p className="text-xs uppercase tracking-[0.24em] text-slate-500">Room</p>
                <p className="mt-2 text-lg font-semibold text-slate-900">{schedule.event.room}</p>
              </div>
              <div className="rounded-3xl bg-white p-5 shadow-sm">
                <div className="flex items-center gap-4">
                  <div className="relative h-14 w-14 overflow-hidden rounded-full bg-gray-100">
                    <Image
                      src={schedule.event.speaker.image}
                      alt={schedule.event.speaker.name}
                      fill
                      className="object-cover"
                      sizes="56px"
                    />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-slate-900">{schedule.event.speaker.name}</p>
                    <p className="text-sm text-slate-500">{schedule.event.speaker.role}</p>
                  </div>
                </div>
              </div>
              <div className="rounded-3xl bg-white p-5 shadow-sm">
                <h4 className="text-sm font-semibold uppercase tracking-[0.24em] text-[#d61b58]">Topic</h4>
                <p className="mt-2 text-lg font-semibold text-slate-900">{schedule.event.topicTitle}</p>
                <p className="mt-3 text-sm leading-7 text-slate-600">{schedule.event.description}</p>
              </div>
              <div className="flex flex-wrap gap-2">
                {schedule.event.topics.map((topic: string, topicIdx: number) => (
                  <span
                    key={topicIdx}
                    className="rounded-full border border-[#d61b58] bg-white px-4 py-2 text-xs font-semibold uppercase tracking-[0.24em] text-[#d61b58]"
                  >
                    {topic}
                  </span>
                ))}
              </div>
            </div>
          </article>

          <aside className="space-y-6">
            <div className="overflow-hidden rounded-4xl border border-slate-200 bg-slate-50 shadow-sm">
              <div className="border-b border-slate-200 bg-[#fff0f4] p-6">
                <p className="text-sm font-semibold uppercase tracking-[0.24em] text-[#d61b58]">Calendar</p>
                <h3 className="mt-4 text-3xl font-bold tracking-tight text-slate-900">{calendarMonthYear}</h3>
                <p className="mt-2 text-sm text-slate-600">Next event: {schedule.event.topicTitle}</p>
              </div>
              <div className="p-6">
                <div className="grid grid-cols-7 gap-2 text-center text-[0.65rem] uppercase tracking-[0.24em] text-slate-500">
                  {['S', 'M', 'T', 'W', 'T', 'F', 'S'].map((dayLabel) => (
                    <span key={dayLabel} className="rounded-full bg-slate-100 px-2 py-3">
                      {dayLabel}
                    </span>
                  ))}
                </div>
                <div className="mt-4 grid grid-cols-7 gap-2 text-center text-sm text-slate-700">
                  {calendarDays.map((dayValue) => {
                    const isActive = String(dayValue) === calendarDay;
                    return (
                      <span
                        key={dayValue}
                        className={`rounded-3xl px-3 py-3 ${
                          isActive
                            ? 'bg-[#d61b58] text-white shadow-sm'
                            : 'bg-slate-100 text-slate-700'
                        }`}
                      >
                        {dayValue}
                      </span>
                    );
                  })}
                </div>
                <div className="mt-6 rounded-3xl bg-white p-5 shadow-sm">
                  <p className="text-xs uppercase tracking-[0.24em] text-slate-500">Planning</p>
                  <p className="mt-3 text-lg font-semibold text-slate-900">{schedule.event.time}</p>
                  <p className="mt-2 text-sm text-slate-600">{schedule.event.room}</p>
                  <div className="mt-4 space-y-2">
                    <p className="text-sm font-semibold text-slate-900">Agenda</p>
                    <p className="text-sm leading-6 text-slate-600">{schedule.event.description}</p>
                  </div>
                </div>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
};

export default ScheduleSection;
