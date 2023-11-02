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
        <label>
          Degree Name:
          <input type="text" name="degreeName" />
        </label>
      </div>

      <div>
        <label>
          University Name:
          <input type="text" name="universityName" />
        </label>
      </div>

      <label>start Date:
        <DateDropdown/>
      </label>

      <label>end Date:
        <DateDropdown/>
      </label>

      <div>
        <label>
          Description of thesis:
          <br />
          <textarea value={textareaThesis} onChange={handleChangeThesis} />
        </label>
      </div>

      <div>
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
  );
};

export default Education;
