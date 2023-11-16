import { useState } from "react";
import "../styles/style.css";

import InputAtom from "./Atoms/InputAtom";

const InterestFormComponent = (props) => {
  const [interestData, setInterestData] = useState({
    interestName: ""
  });
  const [error, setError] = useState("");

  // handle interest input changes
  const handleInputChange = (event) => {
    const { name, value } = event.target;
    setInterestData({ [name]: value });
    setError("");
  };

  // upon add interest button click, current values will be added to interestList in the CVFormComponent
  // and fields are cleared
  const passInterestData = (event) => {
    event.preventDefault();

    if (interestData.interestName.trim() === "") {
      setError("The interest name must not be empty.");
    } else {
      setError(""); // Clear error if data is correct
      props.callback(interestData);
      setInterestData({
        interestName: ""
      });
    }
  };

  return (
    <div>
      <label>Add interests
        <InputAtom
          onChange={handleInputChange}
          type="text"
          name="interestName"
          value={interestData.interestName}
          placeholder="Suprise us!"
          id="interest"
        />
        </label>

      <button onClick={passInterestData}>add Interest</button>
      
      {error && <p className="error-message">{error}</p>}
    </div>
  );
};

export default InterestFormComponent;
