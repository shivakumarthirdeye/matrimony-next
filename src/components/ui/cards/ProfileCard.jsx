import Image from "next/image";

export default function ProfileCard({ profile }) {
  return (
    <div className="border rounded-xl overflow-hidden bg-white hover:shadow-md transition">

      {/* IMAGE */}
      <div className="relative w-full h-56 bg-gray-100">
        <Image
          src={profile.image}
          alt={profile.name}
          fill
          className="object-cover"
        />
      </div>

      {/* INFO */}
      <div className="p-4">
        <h3 className="font-semibold text-lg">
          {profile.name}
        </h3>

        <p className="text-sm text-gray-500">
          {profile.age} yrs • {profile.caste}
        </p>

        <p className="text-sm text-gray-500">
          {profile.location}
        </p>

        <button className="mt-3 w-full bg-red-600 text-white py-2 rounded-md">
          View Profile
        </button>
      </div>
    </div>
  );
}