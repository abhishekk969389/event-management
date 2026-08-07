"use client";

import Link from "next/link";
import type { BannerSection } from "../types/event";

export default function Banner({ data }: { data: BannerSection }) {
	const title = data.hero?.title ?? data.title;
	const subtitle = data.hero?.subtitle ?? data.subtitle ?? (data as any).description;
	const backgroundImage = data.hero?.backgroundImage ?? data.backgroundImage;
	const breadcrumb = data.breadcrumb;

	return (
		<section
			className="relative w-full overflow-hidden py-22"
			style={
				backgroundImage
					? {
							backgroundImage: `url(${backgroundImage})`,
							backgroundSize: "cover",
							backgroundPosition: "center center",
							backgroundRepeat: "no-repeat",
						}
					: undefined
			}
		>

			<div className="mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8 ">
				<h1 className="mt-4 text-3xl sm:text-3xl md:text-4xl lg:text-5xl font-extrabold tracking-tight text-white">
					{title}
				</h1>
				{subtitle && (
					<p className="mt-2  sm:text-xl md:text-2xl text-slate-200 font-medium">
						{subtitle}
					</p>
				)}
				{breadcrumb && (
					<nav aria-label="Breadcrumb" className="mt-4">
						<ol className="flex items-center justify-center text-sm">
							{breadcrumb.map((item, index) => {
								const isLast = index === breadcrumb!.length - 1;

								return (
									<li key={index} className="flex items-center">
										{isLast ? (
											<span className="font-semibold text-white">
												{item.label}
											</span>
										) : (
											<Link
												href={item.href ?? "#"}
												className="text-slate-200 hover:text-pink-300 transition"
											>
												{item.label}
											</Link>
										)}

										{!isLast && <span className="mx-2 text-pink-300">|</span>}
									</li>
								);
							})}
						</ol>
					</nav>
				)}
			</div>
		</section>
	);
}

