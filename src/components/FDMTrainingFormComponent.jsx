import { useState } from "react";
import DateDropdown from "./DateDropdown";

const FDMTrainingFormComponent = () => {
  const [month, setMonth] = useState("January");

  const [year, setYear] = useState("1980");

  const handleChangeMonth = (event) => {
    setMonth(event.target.value);
  };

  const handleChangeYear = (event) => {
    setYear(event.target.value);
  };

  return (
    <div>
      <div className="input-container">
        <label>Start date:</label>
        <DateDropdown />

        <label>End date:</label>
        <DateDropdown />
      </div>
    </div>
  );
};

export default FDMTrainingFormComponent;
