import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { addLanguage, selectLanguage } from "../../features/languageSlice";

import ButtonAtom from "../Atoms/ButtonAtom";
import FormInputMolecule from "../Molecules/FormInputMolecule";
import FormSelectMolecule from "../Molecules/FormSelectMolecule";
import { incrementLanguageIdCounter, selectIdCounter } from "../../features/idCounterSlice";

import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { selectInputRules } from "../../features/inputRulesSlice";

/**
 * LanguageFormComponent
 *
 * The LanguageFormComponent allows users to input and submit language information.
 * Users can add languages, and the component provides feedback on errors and the max limit of languages.
 *
 * @component
 * @returns {JSX.Element} - React element representing the LanguageFormComponent.
 *
 * @remarks
 * This component utilizes the following features:
 * - The {@link FormInputMolecule} component for individual form input fields.
 * - The {@link FormSelectMolecule} component for selecting the language proficiency level.
 * - Utilizes Redux state management from the {@link languageSlice} and {@link idCounterSlice}.
 * - Integrates React Toastify for displaying informative messages to the user.
 *
 * @see {@link FormInputMolecule}
 * @see {@link FormSelectMolecule}
 * @see {@link languageSlice}
 * @see {@link idCounterSlice}
 * @see {@link toast}
 *
 * @example
 * // Example usage of LanguageFormComponent
 * <LanguageFormComponent />
 */
const LanguageFormComponent = () => {

  const dispatch = useDispatch();

  const [languageData, setLanguageData] = useState({
    languageType: "",
    languageLevel: "",
  });
  const [languageId, setLanguageId] = useState(useSelector(selectIdCounter).languageIdCounter);
  const [error, setError] = useState("");
  const [errorMaxLanguage, setErrorMaxLanguage] = useState("");
  const numberLanguages = useSelector(selectLanguage).length;
  const maxNumberLanguages = useSelector(selectInputRules).maxLanguage;


  // update input changes
  const handleInputChange = (event) => {
    const { name, value } = event.target;
    setLanguageData({ ...languageData, [name]: value });
    setError("");
  };

  // save data to store, set error messages, reset local variables
  const sendLanguageData = (event) => {
    event.preventDefault();

    if (languageData.languageType.trim() === "" || languageData.languageLevel === "") {
      setError("Provide a language and select a level of proficiency.");
    } else {
      setError("");
      if (numberLanguages >= maxNumberLanguages) {
        setErrorMaxLanguage(`You reached the max. number of Languages (${maxNumberLanguages}).`);
      } else {
        setErrorMaxLanguage("");
        setLanguageId(languageId + 1);
        dispatch(addLanguage({
          id: languageId,
          languageType: languageData.languageType,
          languageLevel: languageData.languageLevel
        }));

        dispatch(incrementLanguageIdCounter());

        toast.success("Added Language", {
          position: toast.POSITION.TOP_CENTER,
          autoClose: 3000,
          hideProgressBar: true,
          style: { background: 'grey', color: 'white' }
        });

        setLanguageData((prevLanguageData) => ({
          ...prevLanguageData,
          languageType: "",
          languageLevel: "",
        }));
      }
    };
  };


  return (
    <div>
      <div className="row g-3 align-items-end">
        <div className="col">
          <FormInputMolecule
            id="languageType"
            onChange={handleInputChange}
            type="text"
            name="languageType"
            placeholder="next language"
            value={languageData.languageType}
            /* label="Language" */
            errorMessage={null}
          />
        </div>
        <div className="col-md-auto d-md-block">
          <FormSelectMolecule
            id="languageLevel"
            name="languageLevel"
            value={languageData.languageLevel}
            onChange={handleInputChange}
            /* label="Level" */
            options={["C2", "C1", "B2", "B1"]}
            errorMessage={null}
          />
        </div>
        <div className="col-md-auto d-md-block">
          <div className="mb-3">
            <ButtonAtom textOnButton="add" onClick={sendLanguageData} look="btn btn-success btn-black" id="languageAddButton" />
          </div>
        </div>
        {errorMaxLanguage && <p className="error-message">{errorMaxLanguage}</p>}
        {error && <p className="error-message">{error}</p>}
      </div >
    </div>
  );
};

export default LanguageFormComponent;
