import Image from "next/image";
import logo from "../../../public/images/logo/budget-inn-logo.webp";

export function Logo({ className, preload }: { className?: string; preload?: boolean }) {
  return (
    <Image src={logo} alt="Budget Inn" sizes="180px" preload={preload} className={`w-auto ${className}`} />
  );
}
