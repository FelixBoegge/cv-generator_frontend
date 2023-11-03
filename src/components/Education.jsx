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
      <div>
        <div className="input-container">
          <label>Degree Name:</label>
          <input type="text" name="degreeName" />
        </div>
      </div>

      <div>
        <div className="input-container">
          <label>University Name:</label>
          <input type="text" name="universityName" />
        </div>
      </div>

      <div>
        <div className="input-container date-inputs">
          <label>
            Start date:
            <DateDropdown />
          </label>

          <label>
            End date:
            <DateDropdown />
          </label>
        </div>
      </div>

      <div>
        <div className="input-container">
          <label>
            Description of thesis:
            <br />
            <textarea value={textareaThesis} onChange={handleChangeThesis} />
          </label>
        </div>
      </div>

      <div>
        <div className="input-container">
          <label>
            List of important modules:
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
