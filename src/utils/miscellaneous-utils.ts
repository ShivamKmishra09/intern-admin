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
