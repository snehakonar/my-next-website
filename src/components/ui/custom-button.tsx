import { ComponentProps, ReactNode } from "react";
import { twMerge } from "tailwind-merge";

export const btnVariants = {
  primary:
    "font-secondary font-bold bg-[#2e7d32] text-sm text-white p-3 px-7 rounded-lg min-w-fit hover:bg-cc-btn-hover transition-all",
  outlined:
    "font-secondary font-bold bg-transparent text-sm text-cc-secondary border-2 border-cc-secondary p-3 px-7 rounded-lg min-w-fit font-bold hover:bg-cc-secondary hover:text-white transition-all",
  underline:
    "font-secondary font-bold text-sm text-cc-secondary m-3 mx-7 min-w-fit relative after:bg-cc-secondary after:absolute after:h-0.5 after:w-0 after:bottom-0 after:left-0 hover:after:w-full after:transition-all after:duration-300 cursor-pointer",
};

type TButtonProps = ComponentProps<"button"> & {
  children: ReactNode;
  variant?: keyof typeof btnVariants | undefined;
};

export default function Button({
  children,
  variant = "primary",
  className,
  type = "button",
  ...rest
}: TButtonProps) {
  return (
    <button
      type={type}
      className={twMerge(btnVariants[variant], className)}
      {...rest}
    >
      {children}
    </button>
  );
}
