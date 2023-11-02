import './App.css';
import {Routes, Route} from 'react-router-dom';

import CVTemplatePage from './pages/CVTemplatePage';
import SuccessPage from './pages/SuccessPage';

function App() {
  return (
    <div>
      <Routes>
        <Route path="/" element={<CVTemplatePage />} />
        <Route path="/success" element={<SuccessPage />} />
      </Routes>
    </div>
  );
}

export default App;
