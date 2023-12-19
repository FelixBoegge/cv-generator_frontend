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
import NavSidebar from "./components/NavSidebar";
import { useEffect } from "react";


function App() {

  const apiPathMinMaxNumberInput = "http://localhost:8088/api/v1/min-max-number-input";

  useEffect(() => {
    axios
      .get(apiPathMinMaxNumberInput)
      .then((response) => setMinMaxNumberInput(response.data))
      .catch((error) => console.error("Min/ Max Number of Input Values could not be retrieved.", error));
  }, []);

  const setMinMaxNumberInput = (data) => {
    console.log(data);
  };


  return (
    <div className="bg-body-secondary">
      <nav>
        <NavSidebar />
      </nav>

      <main className="main">
        <Routes>
          <Route path="/" element={<Homepage />} />
          <Route path="/personal-info" element={<CVPersonalInfoPage />} />
          <Route path="/experience" element={<CVExperiencePage />} />
          <Route path="/education" element={<CVEducationPage />} />
          <Route path="/skills/*" element={<CVSkillsPage />} />
          <Route path="/summary" element={<SummaryPage />} />
        </Routes>
      </main>
    </div>
  );
}

export default App;
