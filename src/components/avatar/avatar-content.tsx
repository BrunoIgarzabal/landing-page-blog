import { PropsWithChildren } from "react";

export function AvatarContent({ children }: PropsWithChildren) {
  return <div className="flex flex-col">{children}</div>;
}
