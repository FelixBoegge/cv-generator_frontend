// import './App.css';
import "bootstrap/dist/css/bootstrap.css";
import "bootstrap/dist/js/bootstrap.bundle";
import { Routes, Route } from 'react-router-dom';

import Homepage from "./pages/Homepage";
import CVPersonalInfoPage from "./pages/CVPersonalInfoPage";
import CVExperiencePage from "./pages/CVExperiencePage";
import CVEducationPage from "./pages/CVEducationPage";
import CVSkillsPage from "./pages/CVSkillsPage";

import NavSidebar from "./components/NavSidebar";

import CVFormComponent from "./components/Forms/CVFormComponent";
import SuccessPage from './pages/SuccessPage';

// Counter - component in which we used REDUX - keep it here as instruction
import { Counter } from "./features/counter/counter";

function App() {
  return (
    <div className="bg-body-secondary">
      <div>
        <NavSidebar />
      </div>

      <div className="main">
        <Routes>
          <Route path="/" element={<Homepage />} />
          <Route path="/counter" element={<Counter />} />
          <Route path="/personal-info" element={<CVPersonalInfoPage />} />
          <Route path="/experience" element={<CVExperiencePage />} />
          <Route path="/education" element={<CVEducationPage />} />
          <Route path="/skills" element={<CVSkillsPage />} />
          <Route path="/success" element={<SuccessPage />} />
          <Route path="/cv-form" element={<CVFormComponent />} />
        </Routes>
      </div>
    </div>
  );
}

export default App;
