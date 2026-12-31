import Image from "next/image";
import iconVerified from "@/assets/images/icon-verified-profiles.png";
import iconCaste from "@/assets/images/icon-caste-matchmaking.png";
import iconRelationship from "@/assets/images/icon-relationship-support.png";

const features = [
  { icon: iconVerified, title: "Verified", text: "profiles" },
  { icon: iconCaste, title: "Caste-based", text: "matchmaking" },
  { icon: iconRelationship, title: "Relationship", text: "Manager Support" },
];

export default function FeatureSection() {
  return (
    <section className="bg-white px-6 pt-8 pb-20">
      <h2 className="mb-12 text-center text-[25px] font-normal text-black">
        What makes{" "}
        <span className="font-serif font-bold text-[#dc1739]">
          Shubha Kalyana
        </span>{" "}
        Different?
      </h2>

      <div className="mx-auto flex max-w-[720px] justify-center gap-10">
        {features.map((item) => (
          <div
            key={item.title}
            className="flex h-[118px] w-[160px] flex-col items-center justify-center rounded border border-[#d9d9d9] bg-[#fafafa] px-4 py-5 text-center"
          >
            <Image
              src={item.icon}
              alt={item.title}
              className="mb-3 h-7 w-7 object-contain"
            />
            <p className="text-[12px] leading-[16px] text-black">
              {item.title}
              <br />
              {item.text}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}