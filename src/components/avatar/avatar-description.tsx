import { PropsWithChildren } from "react";

export function AvatarDescription({ children }: PropsWithChildren) {
  return <div className="text-gray-300 text-body-xs">{children}</div>;
}
