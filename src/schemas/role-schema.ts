import * as yup from "yup";

export const roleSchema = yup
  .object({
    name: yup
      .string()
      .required("Role name is required")
      .matches(
        /^[A-Z_]+$/,
        "Role name can only contain uppercase letters and underscores"
      ),
    displayName: yup
      .string()
      .required("Display name is required")
      .matches(
        /^[A-Za-z\s]+$/,
        "Display name can only contain letters and spaces"
      ),
    description: yup.string().default(""),
    permissions: yup
      .array()
      .of(yup.string().required())
      .required("At least one permission is required"),
  })
  .required();
