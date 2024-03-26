import "bootstrap/dist/css/bootstrap.css";
import "bootstrap/dist/js/bootstrap.bundle";
import { Routes, Route } from 'react-router-dom';

import Homepage from "./pages/Homepage";
import CVPersonalInfoPage from "./pages/CVPersonalInfoPage";
import CVExperiencePage from "./pages/CVExperiencePage";
import CVEducationPage from "./pages/CVEducationPage";
import CVSkillsPage from "./pages/CVSkillsPage";
import SummaryPage from "./pages/SummaryPage";
import NavSidebar from "./components/Molecules/NavSidebar";
import NavTopbar from './components/Molecules/NavTopbar';
import LoginPage from './pages/LoginPage';
import RegistrationPage from "./pages/RegistrationPage";
import UserManagementPage from './pages/UserManagementPage';
import { useDispatch, useSelector } from "react-redux";
import { selectIsLoggedIn } from "./features/loggedInSlice";
import { selectUserData } from "./features/userSlice";
import ProfilePage from "./pages/ProfilePage";
import PasswordChangePage from "./pages/PasswordChangePage"
import PasswordChangeWithQuestionPage from "./pages/PasswordChangeWithQuestionPage"


/**
 * Main App Component
 *
 * The App component serves as the main entry point for the FDM CV Generator application.
 * It includes routing using the React Router's `Routes` and `Route` components.
 * The application structure consists of a navigation sidebar and various pages for CV creation.
 * Axios is used for making HTTP requests to retrieve Min/Max number input values.
 *
 * @component
 * @returns {JSX.Element} - React element
 *
 * @remarks
 * The App component provides the following functionality:
 * - Sets up routing for different pages using `Routes` and `Route` components from React Router.
 * - Fetches Min/Max number input values from the server using Axios and dispatches them to Redux store.
 * - Includes a navigation sidebar and renders different pages based on the current route.
 *
 * @see {@link Homepage}
 * @see {@link CVPersonalInfoPage}
 * @see {@link CVExperiencePage}
 * @see {@link CVEducationPage}
 * @see {@link CVSkillsPage}
 * @see {@link SummaryPage}
 * @see {@link NavSidebar}
 * @see {@link useDispatch}
 * @see {@link setMinMaxNumberInput}
 */

function App() {

  const isLoggedIn = useSelector(selectIsLoggedIn);
  const userData = useSelector(selectUserData);
  
  return (
    <div className="bg-body-secondary">
      { isLoggedIn &&
        <NavSidebar
          username={userData.firstName + " " + userData.lastName}
          role={userData.role}
        />
      }

      <main id="main-container" className={isLoggedIn ? "" : "no-sidebar"}>
        <Routes>
          <Route path="/" element={<Homepage />} />

          {/* "Create new CV" pages */}
          <Route path="/personal-info" element={<CVPersonalInfoPage />} />
          <Route path="/experience" element={<CVExperiencePage />} />
          <Route path="/education" element={<CVEducationPage />} />
          <Route path="/skills/*" element={<CVSkillsPage />} />
          <Route path="/summary" element={<SummaryPage />} />

          <Route path="/login" element={<LoginPage />} />
          <Route path="/registration" element={<RegistrationPage />} />
          <Route path="/profile-page" element={<ProfilePage />} />
          <Route path="/password-change" element={<PasswordChangePage />} />
          <Route path="/password-reset" element={<PasswordChangeWithQuestionPage />} />
          {/* TopNavbar pages */}
          <Route path="/users" element={<UserManagementPage />} />

        </Routes>
      </main>
    </div>
  );
}

export default App;
