import Image from "next/image";
import qrCode from "@/assets/images/qr-code.png";

export default function QRCode() {
  return (
    <Image
      src={qrCode}
      alt="QR Code"
      width={150}
      height={150}
      className="object-contain"
    />
  );
}