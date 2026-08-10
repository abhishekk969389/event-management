import Image from "next/image";
import Link from "next/link";
import type { EventCategoryItem } from "../../../types/event";

export default function EventCategoryList({ items }: { items: EventCategoryItem[] }) {
  return (
    <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 mt-8 md:mt-10 lg:mt-14">
      <div className="space-y-10">
        {items.map((item: EventCategoryItem, index: number) => (
          <article
            key={`${item.title}-${index}`}
            className="grid items-start bg-[#fffafc] gap-8 rounded-[2rem] border border-[#f2dce3] bg-gradient-to-br from-white via-[#fffafc] to-[#fff3f7] p-5 shadow-sm shadow-[#f4d4e1] lg:grid-cols-[1.05fr_0.95fr] lg:gap-10 lg:p-8"
          >
            <div className={`relative overflow-hidden rounded-[1.5rem] ${index % 2 === 0 ? "lg:order-1" : "lg:order-2"}`}>
              {item.image && (
                <Image
                  src={item.image}
                  alt={item.imageAlt ?? item.title ?? "Event category"}
                  width={900}
                  height={670}
                  className="h-[300px] w-full object-cover sm:h-[340px]"
                />
              )}
            </div>

            <div className={`flex h-full flex-col justify-start gap-3 ${index % 2 === 0 ? "lg:order-2" : "lg:order-1"}`}>
              {item.badge && (
                <p className="inline-flex h-6 justify-center text-center w-50 rounded-full bg-[#fff1f5] px-3 py-1 text-xs font-semibold uppercase tracking-[0.3em] text-[#d61b58]">
                  {item.badge}
                </p>
              )}
              <h2 className=" text-2xl font-bold text-slate-900 sm:text-3xl">
                {item.title}
              </h2>
              <p className="max-w-2xl text-base leading-6 text-slate-600 sm:text-md">
                {item.description}
              </p>
              <Link
                href={item.href ?? "#"}
                className="mt-4 group inline-flex items-center gap-1.5 rounded-[20px] bg-[#d61b58] px-5 py-2 text-sm font-semibold text-white shadow-md transition duration-200 hover:bg-[#b01648] hover:shadow-lg w-fit"
              >
                View More
                <span aria-hidden="true" className="transition-transform duration-200 group-hover:translate-x-1">
                  →
                </span>
              </Link>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
