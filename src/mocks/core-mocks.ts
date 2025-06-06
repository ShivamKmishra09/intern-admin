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
    "pages.roles",
  ],
};

export const mockTenantUsers = [
  {
    id: "680e955a3656eaa358a2fa50",
    email: "test2215@yopmail.com",
    accountStatus: "SIGN_UP",
    appRoles: ["67fe266d5e0e61a5a0d4318f"],
    checkpoint: "MOBILE_VERIFICATION",
    countryCode: "",
    countryId: "",
    createdAt: 1745786202851,
    emailVerified: false,
    isDeleted: false,
    isFlextern: true,
    listOfDepartmentId: ["680d06d4b0c6ab30dc61faff"],
    oauthType: "none",
    phone: "",
    phoneVerified: false,
    retryCount: 0,
    updatedAt: 1745786202851,
    userType: "CLIENT",
  },
  {
    id: "680e955a3656eaa358a2fa51",
    email: "user1@example.com",
    accountStatus: "ACTIVE",
    appRoles: ["67fe266d5e0e61a5a0d4318f"],
    checkpoint: "COMPLETE",
    countryCode: "US",
    countryId: "US-01",
    createdAt: 1745786102851,
    emailVerified: true,
    isDeleted: false,
    isFlextern: false,
    listOfDepartmentId: ["680d06d4b0c6ab30dc61faff"],
    oauthType: "google",
    phone: "+12345678901",
    phoneVerified: true,
    retryCount: 0,
    updatedAt: 1745786102851,
    userType: "CLIENT",
  },
  {
    id: "680e955a3656eaa358a2fa52",
    email: "user2@example.com",
    accountStatus: "INACTIVE",
    appRoles: ["67fe266d5e0e61a5a0d4318f"],
    checkpoint: "EMAIL_VERIFICATION",
    countryCode: "UK",
    countryId: "UK-01",
    createdAt: 1745786002851,
    emailVerified: false,
    isDeleted: false,
    isFlextern: true,
    listOfDepartmentId: ["680d06d4b0c6ab30dc61faff"],
    oauthType: "none",
    phone: "+44123456789",
    phoneVerified: false,
    retryCount: 2,
    updatedAt: 1745786002851,
    userType: "CLIENT",
  },
];

export const mockRoles = [
  {
    id: "67177344ff0b22f42a165d5a",
    name: "ADMIN",
    userType: "CLIENT",
    displayName: "Admin",
  },
  {
    id: "6717739bff0b22f42a165d5b",
    name: "SUPER_ADMIN",
    userType: "CLIENT",
    displaName: "Super Admin",
  },
  {
    id: "6704a4a03d73406673945adc",
    name: "FLEXTERN_CLIENT",
    userType: "CLIENT",
    displayName: "Flextern Client",
  },
  {
    id: "66c7827e9c4c43fbee4f0bd6",
    name: "TALENT",
    userType: "TALENT",
    displayName: "Talent",
  },
];

