import { useState, useEffect, useRef } from "react";
import { useCoreStore } from "@/stores/core-store";
import { UserDetails } from "@/constraints/types/core-types";
import { Save, X, Upload, Trash2, ArrowLeft } from "lucide-react";
import GenericAvatar from "@/components/common/avatars/GenericAvatar";
import { getTextByRoles } from "@/utils/core-utils";
import { ToastType } from "@/constraints/enums/core-enums";
import { showToastMessage } from "@/utils/core-utils";
import Navbar from "@/components/common/navbar";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";

type ProfileFormData = {
  name: string;
  imageUri?: string | null;
};

const profileSchema = yup.object({
  name: yup.string().required("Full name is required"),
  imageUri: yup.string().nullable().optional(),
}) as yup.ObjectSchema<ProfileFormData>;

/**
 * EditProfile component that allows users to edit their profile information
 *
 * @returns {JSX.Element} The rendered EditProfile component
 */
export default function EditProfile() {
  const userDetails = useCoreStore((state) => state.userDetails);
  const isUserDetailsLoading = useCoreStore(
    (state) => state.isUserDetailsLoading
  );
  const populateUserDetails = useCoreStore(
    (state) => state.populateUserDetails
  );
  const navigate = useNavigate();

  const [previewImage, setPreviewImage] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Initialize react-hook-form
  const {
    register,
    handleSubmit,
    setValue,
    watch,
    formState: { errors, isDirty },
  } = useForm<ProfileFormData>({
    resolver: yupResolver(profileSchema),
    defaultValues: {
      name: "",
      imageUri: "",
    },
  });

  // Watch the imageUri field for changes
  const watchImageUri = watch("imageUri");
  const watchName = watch("name");

  useEffect(() => {
    populateUserDetails();
  }, [populateUserDetails]);

  useEffect(() => {
    if (userDetails && userDetails.id) {
      setValue("name", userDetails.name || "", { shouldDirty: false });
      setValue("imageUri", userDetails.imageUri || "", { shouldDirty: false });
      setPreviewImage(userDetails.imageUri || null);
    }
  }, [userDetails, setValue]);

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    // Validate file size (max 5MB)
    if (file.size > 5 * 1024 * 1024) {
      showToastMessage(ToastType.ERROR, "Image size should be less than 5MB");
      return;
    }

    // Create a preview URL for the selected image
    const imageUrl = URL.createObjectURL(file);
    setPreviewImage(imageUrl);

    // In a real application, you would upload the file to a server
    // and get back a URL to store in formData
    // For now, we'll just update the preview
    setValue("imageUri", imageUrl, { shouldDirty: true });
  };

  const triggerFileInput = () => {
    fileInputRef.current?.click();
  };

  const removeImage = () => {
    setPreviewImage(null);
    setValue("imageUri", "", { shouldDirty: true });
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  const onSubmit = async (data: ProfileFormData) => {
    try {
      setIsSubmitting(true);
      // Simulate API call delay
      await new Promise((resolve) => setTimeout(resolve, 1000));

      // In a real application, you would call an API to update the user profile
      // For now, we'll just show a success message
      showToastMessage(ToastType.SUCCESS, "Profile updated successfully");
    } catch (error) {
      showToastMessage(
        ToastType.ERROR,
        error instanceof Error
          ? error.message
          : "An unexpected error occurred while updating profile"
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleCancel = () => {
    if (isDirty) {
      if (
        window.confirm(
          "You have unsaved changes. Are you sure you want to leave?"
        )
      ) {
        navigate(-1);
      }
    } else {
      navigate(-1);
    }
  };

  if (isUserDetailsLoading) {
    return (
      <div className="flex justify-center items-center h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <div className="flex flex-col">
        <main className="flex-1 p-4 md:p-6">
          <div className="container mx-auto py-8 px-4 max-w-4xl">
            <div className="mb-4">
              <Button
                variant="ghost"
                className="flex items-center text-gray-600 hover:text-gray-900"
                onClick={handleCancel}
              >
                <ArrowLeft size={16} className="mr-2" />
                Back
              </Button>
            </div>

            <div className="bg-white rounded-lg shadow-card p-6 ml-0 mr-auto">
              <div className="mb-6">
                <h1 className="text-2xl font-semibold text-grey-800">
                  Edit Profile
                </h1>
                <p className="text-grey-600 text-sm mt-1">
                  Update your personal information
                </p>
              </div>

              <form onSubmit={handleSubmit(onSubmit)}>
                <div className="flex flex-col md:flex-row gap-8 mb-8">
                  <div className="flex flex-col items-center">
                    <div className="relative group">
                      <GenericAvatar
                        name={watchName || ""}
                        imageUri={previewImage || watchImageUri || undefined}
                        size="xl"
                      />
                      <div
                        className="absolute inset-0 flex items-center justify-center bg-grey rounded-full opacity-0 group-hover:opacity-80 cursor-pointer transition-opacity"
                        onClick={triggerFileInput}
                        aria-label="Change profile picture"
                        role="button"
                        tabIndex={0}
                        onKeyDown={(e) =>
                          e.key === "Enter" && triggerFileInput()
                        }
                      >
                        <Upload size={32} className="text-white" />
                      </div>
                    </div>
                    <input
                      type="file"
                      ref={fileInputRef}
                      onChange={handleImageUpload}
                      accept="image/jpeg,image/png,image/gif"
                      className="hidden"
                      aria-label="Upload profile picture"
                    />
                    <div className="mt-4 flex gap-3">
                      <button
                        type="button"
                        onClick={triggerFileInput}
                        className="flex items-center gap-1 text-sm text-primary hover:text-primary-dark cursor-pointer"
                        aria-label="Upload profile picture"
                      >
                        <Upload size={16} />
                        <span>Upload</span>
                      </button>
                      {(previewImage || watchImageUri) && (
                        <button
                          type="button"
                          onClick={removeImage}
                          className="flex items-center gap-1 text-sm text-red-500 hover:text-red-700 cursor-pointer"
                          aria-label="Remove profile picture"
                        >
                          <Trash2 size={16} />
                          <span>Remove</span>
                        </button>
                      )}
                    </div>
                    <p className="text-xs text-grey-500 mt-2 text-center">
                      Recommended: Square JPG or PNG
                      <br />
                      Max size: 5MB
                    </p>
                  </div>

                  <div className="flex-1 space-y-4">
                    <div>
                      <label
                        htmlFor="fullName"
                        className="block text-sm font-medium text-grey-600 mb-1"
                      >
                        Full Name
                      </label>
                      <input
                        id="fullName"
                        type="text"
                        {...register("name")}
                        className="w-full px-3 py-2 border border-grey-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-light"
                        aria-invalid={errors.name ? "true" : "false"}
                        aria-describedby={
                          errors.name ? "name-error" : undefined
                        }
                        placeholder="Enter your full name"
                      />
                      {errors.name && (
                        <p
                          id="name-error"
                          className="text-red-500 text-xs mt-1"
                        >
                          {errors.name.message}
                        </p>
                      )}
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-grey-600 mb-1">
                        Email Address
                      </label>
                      <div className="px-3 py-2 bg-grey-50 rounded-md text-grey-600">
                        {userDetails.email || "admin@trumio.com"}
                      </div>
                      <p className="text-xs text-grey-500 mt-1">
                        Email cannot be changed
                      </p>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-grey-600 mb-1">
                        Role
                      </label>
                      <div className="px-3 py-2 bg-grey-50 rounded-md text-grey-600 capitalize">
                        {getTextByRoles(userDetails.roles) ||
                          "No role assigned"}
                      </div>
                      <p className="text-xs text-grey-500 mt-1">
                        Role is assigned by administrators
                      </p>
                    </div>
                  </div>
                </div>

                {userDetails.permissions &&
                  userDetails.permissions.length > 0 && (
                    <div className="border-t border-grey-200 pt-6">
                      <h2 className="text-lg font-medium text-grey-800 mb-4">
                        Permissions
                      </h2>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                        {userDetails.permissions.map((permission, index) => (
                          <div
                            key={index}
                            className="px-3 py-2 bg-primary-lighter text-primary-dark rounded-md"
                          >
                            {permission}
                          </div>
                        ))}
                      </div>
                      <p className="text-xs text-grey-500 mt-3">
                        Permissions are assigned based on your role and cannot
                        be modified directly.
                      </p>
                    </div>
                  )}

                <div className="mt-8 flex justify-end gap-4">
                  <button
                    type="button"
                    onClick={handleCancel}
                    className="flex items-center gap-2 border border-grey-300 text-grey-600 hover:text-grey-800 px-4 py-2 rounded-md transition-colors cursor-pointer"
                    disabled={isSubmitting}
                  >
                    <X size={18} />
                    <span>Cancel</span>
                  </button>
                  <button
                    type="submit"
                    className={`flex items-center gap-2 bg-primary hover:bg-primary-dark text-white px-4 py-2 rounded-md transition-colors cursor-pointer ${
                      isSubmitting ? "opacity-70 cursor-not-allowed" : ""
                    }`}
                    disabled={isSubmitting || !isDirty}
                  >
                    {isSubmitting ? (
                      <>
                        <div className="animate-spin h-4 w-4 border-2 border-white border-t-transparent rounded-full mr-2"></div>
                        <span>Saving...</span>
                      </>
                    ) : (
                      <>
                        <Save size={18} />
                        <span>Save Changes</span>
                      </>
                    )}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
