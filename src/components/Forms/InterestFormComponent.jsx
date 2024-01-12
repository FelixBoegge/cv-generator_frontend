import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { addInterest, selectInterest } from "../../features/interestSlice";

import FormInputMolecule from "../Molecules/FormInputMolecule";
import { incrementInterestIdCounter, selectIdCounter } from "../../features/idCounterSlice";

import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { selectMaxInterest } from "../../features/minMaxNumberInputSlice";


const InterestFormComponent = () => {

  const dispatch = useDispatch();

  const [interestData, setInterestData] = useState({ interestName: "" });
  const [interestId, setInterestId] = useState(useSelector(selectIdCounter).interestIdCounter);
  const [error, setError] = useState("");
  const [errorMaxInterest, setErrorMaxInterest] = useState("");
  const numberInterests = useSelector(selectInterest).length;
  const [isHintShown, setIsHintShown] = useState(false);
  const maxNumberInterests = useSelector(selectMaxInterest);


  // update input changes
  const handleInputChange = (event) => {
    const { name, value } = event.target;
    setInterestData({ [name]: value });
    setError("");
  };


  // save data to store, set error messages, reset local variables
  const sendInterestData = (event) => {
    event.preventDefault();


    if (interestData.interestName.trim() === "") {
      setError("Provide an interest or hobby to submit.");
    } else {
      setError("");
      if (numberInterests >= maxNumberInterests) {
        setErrorMaxInterest(`You reached the max. number of Interests & Hobbies (${maxNumberInterests}).`);
      } else {
        setErrorMaxInterest("");
        setInterestId(interestId + 1);
        dispatch(addInterest({
          id: interestId,
          interestName: interestData.interestName
        }));

        dispatch(incrementInterestIdCounter());

        toast.info("Added Interest & Hobby", {
          position: toast.POSITION.TOP_CENTER,
          autoClose: 2000,
          hideProgressBar: true,
          style: { background: 'lightgreen' }
        });

        setInterestData({
          interestName: ""
        });
      }
    };
  };


  return (
    <div>
      <div className="hint-info">
        <div className="green-box"
          onMouseEnter={() => setIsHintShown(true)}
          onMouseLeave={() => setIsHintShown(false)}>
          <span className="white-icon">!</span>
        </div>
      </div>
      {isHintShown && <div className="hint-message">
        <p>
          In the "Interests" section, it is mandatory to fill in at least one interest. Adding more interests you will do by pressing the "Add interest" button.
        </p>
      </div>}

      <FormInputMolecule
        id="interestName"
        onChange={handleInputChange}
        type="text"
        name="interestName"
        placeholder="next interest/ hobby"
        value={interestData.interestName}
        /* a */
        errorMessage={error}
        useButton={true}
        textOnButton="add"
        onClickButton={sendInterestData}
        lookButton="btn btn-success btn-black"
      />
      {errorMaxInterest && <p className="error-message">{errorMaxInterest}</p>}
      {/* <ButtonAtom textOnButton="Add interest" onClick={passInterestData} look="btn btn-primary" /> */}
    </div>
  );
};

export default InterestFormComponent;
