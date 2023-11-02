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
      FDMTrainingFormComponent
      
      <label>start Date:
        <DateDropdown/>
      </label>
      <label>end Date:
        <DateDropdown/>
      </label>
    </div>
  );
};

export default FDMTrainingFormComponent;
