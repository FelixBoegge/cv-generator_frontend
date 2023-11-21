// import './App.css';
import "bootstrap/dist/css/bootstrap.css";
import "bootstrap/dist/js/bootstrap.bundle";
import { Routes, Route } from 'react-router-dom';

import CVTemplatePage from './pages/CVTemplatePage';
import SuccessPage from './pages/SuccessPage';

function App() {
  return (
    <div className="bg-body-secondary">
      <Routes>
        <Route path="/" element={<CVTemplatePage />} />
        <Route path="/success" element={<SuccessPage />} />
      </Routes>
    </div>
  );
}

export default App;
