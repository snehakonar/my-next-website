import { Toast } from "@/hooks/use-toast";
import { convertFieldNameToReadable } from "./stringUtils";

// Validation Utility
export type ValidationRule = {
  required?: boolean;
  match?: RegExp;
  custom?: (value: any) => boolean | string; // Custom validator function
};

export type ValidationRules = {
  [key: string]: ValidationRule;
};

export type ValidationErrors = {
  [key: string]: string;
};

export const validate = <T>(
  state: T,
  validationRules: ValidationRules
): ValidationErrors => {
  const errors: ValidationErrors = {};

  for (const field in validationRules) {
    const value = state[field as keyof T] as string;
    const rules = validationRules[field];

    // Required check
    if (rules.required && !value) {
      errors[field] = `${field} is required.`;
      continue;
    }

    // Regex match check
    if (rules.match && value && !rules.match.test(value)) {
      errors[field] = `${field} is not valid.`;
      continue;
    }

    // Custom validation
    if (rules.custom) {
      const customResult = rules.custom(value);
      if (customResult !== true) {
        errors[field] =
          typeof customResult === "string"
            ? customResult
            : `${field} is invalid.`;
        continue;
      }
    }
  }

  return errors;
};

export function checkValidationResult(
  validationResult: ValidationErrors,
  toast: (x: Toast) => void
) {
  if (Object.keys(validationResult).length > 0) {
    const firstErrorKey = Object.keys(validationResult)[0];
    toast({
      variant: "destructive",
      title: `${convertFieldNameToReadable(firstErrorKey)} ${validationResult[
        firstErrorKey
      ]
        .split(" ")
        .slice(1)
        .join(" ")}`,
      description: "Please provide correct data",
    });
    return false;
  }
  return true;
}

export function isToastError(error: any): error is Toast {
  return (
    error &&
    typeof error === "object" &&
    "variant" in error &&
    "title" in error &&
    "description" in error
  );
}
