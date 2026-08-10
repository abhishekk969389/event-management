// Generated types based on app/src/data/categories/event.json

export type Button = {
	label: string;
	href?: string;
	variant?: string;
	icon?: string;
};

export interface BannerSection {
	pretitle?: string;
	title?: string;
	subtitle?: string;
	backgroundImage?: string;
	breadcrumb?: BreadcrumbItem[];
	ctaLabel?: string;
	ctaHref?: string;
	hero?: {
		title?: string;
		subtitle?: string;
		backgroundImage?: string;
	};
}

export type MenuItem = {
	label: string;
	href: string;
	badge?: string;
	active?: boolean;
	children?: {
		label: string;
		href: string;
	}[];
};

export type HeaderLogo = {
	text1?: string;
	text2?: string;
	text3?: string;
	text4?: string;
};

export interface HeaderVariant {
	logoImage?: string;
	logo?: string | HeaderLogo;
	logoTag?: string;
	menu?: MenuItem[];
	button?: Button;
	buttons?: Button[];
}

export interface BannerSlide {
	image?: string;
	video?: string;
	alt?: string;
	title?: string;
	desc?: string;
	button?: Button;
}

export interface BannerVariant {
	backgroundImage?: string;
	backgroundImageTitle?: string;
	backgroundVideo?: string;
	bannerBackgroundMode?: string;
	bannerHeight?: number;
	badge?: string;
	decorativeNumber?: string;
	pretitle?: string;
	title?: string;
	desc?: string;
	buttons?: Button[];
	bannerSlides?: BannerSlide[];
}

export interface MarqueeVariant {
	text: string[];
}

export interface AboutFeature {
	icon?: string;
	title?: string;
	desc?: string;
}

export interface AboutStat {
	icon?: string;
	value?: string;
	label?: string;
}

export interface AboutStat1 {
	value?: string;
	label?: string;
}

export interface AboutVariant {
	extraDesc: import("react").JSX.Element;
	pretitle?: string;
	title?: string;
	subtitle?: string;
	desc?: string;
	desc2?: string;
	backgroundImage?: string;
	backgroundImageTitle?: string;
	sideImage?: string;
	sideImageTitle?: string;
	features?: AboutFeature[];
	stats?: AboutStat[];
	quote?: string;
	philosophyTitle?: string;
	philosophyDesc?: string;
	buttons?: Button[];
	image2?: string;
	stats1?: AboutStat1[];
}

export interface AboutUsPageStat {
	value?: string;
	label?: string;
	desc?: string;
}

export interface AboutUsPageValue {
	icon?: string;
	title?: string;
	desc?: string;
}

export interface AboutUsPageVariant {
	pretitle?: string;
	title?: string;
	subtitle?: string;
	description?: string;
	description2?: string;
	backgroundImage?: string;
	image?: string;
	imageAlt?: string;
	quote?: string;
	stats?: AboutUsPageStat[];
	values?: AboutUsPageValue[];
	breadcrumb?: BreadcrumbItem[];
	ctaLabel?: string;
	ctaHref?: string;
	description1?: string;
	description3?: string;

	image2?: string;
	image2Alt?: string;

	quoteAuthor?: string;
	quoteRole?: string;
		cta?: AboutUsPageCTA;
}

export interface EventCategoryItem {
	badge?: string;
	title?: string;
	description?: string;
	image?: string;
	imageAlt?: string;
	href?: string;
}

export interface EventCTAItem {
	label?: string;
	value?: string;
}

export interface EventCategoryVariant {
	pretitle?: string;
	title?: string;
	subtitle?: string;
	description?: string;
	heroImage?: string;
	heroImageAlt?: string;
	heroButton?: Button;
	ctaTitle?: string;
	ctaDescription?: string;
	ctaButton?: Button;
	ctaItems?: EventCTAItem[];
	items?: EventCategoryItem[];
	breadcrumb?: BreadcrumbItem[];
}

