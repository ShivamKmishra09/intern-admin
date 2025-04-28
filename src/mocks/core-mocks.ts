export const successfulVerifyCredentials = {
  message: "Email/Password validated successfully",
};

export const successfulVerifyOtp = {
  message: "OTP validated successfully",
};

export const mockTenants = [
  {
    id: "1",
    name: "Wipro",
    logo: "https://via.placeholder.com/150",
    deployment_url: "https://wipro.trumio.ai",
  },
  {
    id: "2",
    name: "LTIMindtree",
    logo: "https://via.placeholder.com/150",
    deployment_url: "https://ltimindtree.trumio.ai",
  },
  {
    id: "3",
    name: "Infosys",
    logo: "https://via.placeholder.com/150",
    deployment_url: "https://infosys.trumio.ai",
  },
  {
    id: "4",
    name: "TCS",
    logo: "https://via.placeholder.com/150",
    deployment_url: "https://tcs.trumio.ai",
  },
  {
    id: "5",
    name: "Accenture",
    logo: "https://via.placeholder.com/150",
    deployment_url: "https://accenture.trumio.ai",
  },
];

// export const mockUserDetails = {
//   id: "1",
//   name: "John Doe",
//   email: "john.doe@example.com",
//   roles: ["PROJECT_ADVISOR"],
//   image_uri: "https://via.placeholder.com/150",
//   permissions: [
//     "users.read",
//     "users.update",
//     "tenants.read",
//     "projects.create",
//     "projects.read",
//     "projects.update",
//   ],
// };

export const mockUserDetails = {
  id: "1",
  name: "John Doe",
  email: "john.doe@example.com",
  roles: ["ADMIN"],
  image_uri: "https://via.placeholder.com/150",
  permissions: [
    "users.create",
    "users.read",
    "users.update",
    "users.delete",
    "tenants.create",
    "tenants.read",
    "tenants.update",
    "tenants.delete",
    "projects.create",
    "projects.read",
    "projects.update",
    "projects.delete",
    "pages.dashboard",
    "pages.projects",
    "pages.project_details",
    "pages.app_users",
    "pages.tenant_users",
    "pages.tenants",
    "pages.sandbox",
    "pages.talent_project_matching",
    "pages.users",
  ],
};
