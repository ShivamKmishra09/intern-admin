import React, { useRef, useState } from "react";
import { Upload, Trash2 } from "lucide-react";
import GenericAvatar from "./GenericAvatar";
import { uploadAvatarService } from "@/services/user-service";
import { uploadFileToUrl } from "@/services/core-service";
import { showToastMessage } from "@/utils/core-utils";
import { ToastType } from "@/constraints/enums/core-enums";
import { useEffect } from "react";
import { useCoreStore } from "@/stores/core-store";
// import { ImageInput } from "@trumio/trumio-design-system";

interface UploadProfileAvatarProps {
  value?: string; // fileKey or image URL
  onChange: (fileKey: string) => void;
  name?: string;
  maxSizeLimit: number;
  accept: string;
}

const UploadProfileAvatar: React.FC<UploadProfileAvatarProps> = ({
  value,
  onChange,
  name,
  maxSizeLimit,
  accept,
}) => {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [isUploading, setIsUploading] = useState(false);
  const [localPreviewUrl, setLocalPreviewUrl] = useState<string | null>(null);
  const [displayImage, setDisplayImage] = useState<string>("");

  const { userDetails } = useCoreStore();

  useEffect(() => {
    setDisplayImage(userDetails?.imageUri || "");
  }, [userDetails]);

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (file.size > maxSizeLimit) {
      showToastMessage(ToastType.ERROR, "Image size should be less than 5MB");
      return;
    }

    // Show local preview immediately
    const localUrl = URL.createObjectURL(file);
    setLocalPreviewUrl(localUrl);

    setIsUploading(true);
    try {
      const response = await uploadAvatarService(file.name);
      if (!response || !response.uploadUrl || !response.fileKey) {
        showToastMessage(ToastType.ERROR, "Failed to get upload URL.");
        setIsUploading(false);
        return;
      }
      await uploadFileToUrl(response.uploadUrl, file);
      onChange(response.fileKey);
      showToastMessage(ToastType.SUCCESS, "Profile picture uploaded!");
    } catch (error) {
      showToastMessage(
        ToastType.ERROR,
        "Failed to upload image. Please try again."
      );
      setLocalPreviewUrl(null);
    } finally {
      setIsUploading(false);
      if (fileInputRef.current) fileInputRef.current.value = "";
    }
  };

  const triggerFileInput = () => fileInputRef.current?.click();

  const removeImage = () => {
    setLocalPreviewUrl(null);
    onChange("");
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  return (
    <div className="flex flex-col items-center">
      <div className="relative group">
        {localPreviewUrl ? (
          <div className="h-28 w-28 rounded-full bg-white-fa">
            <img
              src={localPreviewUrl}
              alt="Avatar preview"
              className="h-full w-full rounded-full object-cover"
            />
          </div>
        ) : (
          <GenericAvatar
            name={name || ""}
            imageUri={displayImage}
            size="xl"
            isAdmin={true}
          />
        )}
        <div
          className="absolute inset-0 flex items-center justify-center bg-grey rounded-full opacity-0 group-hover:opacity-80 cursor-pointer transition-opacity"
          onClick={triggerFileInput}
          aria-label="Change profile picture"
          role="button"
          tabIndex={0}
          onKeyDown={(e) => e.key === "Enter" && triggerFileInput()}
        >
          <Upload size={32} className="text-white" />
        </div>
      </div>
      <input
        type="file"
        ref={fileInputRef}
        onChange={handleImageUpload}
        accept={accept}
        className="hidden"
        aria-label="Upload profile picture"
      />
      <div className="mt-4 flex gap-3">
        <button
          type="button"
          onClick={triggerFileInput}
          className="flex items-center gap-1 text-sm text-primary hover:text-primary-dark cursor-pointer"
          aria-label="Upload profile picture"
          disabled={isUploading}
        >
          <Upload size={16} />
          <span>{isUploading ? "Uploading..." : "Upload"}</span>
        </button>
        {value && (
          <button
            type="button"
            onClick={removeImage}
            className="flex items-center gap-1 text-sm text-red-500 hover:text-red-700 cursor-pointer"
            aria-label="Remove profile picture"
            disabled={isUploading}
          >
            <Trash2 size={16} />
            <span>Remove</span>
          </button>
        )}
      </div>
    </div>
  );
};

export default UploadProfileAvatar;
