import routes from "./routes";
import { createBrowserRouter } from "react-router-dom";
import { createElement } from "react";

// Page Imports
import Signup from "@/pages/signup/Signup";

// Create router with Layout wrapper for most routes
const router = createBrowserRouter([
  {
    path: routes.signup.path,
    element: createElement(Signup),
  },
]);

export default router;
