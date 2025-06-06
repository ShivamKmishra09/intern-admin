import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { cn } from "@/lib/utils";
import { stringToColour } from "@/utils/miscellaneous-utils";
import { useCoreStore } from "@/stores/core-store";
import { addQueryParams } from "@/utils/miscellaneous-utils";
/**
 * GenericAvatar component that displays either an image or initials fallback
 *
 * @component
 * @param {Object} props - Component props
 * @param {string} [props.imageUri] - Optional URL for the avatar image
 * @param {string} props.name - User name to generate initials and background color
 * @param {string} [props.className] - Optional CSS class names
 * @param {'xs' | 'sm' | 'md' | 'lg' | 'xl'} [props.size='md'] - Size of the avatar
 * @returns {JSX.Element} The rendered avatar component
 */
export default function GenericAvatar({
  imageUri,
  name,
  className,
  useSasToken = true,
  size = "md",
  isAdmin = false,
}: GenericAvatarProps) {
  const blobAdminSasTokenParams = useCoreStore(
    (state) => state.blobAdminSasTokenParams
  );
  const blobTenantSasTokenParams = useCoreStore(
    (state) => state.blobTenantSasTokenParams
  );
  const imageUriAdjustedForSasToken = useSasToken
    ? addQueryParams(
        imageUri,
        isAdmin ? blobAdminSasTokenParams : blobTenantSasTokenParams
      )
    : imageUri;
  // Handle empty name gracefully
  const displayName = name?.trim() || "User";

  // Size-based styles mapping
  const sizeStyles = {
    xs: {
      className: "text-xs size-8",
    },
    sm: {
      className: "text-md size-10",
    },
    md: {
      className: "text-lg size-12",
    },
    lg: {
      className: "text-2xl size-14",
    },
    xl: {
      className: "text-3xl size-28",
    },
  };

  return (
    <Avatar className={cn(sizeStyles[size].className, className)}>
      <AvatarImage
        src={imageUriAdjustedForSasToken}
        alt={`${displayName}'s avatar`}
        className={cn("object-cover", sizeStyles[size].className, className)}
      />
      <AvatarFallback
        className={cn(
          "leading-6 font-semibold",
          sizeStyles[size].className,
          className
        )}
        style={{
          color: stringToColour(displayName),
          backgroundColor: `${stringToColour(displayName, {
            opacity: 10,
          })}`,
        }}
      >
        {displayName
          .split(" ")
          .slice(0, 2)
          .map((word) => word.charAt(0).toUpperCase())
          .join("")}
      </AvatarFallback>
    </Avatar>
  );
}

type GenericAvatarProps = {
  imageUri?: string;
  name: string;
  className?: string;
  useSasToken?: boolean;
  size?: "xs" | "sm" | "md" | "lg" | "xl";
  isAdmin?: boolean;
};
