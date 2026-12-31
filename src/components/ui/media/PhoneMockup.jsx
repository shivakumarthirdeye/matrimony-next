import Image from "next/image";
import appMockup from "@/assets/images/app-mockup.webp";

export default function PhoneMockup() {
  return (
    <Image
      src={appMockup}
      alt="App Mockup"
      width={500}
      height={1000}
      className="object-contain"
    />
  );
}