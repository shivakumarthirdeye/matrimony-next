"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { useState } from "react";

const CASTES = ["Brahmin", "Lingayat", "Vokkaliga", "Jain", "Muslim"];
// Option values are sent to the API as-is; only the visible label differs.
const CASTE_LABELS = { Lingayat: "Lingayatha" };

export default function ProfileFilterSection() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const [caste, setCaste] = useState(searchParams.get("caste") || "");
  const [ageMin, setAgeMin] = useState(searchParams.get("ageMin") || "");
  const [ageMax, setAgeMax] = useState(searchParams.get("ageMax") || "");

  const applyFilters = () => {
    const params = new URLSearchParams();

    if (caste) params.set("caste", caste);
    if (ageMin) params.set("ageMin", ageMin);
    if (ageMax) params.set("ageMax", ageMax);

    router.push(`/profiles?${params.toString()}`);
  };

  const clearFilters = () => {
    setCaste("");
    setAgeMin("");
    setAgeMax("");
    router.push("/profiles");
  };

  return (
    <div className="p-4 border rounded-xl bg-white space-y-4">

      {/* CASTE */}
      <div>
        <label className="text-sm font-medium">Caste</label>
        <select
          className="w-full border p-2 rounded mt-1"
          value={caste}
          onChange={(e) => setCaste(e.target.value)}
        >
          <option value="">All</option>
          {CASTES.map((c) => (
            <option key={c} value={c}>{CASTE_LABELS[c] || c}</option>
          ))}
        </select>
      </div>

      {/* AGE */}
      <div className="flex gap-2">
        <input
          placeholder="Min Age"
          type="number"
          className="w-full border p-2 rounded"
          value={ageMin}
          onChange={(e) => setAgeMin(e.target.value)}
        />

        <input
          placeholder="Max Age"
          type="number"
          className="w-full border p-2 rounded"
          value={ageMax}
          onChange={(e) => setAgeMax(e.target.value)}
        />
      </div>

      {/* ACTIONS */}
      <div className="flex gap-2">
        <button
          onClick={applyFilters}
          className="bg-red-600 text-white px-4 py-2 rounded w-full"
        >
          Apply
        </button>

        <button
          onClick={clearFilters}
          className="border px-4 py-2 rounded w-full"
        >
          Reset
        </button>
      </div>

    </div>
  );
}