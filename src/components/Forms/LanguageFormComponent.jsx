import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { addLanguage } from "../../features/languageSlice";

import ButtonAtom from "../Atoms/ButtonAtom";
import FormInputMolecule from "../Molecules/FormInputMolecule";
import FormSelectMolecule from "../Molecules/FormSelectMolecule";
import { incrementLanguageIdCounter, selectIdCounter } from "../../features/idCounterSlice";


const LanguageFormComponent = () => {

  const [languageData, setLanguageData] = useState({
    languageType: "",
    languageLevel: "",
  });
  const [languageId, setLanguageId] = useState(useSelector(selectIdCounter).languageIdCounter);
  const [error, setError] = useState("");

  const dispatch = useDispatch();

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
      setError("Enter a language and select a level of proficiency.");
    } else {
      setError(""); // Clear error if data is correct

      setLanguageId(languageId + 1);

      dispatch(addLanguage({
        id: languageId,
        languageType: languageData.languageType,
        languageLevel: languageData.languageLevel
      }));

      dispatch(incrementLanguageIdCounter());
      setLanguageData((prevLanguageData) => ({
        ...prevLanguageData,
        languageType: "",
        languageLevel: "",
      }));
    }
  };

  const [isHintShown, setIsHintShown] = useState(false);

  return (
    <div>
      <div className="hint-info">
        <div className="green-box" onClick={() => setIsHintShown(!isHintShown)}>
          <span className="white-icon">!</span>
          {isHintShown && <dialog open>
            In the "Languages" section, enter the name of the language you know. It is mandatory to fill in at least one language. Select the level of language proficiency from the provided list.
            <hr />
            <i>
              You will add more elements using the "Add Language" button.
            </i>
          </dialog>}
        </div>
      </div>

      <div className="row g-3 align-items-end">
        <div className="col">
          <FormInputMolecule
            id="languageType"
            onChange={handleInputChange}
            type="text"
            name="languageType"
            placeholder="english"
            value={languageData.languageType}
            label="Language"
            errorMessage={null}
          />
        </div>
        <div className="col-md-auto d-md-block">
          <FormSelectMolecule
            id="languageLevel"
            name="languageLevel"
            value={languageData.languageLevel}
            onChange={handleInputChange}
            label="Level"
            options={["Native", "Proficient", "Advanced", "Intermediate", "Beginner"]}
            errorMessage={null}
          />
        </div>
        <div className="col-md-auto d-md-block">
          <div className="mb-3">
            <ButtonAtom textOnButton="Add language" onClick={sendLanguageData} look="btn btn-success" />
          </div>
        </div>
        {error && <p className="error-message">{error}</p>}
      </div >
    </div>
  );
};

export default LanguageFormComponent;
