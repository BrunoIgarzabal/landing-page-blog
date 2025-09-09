import { PropsWithChildren } from "react";

export function AvatarTitle({ children }: PropsWithChildren) {
  return <strong className="text-body-sm text-gray-200">{children}</strong>;
}