export interface ProductItem {
	category?: string;
	title?: string;
	desc?: string;
	image?: string;
	alt?: string;
}

export interface ProductVariant {
	pretitle?: string;
	title?: string;
	highlightedText?: string;
	productInfoDesc?: string;
	productItems?: ProductItem[];
	productFeatures?: { label?: string; price?: string }[];
	productSlides?: (ProductItem & { button?: Button })[];
	buttons?: Button[];
}

export interface StatsVariant {
	pretitle?: string;
	title?: string;
	desc?: string;
	stats?: { value?: string; label?: string }[];
	backgroundImage?: string;
	backgroundImageTitle?: string;
}

export interface TestimonialItem {
	address: import("react").JSX.Element;
	quote?: string;
	initials?: string;
	name?: string;
	role?: string;
	image?: string;
	rating?: string;
}

export interface TestimonialVariant {
	description: import("react").JSX.Element;
	pretitle?: string;
	title?: string;
	desc?: string;
	testimonialNav?: {
		prevIcon?: string;
		nextIcon?: string;
	};
	testimonialItems?: TestimonialItem[];
}

export interface FooterLink {
	label?: string;
	href?: string;
}

export interface FooterColumn {
	title?: string;
	links?: FooterLink[];
}

export interface FooterVariant {
	logo?: string;
	logoImage?: string;
	logoImageTitle?: string;
	logoTag?: string;
	desc?: string;
	footerBackgroundType?: string;
	footerBackgroundColor?: string;
	footerTextColor?: string;
	footerMutedTextColor?: string;
	footerSocialLinks?: FooterLink[];
	footerColumns?: FooterColumn[];
	footerContact?: { location?: string; email?: string; phone?: string };
	footerLegalLinks?: FooterLink[];
	whatsappLink?: string;
	callLink?: string;
	footerSubscribe?: { title?: string; description?: string; placeholder?: string; buttonText?: string };
	copyrightText?: string;
}

export interface PopularEventItem {
	id?: string;
	image?: string;
	seats?: string;
	date?: string;
	location?: string;
	title?: string;
	description?: string;
	link?: string;
	category?: string;
	longDescription?: string;
	time?: string;
	price?: string;
	organizer?: string;
	highlights?: string[];
}

export interface PopularEventsVariant {
	pretitle?: string;
	title?: string;
	description?: string;
	categories?: string[];
	buttonLabel?: string;
	buttonIcon?: string;
	events?: PopularEventItem[];
	aboutTitle?: string;
	highlightsTitle?: string;
	summaryTitle?: string;
	dateLabel?: string;
	timeLabel?: string;
	locationLabel?: string;
	seatsLabel?: string;
	priceLabel?: string;
	organizerLabel?: string;
	bookButtonLabel?: string;
	bookButtonHref?: string;
}

export interface WhyCard {
	icon?: string;
	number?: string;
	title?: string;
	description?: string;
	image?: string;
}

export interface WhyChooseUsVariant {
	pretitle?: string;
	title?: string;
	description?: string;
	cards?: WhyCard[];
}

export interface AwardItem {
	icon?: string;
	value?: string;
	title?: string;
	description?: string;
}

export interface AwardsVariant {
	pretitle?: string;
	title?: string;
	description?: string;
	items?: AwardItem[];
}

export interface AwardsPageStat {
	value?: string;
	label?: string;
}

export interface AwardsPageFeatured {
	year?: string;
	title?: string;
	body?: string;
	description?: string;
	image?: string;
	imageAlt?: string;
}

export interface AwardsPageItem {
	year?: string;
	title?: string;
	body?: string;
	category?: string;
	icon?: string;
	description?: string;
}

export interface AwardsPagePressLogo {
	name?: string;
	icon?: string;
}

