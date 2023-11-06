import { useState } from "react";
import DateDropdown from "./DateDropdown";

const Education = () => {
  const [month, setMonth] = useState("January");

  const [year, setYear] = useState("1980");

  const [textareaThesis, setTextareaThesis] = useState(
    "Details about the thesis"
  );

  const [textareaKeyModules, setTextareaKeyModules] = useState(
    "Details about the key modules"
  );

  const handleChangeMonth = (event) => {
    setMonth(event.target.value);
  };

  const handleChangeYear = (event) => {
    setYear(event.target.value);
  };

  const handleChangeThesis = (event) => {
    setTextareaThesis(event.target.value);
  };

  const handleChangeKeyModules = (event) => {
    setTextareaKeyModules(event.target.value);
  };

  return (
    <div>
      <div className="input-container">
        <div id="degree">
          <label>Degree:</label>
          <input type="text" name="degree" />
        </div>

        <div id="study-title">
          <label>Study Title:</label>
          <input type="text" name="studyTitle" />
        </div>
    
        <div id="university-name">
          <label>University Name:</label>
          <input type="text" name="universityName" />
        </div>

        <div id="university-place">
          <label>Place of study:</label>
          <input type="text" name="universityPlace" />
        </div>

        <div id="thesis-title">
          <label>Thesis Title:</label>
          <input type="text" name="thesisTitle" />
        </div>

        <div id="date-inputs">
          <label>
            Start date:
            <DateDropdown />
          </label>

          <label>
            End date:
            <DateDropdown />
          </label>
        </div>
    
        <div id="moduls">
          <label>
            Key modules:
            <br />
            <textarea
              value={textareaKeyModules}
              onChange={handleChangeKeyModules}
            />
          </label>
        </div>
        
      </div>
    </div>
  );
};

export default Education;
