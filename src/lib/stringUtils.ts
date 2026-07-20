export const convertFieldNameToReadable = (fieldName: string): string => {
  // Convert from camelCase to snake_case
  const snakeCase = fieldName.replace(/([a-z])([A-Z])/g, "$1_$2").toLowerCase();

  // Split the snake_case into words, capitalize and join them
  const readable = snakeCase
    .split("_")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");

  return readable;
};
