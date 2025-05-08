export const mockWorkflows = [
  {
    id: "681a037b79b19b80ceebcba8",
    name: "Workflow 1",
    createdAt: 1746535291909,
    updatedAt: 1746535291909,
    isDeleted: false,
    config: {
      resumeEvaluationConfig: {
        resumeWeight: 30,
        competencies: [
          {
            name: "Competency 1",
            expectations: "Expectations for Competency 1",
            weight: 50,
          },
          {
            name: "Competency 2",
            expectations: "Expectations for Competency 2",
            weight: 50,
          },
        ],
      },
      assessmentEvaluationConfig: {
        assessmentWeight: 70,
        sections: [
          {
            name: "Section 1",
            weight: 50,
          },
          {
            name: "Section 2",
            weight: 30,
          },
          {
            name: "Section 3",
            weight: 20,
          },
        ],
      },
    },
  },
  {
    id: "681a037b79b19b80ceebcba9",
    name: "Frontend Developer Hiring",
    createdAt: 1746435291909,
    updatedAt: 1746535191909,
    isDeleted: false,
    config: {
      resumeEvaluationConfig: {
        resumeWeight: 40,
        competencies: [
          {
            name: "JavaScript Proficiency",
            expectations:
              "Strong understanding of modern JavaScript and frameworks",
            weight: 40,
          },
          {
            name: "UI/UX Skills",
            expectations: "Experience with responsive design and accessibility",
            weight: 30,
          },
          {
            name: "Problem Solving",
            expectations: "Ability to debug and optimize frontend code",
            weight: 30,
          },
        ],
      },
      assessmentEvaluationConfig: {
        assessmentWeight: 60,
        sections: [
          {
            name: "Coding Challenge",
            weight: 60,
          },
          {
            name: "System Design",
            weight: 20,
          },
          {
            name: "Technical Interview",
            weight: 20,
          },
        ],
      },
    },
  },
  {
    id: "681a037b79b19b80ceebcbaa",
    name: "Data Science Team",
    createdAt: 1746335291909,
    updatedAt: 1746435291909,
    isDeleted: false,
    config: {
      resumeEvaluationConfig: {
        resumeWeight: 25,
        competencies: [
          {
            name: "Machine Learning",
            expectations: "Experience with ML algorithms and frameworks",
            weight: 35,
          },
          {
            name: "Data Analysis",
            expectations:
              "Proficiency in statistical analysis and data visualization",
            weight: 35,
          },
          {
            name: "Programming Skills",
            expectations: "Python and R programming experience",
            weight: 30,
          },
        ],
      },
      assessmentEvaluationConfig: {
        assessmentWeight: 75,
        sections: [
          {
            name: "Technical Assessment",
            weight: 40,
          },
          {
            name: "Case Study",
            weight: 40,
          },
          {
            name: "Communication Skills",
            weight: 20,
          },
        ],
      },
    },
  },
  {
    id: "681a037b79b19b80ceebcbab",
    name: "Product Management",
    createdAt: 1746235291909,
    updatedAt: 1746335291909,
    isDeleted: false,
    config: {
      resumeEvaluationConfig: {
        resumeWeight: 35,
        competencies: [
          {
            name: "Product Strategy",
            expectations: "Experience defining product vision and roadmap",
            weight: 40,
          },
          {
            name: "User Research",
            expectations: "Ability to gather and analyze user feedback",
            weight: 30,
          },
          {
            name: "Technical Background",
            expectations: "Understanding of software development processes",
            weight: 30,
          },
        ],
      },
      assessmentEvaluationConfig: {
        assessmentWeight: 65,
        sections: [
          {
            name: "Product Case Study",
            weight: 50,
          },
          {
            name: "Stakeholder Management",
            weight: 30,
          },
          {
            name: "Analytical Skills",
            weight: 20,
          },
        ],
      },
    },
  },
];
