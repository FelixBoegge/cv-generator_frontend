import { useState } from "react";
import { useDispatch } from "react-redux";
import { addInterest } from "../../features/interestSlice";

import FormInputMolecule from "../Molecules/FormInputMolecule";

import "../../styles/style.css";


const InterestFormComponent = () => {

  const [interestData, setInterestData] = useState({
    interestName: ""
  });

  const [error, setError] = useState("");

  const dispatch = useDispatch();

  // update input changes
  const handleInputChange = (event) => {
    const { name, value } = event.target;
    setInterestData({ [name]: value });
    setError("");
  };

  // update input changes
  const sendInterestData = (event) => {
    event.preventDefault();

    if (interestData.interestName.trim() === "") {
      setError("The interest name must not be empty.");
    } else {
      setError(""); // Clear error if data is correct

      dispatch(addInterest({
        interestName: interestData.interestName
      }));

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
        onClickButton={sendInterestData}
        lookButton="btn btn-success"
      />
      {/* <ButtonAtom textOnButton="Add interest" onClick={passInterestData} look="btn btn-primary" /> */}
    </div>
  );
};

export default InterestFormComponent;
