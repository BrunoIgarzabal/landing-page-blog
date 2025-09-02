import { cn } from "@/lib/utils";
import Link, { LinkProps } from "next/link";
import { useRouter } from "next/router";
import { PropsWithChildren } from "react";

interface IActiveLinkProps extends PropsWithChildren, LinkProps {}

export function ActiveLink({ children, href, ...props }: IActiveLinkProps) {
  const router = useRouter();
  const isCurrentPath = router.asPath === href || router.asPath === props.as;

  return (
    <Link
      href={href}
      className={cn(
        "text-action-sm transition-colors hover:text-blue-500",
        isCurrentPath ? "text-blue-200" : "text-gray-100"
      )}
    >
      {children}
    </Link>
  );
}
