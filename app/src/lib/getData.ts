import eventData from "../data/categories/event.json";
import type {
    EventJSON,
    HeaderVariant,
    BannerVariant,
    PopularEventsVariant,
    PopularEventItem,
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
    TeamMember,
    GlobalPresenceVariant,
    CareersVariant,
    AwardsPageVariant,
    PrivacyPolicyVariant,
    TermsConditionVariant,
    TrustVariant,
    EventDetailVariant,
} from "../types/event";

const data = eventData as unknown as EventJSON;

const getSectionVariant = <T>(sectionKey: keyof typeof data.Event.sections, variantKey: string): T => {
    // @ts-ignore
    return data.Event.sections[sectionKey]?.variants?.[variantKey] as T;
};

export const getHeaderData = (): HeaderVariant => getSectionVariant<HeaderVariant>("Header", "EventHeader1");
export const getBusinessHeaderData = (): HeaderVariant => getSectionVariant<HeaderVariant>("Header", "BusinessHeader1");
export const getBannerData = (): BannerVariant => getSectionVariant<BannerVariant>("Banner", "BusinessBanner2");
export const getEventCategoriesData = (): EventCategoryVariant => getSectionVariant<EventCategoryVariant>("EventCategories", "EventCategories1");
export const getPopularEventsData = (): PopularEventsVariant => getSectionVariant<PopularEventsVariant>("PopularEvents", "PopularEvents1");
export const getAwardsData = (): AwardsVariant | undefined => getSectionVariant<AwardsVariant>("Awards", "EventAwards1");
export const getWhyChooseUsData = (): WhyChooseUsVariant | undefined => getSectionVariant<WhyChooseUsVariant>("WhyChooseUs", "EventWhyChooseUs1");
export const getScheduleData = (): ScheduleVariant[] => [getSectionVariant<ScheduleVariant>("Schedule", "Schedule1")];
export const getSpeakersData = (): SpeakersVariant => getSectionVariant<SpeakersVariant>("Speakers", "Speakers1");
export const getAboutData = (): AboutVariant => getSectionVariant<AboutVariant>("About", "BusinessAbout1");
export const getAboutUsPageData = (): AboutUsPageVariant => getSectionVariant<AboutUsPageVariant>("AboutUsPage", "EventAboutUsPage1");
export const getGalleryData = (): GalleryVariant | undefined => getSectionVariant<GalleryVariant>("Gallery", "EventGallery1");
export const getBlogData = (): BlogVariant | undefined => getSectionVariant<BlogVariant>("Blog", "EventBlog1");
export const getBlogDetailsData = (id?: string): BlogDetailsVariant | undefined => {
    const key = id || "EventBlogDetails1";
    return getSectionVariant<BlogDetailsVariant>("BlogDetails", key);
};
export const getCaseStudyData = (): CaseStudyVariant | undefined => getSectionVariant<CaseStudyVariant>("CaseStudy", "EventCaseStudy1");
export const getContactData = (): ContactVariant | undefined => getSectionVariant<ContactVariant>("Contact", "EventContact1");
export const getSupportData = (): SupportVariant => getSectionVariant<SupportVariant>("Support", "EventSupport1");
export const getFAQData = (): FAQVariant | undefined => getSectionVariant<FAQVariant>("FAQ", "EventFAQ1");
export const getTestimonialsData = (): TestimonialVariant => getSectionVariant<TestimonialVariant>("Testimonial", "BusinessTestimonial1");
export const getFooterData = (): FooterVariant => getSectionVariant<FooterVariant>("Footer", "EventFooter1");
export const getOurStoryData = (): OurStoryVariant => getSectionVariant<OurStoryVariant>("OurStory", "EventOurStory1");
export const getVisionMissionData = (): VisionMissionVariant => getSectionVariant<VisionMissionVariant>("VisionMission", "EventVisionMission1");
export const getTeamsData = (): TeamsVariant => getSectionVariant<TeamsVariant>("Teams", "EventTeams1");
export const getGlobalPresenceData = (): GlobalPresenceVariant => getSectionVariant<GlobalPresenceVariant>("GlobalPresence", "EventGlobalPresence1");
export const getCareersData = (): CareersVariant => getSectionVariant<CareersVariant>("Careers", "EventCareers1");
export const getAwardsPageData = (): AwardsPageVariant => getSectionVariant<AwardsPageVariant>("AwardsPage", "EventAwardsPage1");
export const getPrivacyPolicyData = (): PrivacyPolicyVariant | undefined => getSectionVariant<PrivacyPolicyVariant>("PrivacyPolicy", "EventPrivacyPolicy1");
export const getTermsConditionData = (): TermsConditionVariant | undefined => getSectionVariant<TermsConditionVariant>("TermsCondition", "EventTermsCondition1");
export const getTrustData = (): TrustVariant | undefined => getSectionVariant<TrustVariant>("Trust", "EventTrust1");

export const getEventCategoryDetailsData = (categoryKey: string): EventDetailVariant | undefined => {
    return getSectionVariant<EventDetailVariant>("EventCategoryDetails", categoryKey);
};

export const getPageComponentsData = (template: string, pageName: string) => {
    return data.Event.templateComponents?.[template]?.pages?.[pageName]?.components || [];
};

export const getTeamMemberData = (id: string): TeamMember | undefined => {
    const teams = getTeamsData();
    return (teams.members ?? []).find(
        (member) => member.id === id || 
                    member.name?.toLowerCase().replace(/\s+/g, "-") === id
    );
};

export const getPopularEventData = (id: string): PopularEventItem | undefined => {
    const popularEvents = getPopularEventsData();
    return (popularEvents.events ?? []).find(
        (event) => event.id === id || 
                    event.title?.toLowerCase().replace(/\s+/g, "-").replace(/[^a-z0-9-]/g, "") === id
    );
};
