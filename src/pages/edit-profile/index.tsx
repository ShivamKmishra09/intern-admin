import { useState, useEffect } from "react";
import { useCoreStore } from "@/stores/core-store";
import { getUserRoleDisplayName } from "@/utils/core-utils";
import { ToastType } from "@/constraints/enums/core-enums";
import { showToastMessage } from "@/utils/core-utils";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import { useNavigate } from "react-router-dom";
import SecondaryButton from "@/components/common/buttons/SecondaryButton";
import PrimaryButton from "@/components/common/buttons/PrimaryButton";
import { ArrowLeft, X, Save } from "lucide-react";
import { editProfileService } from "@/services/user-service";
import UploadProfileAvatar from "@/components/common/avatars/UploadProfileAvatar";
import GenericSpinner from "@/components/common/spinners/GenericSpinner";
import DeleteConfirmationModal from "@/components/common/modals/DeleteConfirmationModal";
import { maxSizeLimit } from "@/static/constants/core-constants";
import TextButton from "@/components/common/buttons/TextButton";

type ProfileFormData = {
  name: string;
  imageUri?: string;
};

const profileSchema = yup.object({
  name: yup.string().required("Full name is required"),
  imageUri: yup.string().nullable().optional(),
}) as yup.ObjectSchema<ProfileFormData>;

export default function EditProfile() {
  const userDetails = useCoreStore((state) => state.userDetails);
  const isUserDetailsLoading = useCoreStore(
    (state) => state.isUserDetailsLoading
  );
  const populateUserDetails = useCoreStore(
    (state) => state.populateUserDetails
  );
  const navigate = useNavigate();

  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [showConfirm, setShowConfirm] = useState(false);

  // Initialize react-hook-form
  const {
    register,
    handleSubmit,
    setValue,
    reset,
    watch,
    formState: { errors, isDirty },
  } = useForm<ProfileFormData>({
    resolver: yupResolver(profileSchema),
    defaultValues: {
      name: "",
      imageUri: "",
    },
  });

  const watchImageUri = watch("imageUri");
  const watchName = watch("name");

  useEffect(() => {
    if (!isUserDetailsLoading) populateUserDetails();
  }, [populateUserDetails]);

  useEffect(() => {
    if (userDetails && userDetails.id) {
      setValue("name", userDetails.name || "", { shouldDirty: false });
      setValue("imageUri", userDetails.imageUri || "", { shouldDirty: false });
    }
  }, [userDetails, setValue]);

  const onSubmit = async (data: ProfileFormData) => {
    if (showConfirm) return;

    try {
      setIsSubmitting(true);

      const payload: { name?: string; fileKey?: string } = {};

      if (data.name !== userDetails.name) {
        payload.name = data.name;
      }
      if (data.imageUri && data.imageUri !== userDetails.imageUri) {
        payload.fileKey = data.imageUri;
      }

      if (Object.keys(payload).length === 0) {
        showToastMessage(ToastType.ERROR, "No changes to save.");
        setIsSubmitting(false);
        return;
      }

      await editProfileService(payload);
      showToastMessage(ToastType.SUCCESS, "Profile updated successfully");
      populateUserDetails({ force: true });
      reset(data);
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
      setShowConfirm(true);
    } else {
      navigate(-1);
    }
  };

  const handleConfirmLeave = () => {
    setShowConfirm(false);
    navigate(-1);
  };

  if (isUserDetailsLoading) {
    return (
      <div className="flex justify-center items-center h-screen">
        <GenericSpinner className="size-10" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="flex flex-col">
        <main className="flex-1 p-4 md:p-6">
          <div className="container mx-auto py-8 px-4 max-w-4xl">
            <div className="mb-4">
              <TextButton
                text="Back"
                icon={<ArrowLeft size={16} className="mr-2" />}
                onClick={handleCancel}
              />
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
                    <UploadProfileAvatar
                      value={watchImageUri}
                      maxSizeLimit={maxSizeLimit}
                      onChange={(fileKey) =>
                        setValue("imageUri", fileKey, { shouldDirty: true })
                      }
                      name={watchName}
                      accept="jpeg,png,jpg"
                    />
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
                        {getUserRoleDisplayName() || "No role assigned"}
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
                  <SecondaryButton
                    onClick={handleCancel}
                    disabled={isSubmitting}
                  >
                    <X size={18} />
                    <span>Cancel</span>
                  </SecondaryButton>
                  <PrimaryButton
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
                  </PrimaryButton>
                </div>
              </form>
            </div>
          </div>
        </main>
      </div>
      <DeleteConfirmationModal
        isOpen={showConfirm}
        onOpenChange={setShowConfirm}
        onConfirm={handleConfirmLeave}
        title="Unsaved Changes"
        description="You have unsaved changes. Are you sure you want to leave this page?"
        cancelText="Stay"
        confirmText="Leave"
      />
    </div>
  );
}
