import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { addInterest, selectInterest } from "../../features/interestSlice";

import FormInputMolecule from "../Molecules/FormInputMolecule";
import { incrementInterestIdCounter, selectIdCounter } from "../../features/idCounterSlice";

import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { selectInputRules } from "../../features/inputRulesSlice";

/**
 * InterestFormComponent
 *
 * The InterestFormComponent allows users to input and submit their interests or hobbies.
 * Users can add interests, and the component provides feedback on errors and the max limit of interests.
 *
 * @component
 * @returns {JSX.Element} - React element representing the InterestFormComponent.
 *
 * @remarks
 * This component utilizes the following features:
 * - The {@link FormInputMolecule} component for individual form input fields.
 * - Utilizes Redux state management from the {@link interestSlice} and {@link idCounterSlice}.
 * - Integrates React Toastify for displaying informative messages to the user.
 *
 * @see {@link FormInputMolecule}
 * @see {@link interestSlice}
 * @see {@link idCounterSlice}
 * @see {@link toast}
 *
 * @example
 * // Example usage of InterestFormComponent
 * <InterestFormComponent />
 */
const InterestFormComponent = () => {

  const dispatch = useDispatch();

  const [interestData, setInterestData] = useState({ interestName: "" });
  const [interestId, setInterestId] = useState(useSelector(selectIdCounter).interestIdCounter);
  const [error, setError] = useState("");
  const [errorMaxInterest, setErrorMaxInterest] = useState("");
  const numberInterests = useSelector(selectInterest).length;
  const maxNumberInterests = useSelector(selectInputRules).maxInterest;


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

        toast.success("Added Interest/ Hobby", {
          position: toast.POSITION.TOP_CENTER,
          autoClose: 3000,
          hideProgressBar: true,
          style: { background: 'grey', color: 'white' }
        });

        setInterestData({
          interestName: ""
        });
      }
    };
  };


  return (
    <div>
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
