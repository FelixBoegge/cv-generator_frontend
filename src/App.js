import "bootstrap/dist/css/bootstrap.css";
import "bootstrap/dist/js/bootstrap.bundle";
import { Routes, Route } from 'react-router-dom';
import axios from "axios";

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
import { useEffect } from "react";
import { useDispatch } from "react-redux";
import {
  setMaxCertificate, setMaxCompetence, setMaxEducation, setMaxExperience, setMaxInterest,
  setMaxKeyModule, setMaxLanguage, setMaxPositionFeature, setMinCertificate, setMinCompetence,
  setMinEducation, setMinExperience, setMinInterest, setMinKeyModule, setMinLanguage, setMinPositionFeature
} from "./features/minMaxNumberInputSlice";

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

  const apiPathMinMaxNumberInput = "http://localhost:8088/api/v1/min-max-number-input";
  const dispatch = useDispatch();

  useEffect(() => {
    axios
      .get(apiPathMinMaxNumberInput)
      .then((response) => {
        setMinMaxNumberInput(response.data)})
      .catch((error) => console.error("Min/ Max Number of Input Values could not be retrieved.", error));
  }, []);

  const setMinMaxNumberInput = (data) => {
    dispatch(setMinExperience(data.minExperience));
    dispatch(setMaxExperience(data.maxExperience));
    dispatch(setMinEducation(data.minEducation));
    dispatch(setMaxEducation(data.maxEducation));
    dispatch(setMinPositionFeature(data.minPositionFeature));
    dispatch(setMaxPositionFeature(data.maxPositionFeature));
    dispatch(setMinKeyModule(data.minKeyModule));
    dispatch(setMaxKeyModule(data.maxKeyModule));
    dispatch(setMinCompetence(data.minCompetence));
    dispatch(setMaxCompetence(data.maxCompetence));
    dispatch(setMinCertificate(data.minCertificate));
    dispatch(setMaxCertificate(data.maxCertificate));
    dispatch(setMinLanguage(data.minLanguage));
    dispatch(setMaxLanguage(data.maxLanguage));
    dispatch(setMinInterest(data.minInterest));
    dispatch(setMaxInterest(data.maxInterest));
  };

  return (
    <div className="bg-body-secondary">
      <nav>
        <NavSidebar />
      </nav>

      <main className="main">
        <NavTopbar />
        <Routes>
          <Route path="/" element={<Homepage />} />

          {/* "Create new CV" pages */}
          <Route path="/personal-info" element={<CVPersonalInfoPage />} />
          <Route path="/experience" element={<CVExperiencePage />} />
          <Route path="/education" element={<CVEducationPage />} />
          <Route path="/skills/*" element={<CVSkillsPage />} />
          <Route path="/summary" element={<SummaryPage />} />

          {/* TopNavbar pages */}
          <Route path="/users" element={<UserManagementPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegistrationPage />} />
        </Routes>
      </main>
    </div>
  );
}

export default App;
