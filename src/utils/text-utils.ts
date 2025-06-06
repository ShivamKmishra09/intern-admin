import { isEmpty } from "lodash";

/**
 * Converts the input text to title case.
 * @param text - The input text to be converted.
 * @returns The text in title case.
 */
export const toTitleCase = (text: string): string => {
  return text
    .toLowerCase()
    .split(" ")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
};

/**
 * Gets the full name of a person or their email if name is not available.
 * @param {Object} params - The parameters object
 * @param {string} [params.firstName] - The person's first name
 * @param {string} [params.lastName] - The person's last name
 * @param {string} params.email - The person's email address
 * @returns {string} The full name if available, otherwise the email address
 */
export const getFullNameOrEmail = ({
  firstName,
  lastName,
  email,
}: {
  firstName?: string;
  lastName?: string;
  email: string;
}) => {
  return !(isEmpty(firstName) && isEmpty(lastName))
    ? `${firstName} ${lastName}`
    : email;
};
