"use client";

import { cn } from "@/lib/utils";
import { usePathname } from "next/navigation";
import Link, { LinkProps } from "next/link";
import { PropsWithChildren } from "react";

interface IActiveLinkProps extends PropsWithChildren, LinkProps {}

export function ActiveLink({ children, href, ...props }: IActiveLinkProps) {
  const linkPath = (typeof href === "string" ? href : href.pathname) ?? "";
  const pathname = usePathname();
  const isActive =
    pathname === linkPath || pathname?.startsWith(`${linkPath}/`);

  return (
    <Link
      {...props}
      href={href}
      className={cn(
        "text-action-sm transition-colors hover:text-blue-500",
        isActive ? "text-blue-200" : "text-gray-100"
      )}
    >
      {children}
    </Link>
  );
}
