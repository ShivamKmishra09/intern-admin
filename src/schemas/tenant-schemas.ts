import * as yup from "yup";

export const AddTenantSchema = yup.object().shape({
  name: yup.string().trim().required("Tenant name is required"),
  orgSlugId: yup.string().trim().required("Organization Slug ID is required"),
  abbreviation: yup.string().trim().required("Abbreviation is required"),
  deploymentUrl: yup.string().trim().required("Deployment URL is required"),
});