export interface AwardsPageVariant {
	pretitle?: string;
	title?: string;
	subtitle?: string;
	heroImage?: string;
	heroImageAlt?: string;
	stats?: AwardsPageStat[];
	featuredAward?: AwardsPageFeatured;
	awards?: AwardsPageItem[];
	pressTitle?: string;
	pressLogos?: AwardsPagePressLogo[];
	breadcrumb?: BreadcrumbItem[];
	quote?: string;
	quoteAuthor?: string;
}

export interface TeamMemberSocial {
	linkedin?: string;
	twitter?: string;
	instagram?: string;
}

export interface TeamMember {
  backgroundImage: string | undefined;
	id?: string;
	name?: string;
	role?: string;
	department?: string;
	image?: string;
	bio?: string;
	social?: TeamMemberSocial;
	email?: string;
	phone?: string;
	skills?: string[];
	longBio?: string;
	stats?: { label: string; value: string }[];
}

export interface TeamDepartment {
	label?: string;
	value?: string;
}

export interface TeamStat {
	value?: string;
	label?: string;
}

export interface TeamsVariant {
	pretitle?: string;
	title?: string;
	subtitle?: string;
	heroImage?: string;
	heroImageAlt?: string;
	description?: string;
	departments?: TeamDepartment[];
	members?: TeamMember[];
	stats?: TeamStat[];
	breadcrumb?: BreadcrumbItem[];
	quote?: string;
	quoteAuthor?: string;
	joinTitle?: string;
	joinDescription?: string;
	joinButton?: Button;
	joinButton1?: Button;
}

export interface VisionMissionPoint {
	icon?: string;
	text?: string;
}

export interface VisionMissionSide {
	pretitle?: string;
	title?: string;
	description?: string;
	detail?: string;
	image?: string;
	imageAlt?: string;
	points?: VisionMissionPoint[];
}

export interface VisionMissionBelief {
	icon?: string;
	title?: string;
	description?: string;
}

export interface VisionMissionStat {
	value?: string;
	label?: string;
}

export interface VisionMissionVariant {
	pretitle?: string;
	title?: string;
	subtitle?: string;
	heroImage?: string;
	heroImageAlt?: string;
	vision?: VisionMissionSide;
	mission?: VisionMissionSide;
	coreBeliefs?: VisionMissionBelief[];
	stats?: VisionMissionStat[];
	breadcrumb?: BreadcrumbItem[];
	quote?: string;
	quoteAuthor?: string;
}

export interface OurStoryMilestone {
	year?: string;
	title?: string;
	description?: string;
}

export interface OurStoryValue {
	icon?: string;
	title?: string;
	description?: string;
	detail?: string;
}

export interface OurStoryStat {
	value?: string;
	label?: string;
}

export interface OurStoryVariant {
	pretitle?: string;
	title?: string;
	subtitle?: string;
	description?: string;
	description2?: string;
	image?: string;
	backgroundimage?: string;
	imageAlt?: string;
	quote?: string;
	milestones?: OurStoryMilestone[];
	values?: OurStoryValue[];
	valuesTitle?: string;
	valuesPretitle?: string;
	valuesDescription?: string;
	valuesImage?: string;
	valuesImageAlt?: string;
	stats?: OurStoryStat[];
	breadcrumb?: BreadcrumbItem[];
	button?: Button;
}

export interface GlobalPresenceStat {
	value?: string;
	label?: string;
}

export interface GlobalPresenceRegion {
	icon?: string;
	title?: string;
	description?: string;
}

export interface GlobalPresenceFeature {
	title?: string;
	description?: string;
}

export interface GlobalPresenceVariant {
	pretitle?: string;
	title?: string;
	subtitle?: string;
	description?: string;
	heroImage?: string;
	heroImageAlt?: string;
	stats?: GlobalPresenceStat[];
	regions?: GlobalPresenceRegion[];
	features?: GlobalPresenceFeature[];
	breadcrumb?: BreadcrumbItem[];
	worldImage?: string;
	worldImageAlt?: string;
	quote?: string;
	quoteAuthor?: string;
	ctaLabel?: string;
	ctaHref?: string;
}

