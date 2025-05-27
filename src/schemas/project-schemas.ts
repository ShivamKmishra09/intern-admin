import * as yup from "yup";
import { Priority } from "@/constraints/enums/core-enums";
export const AddTodoSchema = yup.object().shape({
  name: yup.string().required("Name is required"),
  priority: yup
    .mixed<Priority>()
    .oneOf(Object.values(Priority), "Priority must be High, Medium, or Low")
    .required("Priority is required"),
});

export const EditTodoSchema = yup.object().shape({
  name: yup.string().required("Name is required"),
  priority: yup
    .mixed<Priority>()
    .oneOf(Object.values(Priority), "Priority must be High, Medium, or Low")
    .required("Priority is required"),
});
