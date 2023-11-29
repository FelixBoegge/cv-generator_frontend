import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { addInterest, selectInterest } from "../../features/interestSlice";

import FormInputMolecule from "../Molecules/FormInputMolecule";
import { incrementInterestIdCounter, selectIdCounter } from "../../features/idCounterSlice";

const InterestFormComponent = () => {

  const [interestData, setInterestData] = useState({ interestName: "" });
  const [interestId, setInterestId] = useState(useSelector(selectIdCounter).interestIdCounter);
  const [error, setError] = useState("");
  const [errorMaxInterest, setErrorMaxInterest] = useState("");

  const dispatch = useDispatch();

  const numberInterests = useSelector(selectInterest).length;

  // update input changes
  const handleInputChange = (event) => {
    const { name, value } = event.target;
    setInterestData({ [name]: value });
    setError("");
  };

  // update input changes
  const sendInterestData = (event) => {
    event.preventDefault();

    if (numberInterests >= 3) {
      setErrorMaxInterest("You reached the max. number of Interests & Hobbies.")
    } else {
      if (interestData.interestName.trim() === "") {
        setError("The interest name must not be empty.");
      } else {
        setError(""); // Clear error if data is correct

        setInterestId(interestId + 1);

        dispatch(addInterest({
          id: interestId,
          interestName: interestData.interestName
        }));

        dispatch(incrementInterestIdCounter());
        setInterestData({
          interestName: ""
        });
      }
    };
  };

  const [isHintShown, setIsHintShown] = useState(false);

  return (
    <div>
      <div className="hint-info">
        <div className="green-box" onClick={() => setIsHintShown(!isHintShown)}>
          <span className="white-icon">!</span>
          {isHintShown && <dialog open>
            In the "Interests" section, it is mandatory to fill in at least one interest. Adding more interests you will do by pressing the "Add interest" button.
          </dialog>}
        </div>
      </div>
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
      {errorMaxInterest && <p className="error-message">{errorMaxInterest}</p>}
      {/* <ButtonAtom textOnButton="Add interest" onClick={passInterestData} look="btn btn-primary" /> */}
    </div>
  );
};

export default InterestFormComponent;
