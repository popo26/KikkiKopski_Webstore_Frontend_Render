import { BrowserRouter as Router, Route, Routes } from "react-router-dom";
import HomePage from "../pages/general/HomePage";
import ProjectsPage from "../pages/general/ProjectsPage";
import ContactPage from "../pages/general/ContactPage";
import AboutPage from "../pages/general/AboutPage";
import IndividualPortfolioPage from "../pages/general/IndividualPortfolioPage";
import LoginPage from "../pages/auth/LoginPage";
import RegisterPage from "../pages/auth/RegisterPage";
import AccountActivatePage from "../pages/auth/AccountActivatePage";
import ForgotPasswordPage from "../pages/auth/ForgotPasswordPage";
import AccessAccountPage from "../pages/auth/AccessAccountPage";
import DashboardPage from "../pages/user/DashboardPage";
import CreateProjectPage from "../pages/user/project/CreateProjectPage";
import PrivateRoutes from "./PrivateRoutes";
import CreateEarringsPage from "../pages/user/project/CreateEarringsPage";
import CreateOthersPage from "../pages/user/project/CreateOthersPage";
import CreateCustomWorkPage from "../pages/user/project/CreateCustomWorkPage";
import ProfilePage from "../pages/user/ProfilePage";
import SettingsPage from "../pages/user/SettingsPage";
import EditProjectPage from "../pages/user/project/EditProjectPage";

export default function AppRoutes() {
  return (
    <div>
      <Routes>
        <Route index element={<HomePage />} />
        <Route
          path="/projects"
          element={<ProjectsPage />}
        />

        <Route path="/project/:slug" element={<IndividualPortfolioPage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/contact/:slug" element={<ContactPage />} />

        <Route path="/about" element={<AboutPage />} />

        {/* Link only */}
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />

        <Route
          path="/auth/account-activate/:token"
          element={<AccountActivatePage />}
        />
        <Route path="/auth/forgot-password" element={<ForgotPasswordPage />} />
        <Route
          path="/auth/access-account/:token"
          element={<AccessAccountPage />}
        />

        {/* Protected routes */}
        <Route path="/" element={<PrivateRoutes />}>
          <Route path="dashboard" element={<DashboardPage />} />
          <Route path="project/create" element={<CreateProjectPage />} />
          <Route
            path="project/create/earrings"
            element={<CreateEarringsPage />}
          />
          <Route
            path="project/create/ringsandothers"
            element={<CreateOthersPage />}
          />
          <Route
            path="project/create/customwork"
            element={<CreateCustomWorkPage />}
          />
          <Route path="user/profile" element={<ProfilePage />} />
          <Route path="user/settings" element={<SettingsPage />} />
          <Route path="user/project/:slug" element={<EditProjectPage />} />
        </Route>
      </Routes>
    </div>
  );
}
