import dns from "dns";
import createNextIntlPlugin from "next-intl/plugin";

dns.setDefaultResultOrder("ipv4first");
const withNextIntl = createNextIntlPlugin("./src/i18n/request.js");

/** @type {import("next").NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "matrimonys3-bucket.s3.ap-south-1.amazonaws.com",
      },
    ],
  },
};

export default withNextIntl(nextConfig);