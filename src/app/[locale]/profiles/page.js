import { getProfiles } from "@/services/profile.service";
import ProfileCard from "@/components/ui/cards/ProfileCard";
import ProfileFilterSection from "@/components/sections/ProfileFilterSection";

export const dynamic = "force-dynamic";

export default async function ProfilesPage({ searchParams }) {
  const page = searchParams?.page || 1;

  const data = await getProfiles({
    page,
    limit: 12,
    caste: searchParams?.caste,
    ageMin: searchParams?.ageMin,
    ageMax: searchParams?.ageMax,
  });

  return (
    <main className="max-w-6xl mx-auto p-6">

      <h1 className="text-2xl font-bold mb-6">
        Browse Profiles
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">

        {/* FILTERS */}
        <div className="md:col-span-1">
          <ProfileFilterSection />
        </div>

        {/* PROFILES GRID */}
        <div className="md:col-span-3">

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {data.data.map((profile) => (
              <ProfileCard key={profile.id} profile={profile} />
            ))}
          </div>

          {/* PAGINATION */}
          <div className="flex justify-center gap-4 mt-8">
            <a href={`?page=${Number(page) - 1}`} className="px-4 py-2 border rounded">
              Prev
            </a>

            <a href={`?page=${Number(page) + 1}`} className="px-4 py-2 border rounded">
              Next
            </a>
          </div>

        </div>

      </div>

    </main>
  );
}