export const mockFeedbackSkeletons = [
  {
    _id: "673c823cdeed7cfe6bb48e9e",
    elements: [
      {
        type: "numberRating",
        name: "67497910ee257cea5ae0f466",
        title:
          "Worked as a team player, consistently seeking inputs and collaborating with team members.",
        rateType: "numberRating",
        displayMode: "buttons",
        rateValues: [
          {
            value: 1,
            text: "01",
          },
          {
            value: 2,
            text: "02",
          },
          {
            value: 3,
            text: "03",
          },
          {
            value: 4,
            text: "04",
          },
          {
            value: 5,
            text: "05",
          },
        ],
        minRateDescription: "Strongly Disagree",
        maxRateDescription: "Strongly Agree",
        isRequired: true,
        hasComment: true,
        commentText: "",
        commentRequired: true,
        tag: {
          text: "Collaboration",
          color: "#23DFEB",
          backgroundColor: "#23DFEB1F",
        },
      },
      {
        type: "numberRating",
        name: "67497910ee257cea5ae0f469",
        title: "Communicated in a clear, concise and structured manner.",
        rateType: "numberRating",
        displayMode: "buttons",
        rateValues: [
          {
            value: 1,
            text: "01",
          },
          {
            value: 2,
            text: "02",
          },
          {
            value: 3,
            text: "03",
          },
          {
            value: 4,
            text: "04",
          },
          {
            value: 5,
            text: "05",
          },
        ],
        minRateDescription: "Unhappy",
        maxRateDescription: "Delighted",
        isRequired: true,
        hasComment: true,
        commentText: "",
        commentRequired: true,
        tag: {
          text: "Communication",
          color: "#28C76F",
          backgroundColor: "#28C76F1F",
        },
      },
      {
        type: "numberRating",
        name: "67497910ee257cea5ae0f46a",
        title:
          "Took initiative in leading team for tasks to be accomplished and recognized team members for their contributions",
        rateType: "numberRating",
        displayMode: "buttons",
        rateValues: [
          {
            value: 1,
            text: "01",
          },
          {
            value: 2,
            text: "02",
          },
          {
            value: 3,
            text: "03",
          },
          {
            value: 4,
            text: "04",
          },
          {
            value: 5,
            text: "05",
          },
        ],
        minRateDescription: "Strongly Disagree",
        maxRateDescription: "Strongly Agree",
        isRequired: true,
        hasComment: true,
        commentText: "",
        commentRequired: true,
        tag: {
          text: "Leadership",
          color: "#0185E4",
          backgroundColor: "#0185E41F",
        },
      },
      {
        type: "numberRating",
        name: "67497910ee257cea5ae0f46f",
        title:
          "Delivered on assigned tasks in a timely and effective manner to achieve expected output.",
        rateType: "numberRating",
        displayMode: "buttons",
        rateValues: [
          {
            value: 1,
            text: "01",
          },
          {
            value: 2,
            text: "02",
          },
          {
            value: 3,
            text: "03",
          },
          {
            value: 4,
            text: "04",
          },
          {
            value: 5,
            text: "05",
          },
        ],
        minRateDescription: "Strongly Disagree",
        maxRateDescription: "Strongly Agree",
        isRequired: true,
        hasComment: true,
        commentText: "",
        commentRequired: true,
        tag: {
          text: "Effectiveness",
          color: "#FFD966",
          backgroundColor: "#FFD9661F",
        },
      },
      {
        type: "numberRating",
        name: "67497910ee257cea5ae0f473",
        title:
          "Considered multiple solutions before selecting a specific course of action.",
        rateType: "numberRating",
        displayMode: "buttons",
        rateValues: [
          {
            value: 1,
            text: "01",
          },
          {
            value: 2,
            text: "02",
          },
          {
            value: 3,
            text: "03",
          },
          {
            value: 4,
            text: "04",
          },
          {
            value: 5,
            text: "05",
          },
        ],
        minRateDescription: "Strongly Disagree",
        maxRateDescription: "Strongly Agree",
        isRequired: true,
        hasComment: true,
        commentText: "",
        commentRequired: true,
        tag: {
          text: "Problem Solving",
          color: "#7367F0",
          backgroundColor: "#7367F01F",
        },
      },
      {
        type: "numberRating",
        name: "67497910ee257cea5ae0f478",
        title: "Generated new ideas and solutions to achieve milestone goals.",
        rateType: "numberRating",
        displayMode: "buttons",
        rateValues: [
          {
            value: 1,
            text: "01",
          },
          {
            value: 2,
            text: "02",
          },
          {
            value: 3,
            text: "03",
          },
          {
            value: 4,
            text: "04",
          },
          {
            value: 5,
            text: "05",
          },
        ],
        minRateDescription: "Strongly Disagree",
        maxRateDescription: "Strongly Agree",
        isRequired: true,
        hasComment: true,
        commentText: "",
        commentRequired: true,
        tag: {
          text: "Innovation",
          color: "#28C76F",
          backgroundColor: "#28C76F1F",
        },
      },
      {
        type: "kudosgroup",
        name: "recognition",
        title: "Give a Kudos to this talent",
        choices: [
          {
            value: "kudos",
            text: "Kudos",
          },
          {
            value: "na",
            text: "NA",
          },
        ],
        displayMode: "buttons",
        isRequired: true,
        hasComment: true,
        commentText: "Your Comment",
        commentRequired: true,
        tag: {
          text: "Recognition",
          color: "#FF9F43",
          backgroundColor: "#FF9F431F",
        },
        competency: {
          isRequired: true,
          title: "Select applicable competencies",
          choices: [
            {
              name: "Collaboration and Teamwork",
              abbreviation: "COL",
              colorCode: "#0DA8B2",
              id: "6749790dee257cea5ae0f45e",
            },
            {
              name: "Communication",
              abbreviation: "COM",
              colorCode: "#FF9F43",
              id: "6749790dee257cea5ae0f45f",
            },
            {
              name: "Leadership",
              abbreviation: "LDR",
              colorCode: "#7367F0",
              id: "6749790eee257cea5ae0f460",
            },
            {
              name: "Effectiveness/Productivity",
              abbreviation: "EFF",
              colorCode: "#2196F3",
              id: "6749790fee257cea5ae0f461",
            },
            {
              name: "Problem Solving",
              abbreviation: "ANT",
              colorCode: "#28C76F",
              id: "6749790fee257cea5ae0f462",
            },
            {
              name: "Innovation",
              abbreviation: "INT",
              colorCode: "#F6C01C",
              id: "67497910ee257cea5ae0f463",
            },
          ],
        },
      },
    ],
    type: "PEER_TO_PEER",
  },
  {
    _id: "67114e4b2eb1fcb4cffcc75f",
    elements: [
      {
        type: "numberRating",
        name: "67497910ee257cea5ae0f465",
        rateType: "numberRating",
        title:
          "You worked as a team player, consistently seeking inputs and collaborating with team members.",
        tag: {
          text: "Collaboration",
          color: "#23DFEB",
          backgroundColor: "#23DFEB1F",
        },
        rateValues: [
          {
            value: 1,
            text: "01",
          },
          {
            value: 2,
            text: "02",
          },
          {
            value: 3,
            text: "03",
          },
          {
            value: 4,
            text: "04",
          },
          {
            value: 5,
            text: "05",
          },
        ],
        hasComment: true,
        commentText: "",
        commentPlaceHolder: "Please type here",
        minRateDescription: "Strongly Disagree",
        maxRateDescription: "Strongly Agree",
        isRequired: true,
        commentRequired: true,
      },
      {
        type: "numberRating",
        name: "67497910ee257cea5ae0f468",
        rateType: "numberRating",
        title: "You communicated in a clear, concise and structured manner.",
        tag: {
          text: "Communication",
          color: "#FF9F43",
          backgroundColor: "#FF9F431F",
        },
        rateValues: [
          {
            value: 1,
            text: "01",
          },
          {
            value: 2,
            text: "02",
          },
          {
            value: 3,
            text: "03",
          },
          {
            value: 4,
            text: "04",
          },
          {
            value: 5,
            text: "05",
          },
        ],
        hasComment: true,
        commentText: "",
        commentPlaceHolder: "Please type here",
        minRateDescription: "Strongly Disagree",
        maxRateDescription: "Strongly Agree",
        isRequired: true,
        commentRequired: true,
      },
      {
        type: "numberRating",
        name: "67497910ee257cea5ae0f46b",
        rateType: "numberRating",
        title:
          "You demonstrated initiative in coordinating team actions and recognized team members for their contributions.",
        tag: {
          text: "Leadership",
          color: "#28C76F",
          backgroundColor: "#28C76F1F",
        },
        rateValues: [
          {
            value: 1,
            text: "01",
          },
          {
            value: 2,
            text: "02",
          },
          {
            value: 3,
            text: "03",
          },
          {
            value: 4,
            text: "04",
          },
          {
            value: 5,
            text: "05",
          },
        ],
        hasComment: true,
        commentText: "",
        commentPlaceHolder: "Please type here",
        minRateDescription: "Strongly Disagree",
        maxRateDescription: "Strongly Agree",
        isRequired: true,
        commentRequired: true,
      },
      {
        type: "numberRating",
        name: "67497910ee257cea5ae0f46e",
        rateType: "numberRating",
        title:
          "You delivered on assigned tasks in a timely and effective manner to achieve expected output.",
        tag: {
          text: "Effectiveness",
          color: "#0185E4",
          backgroundColor: "#0185E41F",
        },
        rateValues: [
          {
            value: 1,
            text: "01",
          },
          {
            value: 2,
            text: "02",
          },
          {
            value: 3,
            text: "03",
          },
          {
            value: 4,
            text: "04",
          },
          {
            value: 5,
            text: "05",
          },
        ],
        hasComment: true,
        commentText: "",
        commentPlaceHolder: "Please type here",
        minRateDescription: "Strongly Disagree",
        maxRateDescription: "Strongly Agree",
        isRequired: true,
        commentRequired: true,
      },
      {
        type: "numberRating",
        name: "67497910ee257cea5ae0f474",
        rateType: "numberRating",
        title:
          "You considered multiple solutions before selecting a specific course of action.",
        tag: {
          text: "Problem Solving",
          color: "#FFD966",
          backgroundColor: "#FFD9661F",
        },
        rateValues: [
          {
            value: 1,
            text: "01",
          },
          {
            value: 2,
            text: "02",
          },
          {
            value: 3,
            text: "03",
          },
          {
            value: 4,
            text: "04",
          },
          {
            value: 5,
            text: "05",
          },
        ],
        hasComment: true,
        commentText: "",
        commentPlaceHolder: "Please type here",
        minRateDescription: "Strongly Disagree",
        maxRateDescription: "Strongly Agree",
        isRequired: true,
        commentRequired: true,
      },
      {
        type: "numberRating",
        name: "67497910ee257cea5ae0f477",
        rateType: "numberRating",
        title:
          "You generated new ideas and solutions to achieve milestone goals. ",
        tag: {
          text: "Innovation",
          color: "#23DFEB",
          backgroundColor: "#23DFEB1F",
        },
        rateValues: [
          {
            value: 1,
            text: "01",
          },
          {
            value: 2,
            text: "02",
          },
          {
            value: 3,
            text: "03",
          },
          {
            value: 4,
            text: "04",
          },
          {
            value: 5,
            text: "05",
          },
        ],
        hasComment: true,
        commentText: "",
        commentPlaceHolder: "Please type here",
        minRateDescription: "Strongly Disagree",
        maxRateDescription: "Strongly Agree",
        isRequired: true,
        commentRequired: true,
      },
      {
        type: "comment",
        name: "qualitativeFeedback-Comment",
        title: "Qualitative Feedback",
        tag: {
          text: "Feedback",
          color: "#7367F0",
          backgroundColor: "#7367F01F",
        },
        placeholder: "Please type here",
        isRequired: true,
      },
    ],
    type: "SELF",
  },
  {
    _id: "673c81e2deed7cfe6bb48e9d",
    elements: [
      {
        type: "numberRating",
        name: "67497910ee257cea5ae0f464",
        title:
          "Worked as a team player, consistently seeking inputs and collaborating with team members. ",
        rateType: "numberRating",
        displayMode: "buttons",
        rateValues: [
          {
            value: 1,
            text: "01",
          },
          {
            value: 2,
            text: "02",
          },
          {
            value: 3,
            text: "03",
          },
          {
            value: 4,
            text: "04",
          },
          {
            value: 5,
            text: "05",
          },
        ],
        minRateDescription: "Strongly Disagree",
        maxRateDescription: "Strongly Agree",
        isRequired: true,
        hasComment: true,
        commentText: "",
        tag: {
          text: "Collaboration",
          color: "#23DFEB",
          backgroundColor: "#23DFEB1F",
        },
      },
      {
        type: "numberRating",
        name: "67497910ee257cea5ae0f467",
        title: "Communicated in a clear, concise and structured manner",
        rateType: "numberRating",
        displayMode: "buttons",
        rateValues: [
          {
            value: 1,
            text: "01",
          },
          {
            value: 2,
            text: "02",
          },
          {
            value: 3,
            text: "03",
          },
          {
            value: 4,
            text: "04",
          },
          {
            value: 5,
            text: "05",
          },
        ],
        minRateDescription: "Unhappy",
        maxRateDescription: "Delighted",
        isRequired: true,
        hasComment: true,
        commentText: "",
        tag: {
          text: "Communication",
          color: "#FF9F43",
          backgroundColor: "#FF9F431F",
        },
      },
      {
        type: "numberRating",
        name: "67497910ee257cea5ae0f46a",
        title:
          "Demonstrated initiative in coordinating team actions and recognized team members for their contributions  ",
        rateType: "numberRating",
        displayMode: "buttons",
        rateValues: [
          {
            value: 1,
            text: "01",
          },
          {
            value: 2,
            text: "02",
          },
          {
            value: 3,
            text: "03",
          },
          {
            value: 4,
            text: "04",
          },
          {
            value: 5,
            text: "05",
          },
        ],
        minRateDescription: "Strongly Disagree",
        maxRateDescription: "Strongly Agree",
        isRequired: true,
        hasComment: true,
        commentText: "",
        tag: {
          text: "Leadership",
          color: "#7367F0",
          backgroundColor: "#7367F01F",
        },
      },
      {
        type: "numberRating",
        name: "67497910ee257cea5ae0f46d",
        title:
          "Delivered on assigned tasks in a timely and effective manner to achieve expected output",
        rateType: "numberRating",
        displayMode: "buttons",
        rateValues: [
          {
            value: 1,
            text: "01",
          },
          {
            value: 2,
            text: "02",
          },
          {
            value: 3,
            text: "03",
          },
          {
            value: 4,
            text: "04",
          },
          {
            value: 5,
            text: "05",
          },
        ],
        minRateDescription: "Strongly Disagree",
        maxRateDescription: "Strongly Agree",
        isRequired: true,
        hasComment: true,
        commentText: "",
        tag: {
          text: "Effectiveness",
          color: "#2196F3",
          backgroundColor: "#2196F31F",
        },
      },
      {
        type: "numberRating",
        name: "67497910ee257cea5ae0f473",
        title:
          "Considered multiple solutions before selecting a specific course of action",
        rateType: "numberRating",
        displayMode: "buttons",
        rateValues: [
          {
            value: 1,
            text: "01",
          },
          {
            value: 2,
            text: "02",
          },
          {
            value: 3,
            text: "03",
          },
          {
            value: 4,
            text: "04",
          },
          {
            value: 5,
            text: "05",
          },
        ],
        minRateDescription: "Strongly Disagree",
        maxRateDescription: "Strongly Agree",
        isRequired: true,
        hasComment: true,
        commentText: "",
        tag: {
          text: "Problem Solving",
          color: "#28C76F",
          backgroundColor: "#28C76F1F",
        },
      },
      {
        type: "numberRating",
        name: "67497910ee257cea5ae0f476",
        title: "Generated new ideas and solutions to achieve milestone goals",
        rateType: "numberRating",
        displayMode: "buttons",
        rateValues: [
          {
            value: 1,
            text: "01",
          },
          {
            value: 2,
            text: "02",
          },
          {
            value: 3,
            text: "03",
          },
          {
            value: 4,
            text: "04",
          },
          {
            value: 5,
            text: "05",
          },
        ],
        minRateDescription: "Strongly Disagree",
        maxRateDescription: "Strongly Agree",
        isRequired: true,
        hasComment: true,
        commentText: "",
        tag: {
          text: "Innovation",
          color: "#FFD966",
          backgroundColor: "#FFD9661F",
        },
      },
      {
        type: "areacheckbox",
        name: "areasOfDevelopment",
        title: "Areas of Development",
        choices: [
          "Communication",
          "Collaboration & Teamwork",
          "Time Management",
          "Goal setting Skills",
          "Project Delivery Skills",
          "None",
          "Other",
        ],
        isRequired: true,
        hasComment: true,
        commentText: "",
        tag: {
          text: "Improvement",
          color: "#0DA8B2",
          backgroundColor: "#0DA8B21F",
        },
      },
      {
        type: "wowgroup",
        name: "recognition",
        title: "Give a WOW to the user for their demonstration of excellence",
        choices: [
          {
            value: "wow",
            text: "WOW",
          },
          {
            value: "na",
            text: "NA",
          },
        ],
        isRequired: true,
        hasComment: true,
        commentText: "Add a comment",
        tag: {
          text: "Recognition",
          color: "#584CDB",
          backgroundColor: "#584CDB1F",
        },
        competency: {
          isRequired: true,
          title: "Select applicable competencies",
          choices: [
            {
              name: "Collaboration and Teamwork",
              abbreviation: "COL",
              colorCode: "#0DA8B2",
              id: "6749790dee257cea5ae0f45e",
            },
            {
              name: "Communication",
              abbreviation: "COM",
              colorCode: "#FF9F43",
              id: "6749790dee257cea5ae0f45f",
            },
            {
              name: "Leadership",
              abbreviation: "LDR",
              colorCode: "#7367F0",
              id: "6749790eee257cea5ae0f460",
            },
            {
              name: "Effectiveness/Productivity",
              abbreviation: "EFF",
              colorCode: "#2196F3",
              id: "6749790fee257cea5ae0f461",
            },
            {
              name: "Problem Solving",
              abbreviation: "ANT",
              colorCode: "#28C76F",
              id: "6749790fee257cea5ae0f462",
            },
            {
              name: "Innovation",
              abbreviation: "INT",
              colorCode: "#F6C01C",
              id: "67497910ee257cea5ae0f463",
            },
          ],
        },
      },
      {
        type: "comment",
        name: "qualitativeFeedback-Comment",
        title: "Qualitative Feedback",
        tag: {
          text: "Feedback",
          color: "#FF9F43",
          backgroundColor: "#FF9F431F",
        },
        placeholder: "Please type here",
        isRequired: true,
      },
    ],
    type: "MANAGER_TO_PEER",
  },
  {
    _id: "673c8288deed7cfe6bb48e9f",
    elements: [
      {
        type: "numberRating",
        name: "67497910ee257cea5ae0f470",
        rateType: "numberRating",
        title:
          "The team delivered on all committed tasks in the current milestone.",
        tag: {
          text: "Completeness",
          color: "#584CDB",
          backgroundColor: "#584CDB1F",
        },
        rateValues: [
          {
            value: 1,
            text: "01",
          },
          {
            value: 2,
            text: "02",
          },
          {
            value: 3,
            text: "03",
          },
          {
            value: 4,
            text: "04",
          },
          {
            value: 5,
            text: "05",
          },
        ],
        hasComment: true,
        commentText: "",
        commentPlaceHolder: "Please type here",
        minRateDescription: "Strongly Disagree",
        maxRateDescription: "Strongly Agree",
        isRequired: true,
      },
      {
        type: "numberRating",
        name: "67497910ee257cea5ae0f471",
        rateType: "numberRating",
        title:
          "The team delivered high quality output on submissions in the current milestone.",
        tag: {
          text: "Quality of Deliverables",
          color: "#23DFEB",
          backgroundColor: "#23DFEB1F",
        },
        rateValues: [
          {
            value: 1,
            text: "01",
          },
          {
            value: 2,
            text: "02",
          },
          {
            value: 3,
            text: "03",
          },
          {
            value: 4,
            text: "04",
          },
          {
            value: 5,
            text: "05",
          },
        ],
        hasComment: true,
        commentText: "",
        commentPlaceHolder: "Please type here",
        minRateDescription: "Strongly Disagree",
        maxRateDescription: "Strongly Agree",
        isRequired: true,
      },
      {
        type: "numberRating",
        name: "67497910ee257cea5ae0f472",
        rateType: "numberRating",
        title: "The team met all desired timelines in the current milestone.",
        tag: {
          text: "Timeliness",
          color: "#FFD966",
          backgroundColor: "#FFD9661F",
        },
        rateValues: [
          {
            value: 1,
            text: "01",
          },
          {
            value: 2,
            text: "02",
          },
          {
            value: 3,
            text: "03",
          },
          {
            value: 4,
            text: "04",
          },
          {
            value: 5,
            text: "05",
          },
        ],
        hasComment: true,
        commentText: "",
        commentPlaceHolder: "Please type here",
        minRateDescription: "Strongly Disagree",
        maxRateDescription: "Strongly Agree",
        isRequired: true,
      },
      {
        type: "numberRating",
        name: "67497910ee257cea5ae0f479",
        rateType: "numberRating",
        title:
          "The team demonstrated out of the box thinking in the current milestone. ",
        tag: {
          text: "Innovation",
          color: "#28C76F",
          backgroundColor: "#28C76F1F",
        },
        rateValues: [
          {
            value: 1,
            text: "01",
          },
          {
            value: 2,
            text: "02",
          },
          {
            value: 3,
            text: "03",
          },
          {
            value: 4,
            text: "04",
          },
          {
            value: 5,
            text: "05",
          },
        ],
        hasComment: true,
        commentText: "",
        commentPlaceHolder: "Please type here",
        minRateDescription: "Strongly Disagree",
        maxRateDescription: "Strongly Agree",
        isRequired: true,
      },
      {
        type: "gridcheckbox",
        name: "topLeaders",
        title:
          "Identify one or more team members who displayed leadership qualities within the current milestone",
        choices: [
          {
            first_name: "Supratik",
            last_name: "Chakraborty",
            image_uri:
              "https://trudevsa.blob.core.windows.net/tru-public/profile/67078a36ab23e90ffd91a191/9d431482-e961-47bb-998b-9e99946760c4.jpeg",
            role_name: "AI Engineer",
            appreciation_score: null,
            averageRating: null,
            team_id: "673f3c4ffc73710771bfe045",
            _id: "67078a36ab23e90ffd91a191",
          },
          {
            first_name: "FlexFlex",
            last_name: "Anan",
            image_uri: "",
            role_name: "AI Ethics Specialist",
            appreciation_score: null,
            averageRating: 3.7,
            team_id: "673f3c4ffc73710771bfe045",
            _id: "672b4378583e86b84cbd51c3",
          },
          {
            first_name: "Praneeth",
            last_name: "Reddy",
            image_uri:
              "https://trudevsa.blob.core.windows.net/tru-public/profile/670619f375eb631031262a69/bb3861ab-a7b5-4345-9a5f-04f6968af330.jpg",
            role_name: "Algorithm Engineer",
            appreciation_score: null,
            averageRating: 1.8,
            team_id: "673f3c4ffc73710771bfe045",
            _id: "670619f375eb631031262a69",
          },
        ],
        choicesType: "project_team",
        layoutType: "grid",
        isRequired: true,
        tag: {
          text: "Top Leaders",
          color: "#2196F3",
          backgroundColor: "#2196F31F",
        },
      },
      {
        type: "comment",
        name: "qualitativeFeedback-Comment",
        title: "Qualitative Feedback",
        tag: {
          text: "Feedback",
          color: "#FF9F43",
          backgroundColor: "#FF9F431F",
        },
        placeholder: "Please type here",
        isRequired: true,
      },
    ],
    type: "MANAGER_TO_TEAM",
  },
];
