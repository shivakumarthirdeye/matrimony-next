import { useTranslations } from "next-intl";
import Image from "next/image";
import iconVerified from "@/assets/images/icon-verified-profiles.png";
import iconCaste from "@/assets/images/icon-caste-matchmaking.png";
import iconRelationship from "@/assets/images/icon-relationship-support.png";

const icons = [iconVerified, iconCaste, iconRelationship];

export default function FeatureSection({ titlePrefix, titleBrand, titleSuffix } = {}) {
  const t = useTranslations("Feature");
  const items = t.raw("items");
  const resolvedTitlePrefix = titlePrefix ?? t("titlePrefix");
  const resolvedTitleBrand = titleBrand ?? t("titleBrand");
  const resolvedTitleSuffix = titleSuffix ?? t("titleSuffix");

  return (
    <section className="w-full bg-white px-4 pb-8 pt-2 sm:px-6 sm:py-8 lg:px-8">
      <div className="mx-auto w-full max-w-[1200px]">
        <h2 className="mx-auto mb-8 text-center text-[22px] font-normal leading-snug text-gray-900 sm:mb-12 sm:text-[28px]">
          {resolvedTitlePrefix}{" "}
          <span className="font-serif text-[28px] font-bold text-[#dc1739] sm:text-[44px]">
            {resolvedTitleBrand}
          </span>{" "}
          {resolvedTitleSuffix}
        </h2>

        <div className="mx-auto flex max-w-[1100px] flex-col gap-6 sm:flex-row sm:justify-between sm:gap-20">
          {items.map((item, index) => (
            <div
              key={`${item.line1}-${index}`}
              className="flex h-[150px] w-full flex-col items-start justify-center gap-4 rounded-xl border border-[#cfcfcf] bg-[#f5f5f5] px-6 py-8 text-start sm:w-[260px]"
            >
              <Image
                src={icons[index]}
                alt={item.line1}
                className="h-10 w-10 object-contain"
              />
              <p className="text-[17px] leading-[22px] text-gray-900">
                {item.line1}
                <br />
                {item.line2}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
