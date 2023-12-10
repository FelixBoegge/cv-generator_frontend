import "bootstrap/dist/css/bootstrap.css";
import "bootstrap/dist/js/bootstrap.bundle";
import { Routes, Route } from 'react-router-dom';

import Homepage from "./pages/Homepage";
import CVPersonalInfoPage from "./pages/CVPersonalInfoPage";
import CVExperiencePage from "./pages/CVExperiencePage";
import CVEducationPage from "./pages/CVEducationPage";
import CVSkillsPage from "./pages/CVSkillsPage";
import SummaryPage from "./pages/SummaryPage";
import NavSidebar from "./components/NavSidebar";


function App() {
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
