import { getTeamMemberData, getTeamsData } from "../../lib/getData";
import Banner from "../../ui/banner";
import TeamDetailsSection from "../../components/layout/teamdetails/TeamDetailsSection";
import type { BannerSection } from "../../types/event";

interface PageProps {
  searchParams: Promise<{ id?: string }> | { id?: string };
}

const TeamDetailsPage = async ({ searchParams }: PageProps) => {
  const resolvedParams = searchParams ? await searchParams : {};
  const id = resolvedParams?.id;

  if (!id) {
    return (
      <main className="min-h-screen flex items-center justify-center bg-white font-sans text-slate-900">
        <div className="text-center">
          <h2 className="text-2xl font-bold mb-2">Member ID is missing</h2>
          <p className="text-slate-500 text-sm">Please specify a valid team member ID in the URL.</p>
        </div>
      </main>
    );
  }

  const member = getTeamMemberData(id);
  if (!member) {
    return (
      <main className="min-h-screen flex items-center justify-center bg-white font-sans text-slate-900">
        <div className="text-center">
          <h2 className="text-2xl font-bold mb-2">Member Not Found</h2>
          <p className="text-slate-500 text-sm">We dont find a team member with the ID: {id}</p>
        </div>
      </main>
    );
  }

  const teamsData = getTeamsData();
  const bannerData: BannerSection = {
    title: member.name,
    subtitle: member.role,
    backgroundImage: member.backgroundImage || member.image || teamsData.heroImage || "",
    breadcrumb: [
      { label: "Home", href: "/" },
      { label: "Teams", href: "/src/pages/teams" },
      { label: member.name || "Details" }
    ]
  };

  return (
    <main className="font-sans text-slate-900 min-h-screen">
      <Banner data={bannerData} />
      <TeamDetailsSection member={member} />
    </main>
  );
};

export default TeamDetailsPage;
