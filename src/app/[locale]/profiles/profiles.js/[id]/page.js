import { getProfileById } from "@/services/profile.service";

export default async function ProfileDetailPage({ params }) {
  const profile = await getProfileById(params.id);

  return (
    <main className="flex min-h-screen items-center px-4">
      <div className="mx-auto w-full max-w-2xl rounded-xl border bg-white p-4 sm:p-6">
        <div className="space-y-3">
          <h1 className="text-xl sm:text-2xl md:text-3xl">{profile.name}</h1>
          <p className="text-sm text-gray-500 sm:text-base">{profile.age} yrs • {profile.caste}</p>
          <p className="text-sm sm:text-base">{profile.location}</p>
          <div className="pt-4">
            <button type="button" className="rounded bg-red-600 px-4 py-2 font-medium text-white">
              Send Interest
            </button>
          </div>
        </div>
      </div>
    </main>
  );
}
