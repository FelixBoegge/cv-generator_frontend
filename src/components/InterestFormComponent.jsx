import { useState } from "react";
import "../styles/style.css";

import FormInputMolecule from "./Molecules/FormInputMolecule";
import ButtonAtom from "./Atoms/ButtonAtom";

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
      <FormInputMolecule
        id="interestName"
        onChange={handleInputChange}
        type="text"
        name="interestName"
        placeholder="Suprise us!"
        value={interestData.interestName}
        label="Hobbies and interests:"
        errorMessage={error}
        useButton={true}
        textOnButton="Add interest"
        onClickButton={passInterestData}
        lookButton="btn btn-success"
      />
      {/* <ButtonAtom textOnButton="Add interest" onClick={passInterestData} look="btn btn-primary" /> */}
    </div>
  );
};

export default InterestFormComponent;
