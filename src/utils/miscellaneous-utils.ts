import { FeedbackType } from "@/constraints/enums/core-enums";
import { MilestoneFeedbackInputCellType } from "@/constraints/enums/feedback-enums";
import { FeedbackElement } from "@/constraints/types/core-types";
import { useCoreStore } from "@/stores/core-store";

/**
 * Simulates a network request with a configurable delay
 * @param data Any input data to be returned after the simulated request
 * @param delayMs Optional delay in milliseconds (defaults to 500ms)
 * @returns Promise that resolves with the input data after the delay
 */
export const simulateNetworkRequest = <T>(
  data: T,
  delayMs = 500,
  error = false
): Promise<{ status: string; data: T }> => {
  const formattedData = {
    status: "SUCCESS",
    data,
  };
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (error) {
        reject(new Error("Network request failed"));
      } else {
        resolve(formattedData);
      }
    }, delayMs);
  });
};

/**
 * Generates a consistent color from a string by hashing
 * @param str - Input string to generate color from
 * @param params - Optional parameters
 * @param params.opacity - Optional opacity value from 0-100
 * @returns Hex or RGBA color code
 */
export const stringToColour = (
  str: string,
  params?: { opacity?: number }
): string => {
  let hash = 0;
  for (let i = 0; i < str?.length; i++) {
    hash = str.charCodeAt(i) + ((hash << 5) - hash);
  }

  let colour = "#";
  for (let i = 0; i < 3; i++) {
    let value = (hash >> (i * 8)) & 0xff;
    colour += ("00" + value.toString(16)).substr(-2);
  }

  if (params?.opacity !== undefined) {
    const opacity = Math.max(0, Math.min(100, params.opacity)) / 100;
    const rgb = colour.match(/^#([0-9a-f]{2})([0-9a-f]{2})([0-9a-f]{2})$/i);
    if (rgb) {
      return `rgba(${parseInt(rgb[1], 16)}, ${parseInt(rgb[2], 16)}, ${parseInt(rgb[3], 16)}, ${opacity})`;
    }
  }

  return colour;
};

/**
 * Converts a percentage (0-100) to a decimal (0-1)
 * @param percentage - The percentage value to convert
 * @returns The decimal value
 */
export const percentageToDecimal = (percentage: number): number => {
  return percentage / 100;
};

/**
 * Converts a decimal (0-1) to a percentage (0-100)
 * @param decimal - The decimal value to convert
 * @returns The percentage value
 */
export const decimalToPercentage = (decimal: number): number => {
  return decimal * 100;
};

/**
 * Adds query parameters to a URL
 * @param url - Base URL to add parameters to
 * @param params - Record of parameter key-value pairs to add
 * @returns URL with added query parameters
 */
export const addQueryParams = (
  url: string | undefined,
  params: Record<string, string> = {}
): string => {
  if (!url) return "";
  const urlObj = new URL(url);

  Object.entries(params).forEach(([key, value]) => {
    urlObj.searchParams.append(key, value);
  });

  return urlObj.toString();
};

/**
 * Converts domain or www text into clickable URLs by adding appropriate protocol
 * @param text - Text containing domain or www links
 * @returns Text with properly formatted URLs
 */
export const convertToClickableUrl = (text: string): string => {
  if (!text) return "";

  // Regex to match domains/www without protocol
  const urlRegex =
    /(?:^|\s)((?:www\.|(?!www))[a-zA-Z0-9][a-zA-Z0-9-]+[a-zA-Z0-9]\.[^\s]{2,}|www\.[a-zA-Z0-9][a-zA-Z0-9-]+[a-zA-Z0-9]\.[^\s]{2,})/g;

  return text.replace(urlRegex, (url) => {
    let href = url.trim();
    // Add https:// if not present
    if (!href.match(/^https?:\/\//i)) {
      href = "https://" + href;
    }
    return href;
  });
};

export const getFeedbackQuestion = (
  feedbackType: FeedbackType,
  questionName: string
): FeedbackElement | undefined => {
  const feedbackSkeletons = useCoreStore.getState().feedbackSkeletons;
  const feedbackSkeleton = feedbackSkeletons.find(
    (skeleton) => skeleton.type === feedbackType
  );
  const question = feedbackSkeleton?.elements.find(
    (element) => element.name === questionName
  );
  return question;
};

export const getNumberRatingInputConfig = (element: FeedbackElement) => {
  return {
    type: MilestoneFeedbackInputCellType.NUMBER,
    min: element.rateValues?.[0]?.value || 1,
    max: element.rateValues?.[element.rateValues.length - 1]?.value || 5,
  };
};

export const getWowGroupInputConfig = (element: FeedbackElement) => {
  return {
    type: MilestoneFeedbackInputCellType.DROPDOWN,
    options: element.choices?.map((choice) => {
      if (typeof choice === "string") {
        return {
          label: choice,
          value: choice,
        };
      } else {
        return {
          label: choice.text,
          value: choice.value,
        };
      }
    }),
  };
};

export const getAreaCheckboxInputConfig = (element: FeedbackElement) => {
  return {
    type: MilestoneFeedbackInputCellType.DROPDOWN,
    options: element.choices?.map((choice) => {
      if (typeof choice === "string") {
        return {
          label: choice,
          value: choice,
        };
      } else {
        return {
          label: choice.text,
          value: choice.value,
        };
      }
    }),
    isMultiSelect: true,
  };
};