export interface CareersStat {
	value?: string;
	label?: string;
}

export interface CareersApplyForm {
	title?: string;
	subtitle?: string;
	locations?: string[];
	noticePeriods?: string[];
	submitLabel?: string;
	successTitle?: string;
	successDescription?: string;
	backToCareersLabel?: string;
	homeLabel?: string;
	jobDetailsTitle?: string;
	whyJoinUsTitle?: string;
}

export interface CareersRole {
	id?: string;
	title?: string;
	location?: string;
	type?: string;
	description?: string;
	applyHref?: string;
	department?: string;
	experience?: string;
	postedOn?: string;
}

export interface CareersFeature {
	title?: string;
	description?: string;
}

export interface CareersCulturePoint {
	title?: string;
	description?: string;
}

export interface WhyJoinUsItem {
	title?: string;
	description?: string;
	icon?: string;
}

export interface CareersVariant {
	pretitle?: string;
	title?: string;
	subtitle?: string;
	description?: string;
	heroImage?: string;
	heroImageAlt?: string;
	stats?: CareersStat[];
	roles?: CareersRole[];
	benefits?: CareersFeature[];
	culture?: CareersCulturePoint[];
	breadcrumb?: BreadcrumbItem[];
	quote?: string;
	quoteAuthor?: string;
	ctaLabel?: string;
	ctaHref?: string;
	whyJoinUs?: WhyJoinUsItem[];
	applyForm?: CareersApplyForm;
}

export interface SupportFeature {
	icon?: string;
	title?: string;
	description?: string;
}

export interface SupportStepItem {
	title?: string;
	description?: string;
}

export interface SupportVariant {
	pretitle?: string;
	title?: string;
	description?: string;
	backgroundImage?: string;
	heroSubtitle?: string;
	supportOptions?: SupportFeature[];
	processTitle?: string;
	processItems?: SupportStepItem[];
	breadcrumb?: BreadcrumbItem[];
	ctaLabel?: string;
	ctaHref?: string;
}

export interface FAQItem {
	question?: string;
	answer?: string;
}

export interface FAQVariant {
	pretitle?: string;
	title?: string;
	description?: string;
	items?: FAQItem[];
}

export interface GalleryImage {
	src?: string;
	alt?: string;
	label?: string;
	title?: string;
	description?: string;
	icon?: string;
}

export interface GalleryCard {
	title?: string;
	subtitle?: string;
	badge?: string;
	description?: string;
	image?: string;
	href?: string;
}

export interface GalleryVariant {
	categories: string;
	pretitle?: string;
	subtitle?: string;
	title?: string;
	description?: string;
	tabs?: string[];
	cards?: GalleryCard[];
	backgroundImage?: string;
	images?: GalleryImage[];
	breadcrumb?: BreadcrumbItem[];
	cta?: Button;
	noImagesLabel?: string;
	closeButtonLabel?: string;
	loadingLabel?: string;
	prevAriaLabel?: string;
	nextAriaLabel?: string;
	closeAriaLabel?: string;
}

export interface BlogPost {
	image?: string;
	alt?: string;
	label?: string;
	title?: string;
	description?: string;
	date?: string;
	readTime?: string;
	link?: string;
}

export interface BlogDetailsContentBlock {
	type?: "paragraph" | "heading" | "quote" | "list";
	text?: string;
	items?: string[];
}

export interface BlogDetailsHighlight {
	title?: string;
	description?: string;
}

export interface BlogDetailsBottomSection {
	pretitle?: string;
	title?: string;
	description?: string;
	image?: string;
	imageAlt?: string;
}

export interface CaseStudyHighlight {
	title?: string;
	description?: string;
}

export interface CaseStudyStat {
	value?: string;
	label?: string;
}

