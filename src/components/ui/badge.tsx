import { ComponentProps, ReactNode } from "react";
import { twMerge } from "tailwind-merge";

const variants = {
  primary: "bg-[#FFF8C4]",
  success: "bg-[#D8FCE2] text-[#009016]",
};

type TBadgeProps = ComponentProps<"span"> & {
  children: ReactNode;
  variant?: keyof typeof variants;
};

export default function Badge({
  children,
  variant = "primary",
  className,
  ...rest
}: TBadgeProps) {
  return (
    <span
      className={twMerge(
        "py-1 px-3 rounded-full",
        variants[variant],
        className
      )}
      {...rest}
    >
      {children}
    </span>
  );
}
