import eventData from "../data/categories/event.json";
import type {
    EventJSON,
    HeaderVariant,
    BannerVariant,
    PopularEventsVariant,
    AwardsVariant,
    WhyChooseUsVariant,
    ScheduleVariant,
    SpeakersVariant,
    AboutVariant,
    AboutUsPageVariant,
    EventCategoryVariant,
    GalleryVariant,
    BlogVariant,
    BlogDetailsVariant,
    CaseStudyVariant,
    ContactVariant,
    SupportVariant,
    FAQVariant,
    TestimonialVariant,
    FooterVariant,
    OurStoryVariant,
    VisionMissionVariant,
    TeamsVariant,
    GlobalPresenceVariant,
    CareersVariant,
    AwardsPageVariant,
    PrivacyPolicyVariant,
    TermsConditionVariant,
    TrustVariant,
} from "../types/event";

const data = eventData as unknown as EventJSON;

export const getHeaderData = (): HeaderVariant => {
    // Returns the EventHeader1 variant data from the Event category
    return data.Event.sections.Header!.variants.EventHeader1;
};

// You can add more data fetching functions here as needed
export const getBannerData = (): BannerVariant => {
    const variants = data.Business.sections.Banner!.variants;
    return (variants.BusinessBanner2 ?? variants.BusinessBanner1) as BannerVariant;
};

export const getEventCategoriesData = (): EventCategoryVariant => {
    return data.Event.sections.EventCategories!.variants.EventCategories1;
};

export const getPopularEventsData = (): PopularEventsVariant => {
    return data.Event.sections.PopularEvents!.variants.PopularEvents1;
};

export const getAwardsData = (): AwardsVariant | undefined => {
    return data.Event.sections.Awards?.variants?.EventAwards1;
};

export const getWhyChooseUsData = (): WhyChooseUsVariant | undefined => {
    return data.Event.sections.WhyChooseUs?.variants?.EventWhyChooseUs1;
};

export const getScheduleData = (): ScheduleVariant[] => {
    return [data.Event.sections.Schedule!.variants.Schedule1];
};

export const getSpeakersData = (): SpeakersVariant => {
    return data.Event.sections.Speakers!.variants.Speakers1;
};

export const getAboutData = (): AboutVariant => {
    return data.Business.sections.About!.variants.BusinessAbout1;
};

export const getAboutUsPageData = (): AboutUsPageVariant => {
    return data.Event.sections.AboutUsPage?.variants?.EventAboutUsPage1 as AboutUsPageVariant;
};

export const getGalleryData = (): GalleryVariant | undefined => {
    return data.Event.sections.Gallery?.variants?.EventGallery1;
    console.log(Object.keys(data.Event.sections));
};

export const getBlogData = (): BlogVariant | undefined => {
    return data.Event.sections.Blog?.variants?.EventBlog1;
};

export const getBlogDetailsData = (): BlogDetailsVariant | undefined => {
    return data.Event.sections.BlogDetails?.variants?.EventBlogDetails1;
};

export const getCaseStudyData = (): CaseStudyVariant | undefined => {
    return data.Event.sections.CaseStudy?.variants?.EventCaseStudy1;
};

export const getContactData = (): ContactVariant | undefined => {
    return data.Event.sections.Contact?.variants?.EventContact1;
};

export const getSupportData = (): SupportVariant => {
    return data.Event.sections.Support!.variants.EventSupport1;
};

export const getFAQData = (): FAQVariant | undefined => {
    return data.Event.sections.FAQ?.variants.EventFAQ1;
};

export const getTestimonialsData = (): TestimonialVariant => {
    return data.Business.sections.Testimonial!.variants.BusinessTestimonial1;
};

export const getBusinessHeaderData = (): HeaderVariant => {
    return data.Business.sections.Header!.variants.BusinessHeader1;
};

export const getFooterData = (): FooterVariant => {
    return data.Event.sections.Footer!.variants.EventFooter1;
};

export const getOurStoryData = (): OurStoryVariant => {
    return data.Event.sections.OurStory!.variants.EventOurStory1;
};

export const getVisionMissionData = (): VisionMissionVariant => {
    return data.Event.sections.VisionMission!.variants.EventVisionMission1;
};

export const getTeamsData = (): TeamsVariant => {
    return data.Event.sections.Teams!.variants.EventTeams1;
};

export const getGlobalPresenceData = (): GlobalPresenceVariant => {
    return data.Event.sections.GlobalPresence!.variants.EventGlobalPresence1;
};

export const getCareersData = (): CareersVariant => {
    return data.Event.sections.Careers!.variants.EventCareers1;
};

export const getAwardsPageData = (): AwardsPageVariant => {
    return data.Event.sections.AwardsPage!.variants.EventAwardsPage1;
};


export const getPrivacyPolicyData = (): PrivacyPolicyVariant | undefined => {
    return data.Event.sections.PrivacyPolicy?.variants?.EventPrivacyPolicy1;
};

export const getTermsConditionData = (): TermsConditionVariant | undefined => {
    return data.Event.sections.TermsCondition?.variants?.EventTermsCondition1;
};

export const getTrustData = (): TrustVariant | undefined => {
    return data.Event.sections.Trust?.variants?.EventTrust1;
};