export interface CaseStudyProjectPoint {
	title?: string;
	description?: string;
}

export interface CaseStudyVariant {
	pretitle?: string;
	title?: string;
	description?: string;
	heroBackground?: string;
	featuredImage?: string;
	featuredImageAlt?: string;
	stats?: CaseStudyStat[];
	highlights?: CaseStudyHighlight[];
	projectTitle?: string;
	projectDescription?: string;
	projectPoints?: CaseStudyProjectPoint[];
	breadcrumb?: BreadcrumbItem[];
	ctaLabel?: string;
	ctaHref?: string;
}

export interface BlogDetailsVariant {
	pretitle?: string;
	title?: string;
	description?: string;
	heroBackground?: string;
	featuredImage?: string;
	featuredImageAlt?: string;
	category?: string;
	author?: string;
	date?: string;
	readTime?: string;
	content?: BlogDetailsContentBlock[];
	highlights?: BlogDetailsHighlight[];
	breadcrumb?: BreadcrumbItem[];
	bottomSection?: BlogDetailsBottomSection;
	relatedTitle?: string;
	relatedPosts?: BlogPost[];
}

export interface BlogVariant {
	pretitle?: string;
	title?: string;
	description?: string;
	buttonLabel?: string;
	buttonIcon?: string;
	posts?: BlogPost[];
	breadcrumb?: BreadcrumbItem[];

}

export interface ContactItem {
	icon?: string;
	label?: string;
	value?: string;
}

export interface ContactFeature {
	icon?: string;
	title?: string;
	description?: string;
}

export interface ContactCta {
	label?: string;
	href?: string;
	icon?: string;
}

export interface ContactLeftContent {
	badge?: string;
	title?: string;
	description?: string;
	features?: ContactFeature[];
	cta?: ContactCta;
	hours?: string;
}

export interface ContactForm {
	namePlaceholder?: string;
	emailPlaceholder?: string;
	subjectPlaceholder?: string;
	messagePlaceholder?: string;
	buttonLabel?: string;
	buttonIcon?: string;
}

export interface ContactVariant {
	pretitle?: string;
	title?: string;
	subtitle?: string;
	description?: string;
	backgroundImage?: string;
	contactItems?: ContactItem[];
	leftContent?: ContactLeftContent;
	breadcrumb?: BreadcrumbItem[];
	form?: ContactForm;
}

export interface ScheduleEvent {
	time?: string;
	room?: string;
	speaker?: { name?: string; role?: string; image?: string };
	topicTitle?: string;
	description?: string;
	topics?: string[];
}

export interface ScheduleVariant {
	pretitle?: string;
	title?: string;
	currentDate?: string;
	event?: ScheduleEvent;
}

export interface SpeakersVariant {
	pretitle?: string;
	title?: string;
	description?: string;
	items?: { image?: string; name?: string; role?: string }[];
}

export interface Sections {
	Header?: { variants: Record<string, HeaderVariant> };
	Banner?: { variants: Record<string, BannerVariant> };
	Marquee?: { variants: Record<string, MarqueeVariant> };
	About?: { variants: Record<string, AboutVariant> };
	AboutUsPage?: { variants: Record<string, AboutUsPageVariant> };
	Product?: { variants: Record<string, ProductVariant> };
	Stats?: { variants: Record<string, StatsVariant> };
	Testimonial?: { variants: Record<string, TestimonialVariant> };
	Footer?: { variants: Record<string, FooterVariant> };
	PopularEvents?: { variants: Record<string, PopularEventsVariant> };
	EventCategories?: { variants: Record<string, EventCategoryVariant> };
	WhyChooseUs?: { variants: Record<string, WhyChooseUsVariant> };
	Awards?: { variants: Record<string, AwardsVariant> };
	Gallery?: { variants: Record<string, GalleryVariant> };
	Blog?: { variants: Record<string, BlogVariant> };
	BlogDetails?: { variants: Record<string, BlogDetailsVariant> };
	CaseStudy?: { variants: Record<string, CaseStudyVariant> };
	Contact?: { variants: Record<string, ContactVariant> };
	Schedule?: { variants: Record<string, ScheduleVariant> };
	Speakers?: { variants: Record<string, SpeakersVariant> };
	Support?: { variants: Record<string, SupportVariant> };
	FAQ?: { variants: Record<string, FAQVariant> };
	OurStory?: { variants: Record<string, OurStoryVariant> };
	VisionMission?: { variants: Record<string, VisionMissionVariant> };
	Teams?: { variants: Record<string, TeamsVariant> };
	GlobalPresence?: { variants: Record<string, GlobalPresenceVariant> };
	Careers?: { variants: Record<string, CareersVariant> };
	AwardsPage?: { variants: Record<string, AwardsPageVariant> };
	PrivacyPolicy?: {
		variants: Record<string, PrivacyPolicyVariant>;
	};

