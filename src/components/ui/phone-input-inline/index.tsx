import * as React from "react";
import { ComponentProps, useState } from "react";

import {
  type CountryCallingCode,
  type E164Number,
  getExampleNumber,
  isValidPhoneNumber as matchIsValidPhoneNumber,
  parsePhoneNumber,
} from "libphonenumber-js";
import i18nIsoCountries from "i18n-iso-countries";
import enCountries from "i18n-iso-countries/langs/en.json";
import PhoneInput, { type Country } from "react-phone-number-input/input";
import examples from "libphonenumber-js/mobile/examples";

import { ComboboxCountryInput } from "./combobox";
import {
  getCountriesOptions,
  isoToEmoji,
  replaceNumbersWithZeros,
} from "./helpers";
import { cn } from "@/lib/utils";
import debounce from "@/lib/debounce";

type CountryOption = {
  value: Country;
  label: string;
  indicatif: CountryCallingCode;
};

i18nIsoCountries.registerLocale(enCountries);

export interface InputProps
  extends React.InputHTMLAttributes<HTMLInputElement> {}

const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ className, type, ...props }, ref) => {
    return (
      <input
        type={type}
        className={cn(
          "flex h-10 w-full bg-background px-3 py-2 text-sm ring-offset-background focus:outline-none file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-foreground placeholder:text-muted-foreground focus-visible:outline-none disabled:cursor-not-allowed disabled:opacity-50",
          className
        )}
        ref={ref}
        {...props}
      />
    );
  }
);
Input.displayName = "Input";

export const PhoneInputInline = ({
  value: phoneNumber,
  onChange,
  onLocationChange,
  countryChangeDisabled,
  countrySelectClassName,
}: {
  value: string | undefined;
  onChange: (x: string | undefined) => void;
  onLocationChange?: (x: CountryOption) => void;
  countryChangeDisabled?: boolean;
  countrySelectClassName?: ComponentProps<"div">["className"];
}) => {
  const options = getCountriesOptions();

  // You can use a the country of the phone number to set the default country
  const defaultCountry = parsePhoneNumber("+910000000000")?.country;
  const defaultCountryOption = options.find(
    (option) => option.value === defaultCountry
  );

  const [country, setCountry] = useState<CountryOption>(
    defaultCountryOption || options[0]!
  );
  // const [phoneNumber, setPhoneNumber] = useState<E164Number>();

  const placeholder = replaceNumbersWithZeros(
    getExampleNumber(country.value, examples)!.formatInternational()
  );

  const onCountryChange = (value: CountryOption) => {
    onChange(undefined);
    setCountry(value);
    onLocationChange && onLocationChange(value);
  };

  const isValidPhoneNumber = matchIsValidPhoneNumber(phoneNumber ?? "");

  const handlePhoneNumberChange = debounce((val: string) => {
    onChange(val);
  }, 600);

  return (
    <>
      <div className="flex gap-2 w-full col-span-3">
        <ComboboxCountryInput
          value={country}
          onValueChange={onCountryChange}
          options={options}
          placeholder="Find your country..."
          renderOption={({ option }) =>
            `${isoToEmoji(option.value)} ${option.label}`
          }
          renderValue={(option) => option.label}
          emptyMessage="No country found."
          countryChangeDisabled={countryChangeDisabled}
          className={countrySelectClassName}
        />
        <PhoneInput
          international
          withCountryCallingCode
          country={country.value.toUpperCase() as Country}
          value={phoneNumber}
          inputComponent={Input}
          placeholder={placeholder}
          onChange={handlePhoneNumberChange}
        />
      </div>
    </>
  );
};
