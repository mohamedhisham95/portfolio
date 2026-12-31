import { MotionConfig } from "framer-motion";
import {
  BrowserRouter as Router,
  Navigate,
  Route,
  Routes,
} from "react-router-dom";

import { HOME_URL, PROJECT_DETAIL_URL } from "@/constants/routes";
import { HomePage, ProjectDetailPage } from "@/pages";

export function AppRoutes() {
  return (
    <MotionConfig reducedMotion="user">
      <Router basename={import.meta.env.BASE_URL}>
        <Routes>
          <Route path={HOME_URL} element={<HomePage />} />
          <Route path={PROJECT_DETAIL_URL} element={<ProjectDetailPage />} />
          <Route path="*" element={<Navigate to={HOME_URL} replace />} />
        </Routes>
      </Router>
    </MotionConfig>
  );
}
