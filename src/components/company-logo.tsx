import Image from "next/image";
import type { ComponentType, SVGProps } from "react";

interface CompanyLogoProps {
  company: string;
  logo?: string | ComponentType<SVGProps<SVGSVGElement>>;
}

export function CompanyLogo({ company, logo }: CompanyLogoProps) {
  const Logo = typeof logo === "string" ? undefined : logo;

  return (
    <div className="relative flex size-9 shrink-0 items-center justify-center overflow-hidden rounded-full bg-muted shadow ring-2 ring-border md:size-10">
      {typeof logo === "string" ? (
        <Image
          src={logo}
          alt={company}
          fill
          sizes="40px"
          className="object-cover"
        />
      ) : Logo ? (
        <Logo className="size-4.5 text-foreground" />
      ) : (
        <span className="text-xs font-medium text-muted-foreground">
          {company.charAt(0)}
        </span>
      )}
    </div>
  );
}
