import { cn } from "@/lib/utils";
import Image, { ImageProps } from "next/image";

const avatarSize = {
  xs: "h-5 w-5",
  sm: "h-9 w-9",
};

interface IAvatarImage extends Omit<ImageProps, "height" | "width"> {
  size?: "xs" | "sm";
}

export function AvatarImage({ alt, size = "xs", ...props }: IAvatarImage) {
  return (
    <div
      className={cn(
        "relative overflow-hidden rounded-full border-b-200 border-[1px]",
        avatarSize[size]
      )}
    >
      <Image fill alt={alt} {...props} />
    </div>
  );
}
