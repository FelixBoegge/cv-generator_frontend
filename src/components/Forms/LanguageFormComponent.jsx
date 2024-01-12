import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { addLanguage, selectLanguage } from "../../features/languageSlice";

import ButtonAtom from "../Atoms/ButtonAtom";
import FormInputMolecule from "../Molecules/FormInputMolecule";
import FormSelectMolecule from "../Molecules/FormSelectMolecule";
import { incrementLanguageIdCounter, selectIdCounter } from "../../features/idCounterSlice";

import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { selectMaxLanguage } from "../../features/minMaxNumberInputSlice";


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
  const [isHintShown, setIsHintShown] = useState(false);
  const maxNumberLanguages = useSelector(selectMaxLanguage);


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

        toast.info("Added Language", {
          position: toast.POSITION.TOP_CENTER,
          autoClose: 2000,
          hideProgressBar: true,
          style: { background: 'lightgreen' }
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
      <div className="hint-info">
        <div className="green-box"
          onMouseEnter={() => setIsHintShown(true)}
          onMouseLeave={() => setIsHintShown(false)}>
          <span className="white-icon">?</span>
        </div>
        {isHintShown && <div className="green-hint-message">
          <p>
            In the "Languages" section, enter the name of the language you know. It is mandatory to fill in at least one language. Select the level of language proficiency from the provided list.
            <hr />
            <i>
              You will add more elements using the "Add" button.
            </i>
          </p>
        </div>}
      </div>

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
            <ButtonAtom textOnButton="add" onClick={sendLanguageData} look="btn btn-success btn-black" />
          </div>
        </div>
        {errorMaxLanguage && <p className="error-message">{errorMaxLanguage}</p>}
        {error && <p className="error-message">{error}</p>}
      </div >
    </div>
  );
};

export default LanguageFormComponent;
