import { ProjectDevelopmentQuality } from "@/constraints/types/project-details-types";

export const getGradeColor = (grade: string) => {
  switch (grade) {
    case "A":
      return "bg-green-100 text-green-800";
    case "B":
      return "bg-blue-100 text-blue-800";
    case "C":
      return "bg-yellow-100 text-yellow-500";
    case "D":
      return "bg-orange-100 text-orange-500";
    case "F":
      return "bg-red-100 text-red-800";
    default:
      return "bg-gray-100 text-gray-800";
  }
};

// Calculate average grade
export const getAverageGrade = (data: ProjectDevelopmentQuality[]) => {
  const gradeValues: number[] = data.map((item) => {
    const grade = item.overallGrade;
    switch (grade) {
      case "A":
        return 4;
      case "B":
        return 3;
      case "C":
        return 2;
      case "D":
        return 1;
      case "F":
        return 0;
      default:
        return 0;
    }
  });
  const avgGradeValue =
    gradeValues.reduce((sum, grade) => sum + grade, 0) / gradeValues.length;
  const avgGrade =
    ["F", "D", "C", "B", "A"][Math.floor(avgGradeValue)] || "N/A";

  return avgGrade;
};

export const getSonarqubeGradeColor = (grade: string) => {
  switch (grade) {
    case "A":
      return "bg-green-500 text-white";
    case "B":
      return "bg-yellow-500 text-white";
    case "C":
      return "bg-orange-500 text-white";
    case "D":
      return "bg-red-500 text-white";
    default:
      return "bg-gray-500 text-white";
  }
};
