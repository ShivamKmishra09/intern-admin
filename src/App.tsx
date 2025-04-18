/* eslint-disable react/react-in-jsx-scope */
import { Route, BrowserRouter as Router, Routes } from "react-router-dom";
import Departments from "./pages/departments/Departments";
import OrganizationDetails from "./pages/organization-details/OrganizationDetails";

import Layout from "./layout/Layout";
import "./index.css";
import Billing from "./pages/billing/Billing";
import Users from "./pages/users/Users";
import Talents from "./pages/talents/Talents";
import Signup from "./pages/signup/Signup";

function App() {
  return (
    <Router>
      <Routes>
        <Route
          path="/departments"
          element={
            <Layout>
              <Departments />
            </Layout>
          }
        />
        <Route
          path="/billing"
          element={
            <Layout>
              <Billing />
            </Layout>
          }
        />
        <Route
          path="/"
          element={
            <Layout>
              <OrganizationDetails />
            </Layout>
          }
        />
        <Route
          path="/users"
          element={
            <Layout>
              <Users />
            </Layout>
          }
        />
        <Route
          path="/talents"
          element={
            <Layout>
              <Talents />
            </Layout>
          }
        />
        <Route path="/signup" element={<Signup />} />
      </Routes>
    </Router>
  );
}

export default App;
