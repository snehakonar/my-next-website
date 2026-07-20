import * as React from "react";
import { Check } from "lucide-react";

import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "../command";
import { Popover, PopoverContent, PopoverTrigger } from "../popover";
// import { CaretSortIcon } from "@radix-ui/react-icons";
import { isoToEmoji } from "./helpers";
import { ChevronUpDownIcon } from "@heroicons/react/24/solid";
import { twMerge } from "tailwind-merge";

export type Option = Record<"value" | "label", string> & Record<string, string>;

type ComboboxCountryInputProps<T extends Option> = {
  value: T;
  onValueChange: (value: T) => void;
  options: T[];
  renderOption: ({
    option,
    isSelected,
  }: {
    option: T;
    isSelected: boolean;
  }) => React.ReactNode;
  renderValue: (option: T) => string;
  emptyMessage: string;
  placeholder?: string;
  className?: string;
  countryChangeDisabled?: boolean;
};

export function ComboboxCountryInput<T extends Option>({
  value,
  onValueChange,
  options,
  renderOption,
  renderValue,
  placeholder,
  emptyMessage,
  countryChangeDisabled,
  className,
}: ComboboxCountryInputProps<T>) {
  const [open, setOpen] = React.useState(false);

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <button
          role="combobox"
          aria-expanded={open}
          disabled={countryChangeDisabled}
          className={twMerge(
            "inline-flex h-[45px] items-center justify-between self-start rounded-md border border-stone-200 bg-white px-4 py-2 text-sm font-medium ring-offset-white transition-colors hover:bg-stone-100 hover:text-slate-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-400 focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50",
            className
          )}
        >
          {value.value ? isoToEmoji(value.value) : "Select framework..."}
          <ChevronUpDownIcon className="ml-2 h-4 w-4 shrink-0 opacity-50" />
        </button>
      </PopoverTrigger>
      
      {/* THE FIX: Added bg-white, z-[9999], border, and shadow to the PopoverContent.
        Also added rounded-md for a cleaner look.
      */}
      <PopoverContent 
        className="w-[240px] p-2 pb-0 bg-white z-[9999] shadow-lg border border-gray-200 rounded-md !opacity-100" 
        align="start"
      >
        {/* Make sure the Command component also has a white background */}
        <Command className="bg-white">
          <CommandInput placeholder={placeholder} className="h-9 bg-white" />
          <CommandEmpty>{emptyMessage}</CommandEmpty>
          <CommandList>
            <CommandGroup className="mt-2 h-full max-h-48 overflow-y-scroll p-0 [&_div[cmdk-group-items]]:flex [&_div[cmdk-group-items]]:flex-col [&_div[cmdk-group-items]]:gap-1 bg-white">
              {options.map((option) => {
                const isSelected = value.value === option.value;

                return (
                  <CommandItem
                    key={option.value}
                    value={renderValue(option)}
                    onSelect={() => {
                      onValueChange(option);
                      setOpen(false);
                    }}
                    // Added hover styles to the items so it looks good on white
                    className="hover:bg-gray-100 cursor-pointer p-2 rounded-sm"
                  >
                    {renderOption({ option, isSelected: isSelected })}
                    {isSelected ? (
                      <Check className="ml-auto mr-2 h-4 w-4" />
                    ) : null}
                  </CommandItem>
                );
              })}
            </CommandGroup>
          </CommandList>
        </Command>
      </PopoverContent>
    </Popover>
  );
}