	TermsCondition?: {
		variants: Record<string, TermsConditionVariant>;
	};
	Trust?: {
		variants: Record<string, TrustVariant>;
	};
	EventCategoryDetails?: {
		variants: Record<string, EventDetailVariant>;
	};
	// Allow other sections not explicitly typed
	[key: string]: unknown;
}

export interface TemplateComponentItem {
    key: string;
    component: string;
}

export interface TemplatePage {
    expand?: string;
    components: TemplateComponentItem[];
}

export interface TemplateData {
    shared?: Record<string, string>;
    pages?: Record<string, TemplatePage>;
    // [key: string]: any;
}

export interface TemplateComponentItem {
    key: string;
    component: string;
}

export interface TemplatePage {
    expand?: string;
    components: TemplateComponentItem[];
}


export interface CategoryData {
    templateComponents?: Record<string, TemplateData>;
    sections: Sections;
}

export interface EventJSON {
    Event: CategoryData;
}



export interface PrivacyPolicyContact {
	email?: string;
	phone?: string;
	address?: string;
}




export interface PrivacyPolicySection {
	title: string;
	content: string[];
}

export interface PrivacyPolicyHero {
	title: string;
	subtitle: string;
	backgroundImage: string;
}

export interface PrivacyPolicyVariant {
	hero: PrivacyPolicyHero;
	lastUpdated: string;
	introduction: string;
	sections: PrivacyPolicySection[];
	breadcrumb?: BreadcrumbItem[];
}


export interface TermsConditionSection {
	title: string;
	content: string[];
}

export interface TermsConditionHero {
	title: string;
	subtitle: string;
	backgroundImage: string;
}

export interface TermsConditionVariant {
	hero: TermsConditionHero;
	lastUpdated: string;
	introduction: string;
	sections: TermsConditionSection[];
	breadcrumb?: BreadcrumbItem[];
}


export interface BreadcrumbItem {
	label: string;
	href?: string;
}


export interface TrustItem {
	title?: string;
	description?: string;
	icon?: string;
}

export interface TrustVariant {
	pretitle?: string;
	title?: string;
	description?: string;
	items?: TrustItem[];
}


export interface AboutUsPageCTA {
	pretitle?: string;
	title?: string;
	description?: string;
	button?: Button;
}

export interface EventDetailFeature {
	icon?: string;
	title?: string;
	description?: string;
}

export interface EventDetailPackage {
	name?: string;
	price?: string;
	description?: string;
	features?: string[];
}

export interface EventDetailVariant {
	pretitle?: string;
	title?: string;
	description?: string;
	backgroundImage?: string;
	heroImage?: string;
	introTitle?: string;
	introDescription?: string;
	features?: EventDetailFeature[];
	packagesTitle?: string;
	packagesDescription?: string;
	packages?: EventDetailPackage[];
	breadcrumb?: BreadcrumbItem[];
}
