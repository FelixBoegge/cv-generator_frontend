import { useState } from "react";
import { useDispatch } from "react-redux";
import { addLanguage } from "../../features/languageSlice";

import ButtonAtom from "../Atoms/ButtonAtom";
import FormInputMolecule from "../Molecules/FormInputMolecule";
import FormSelectMolecule from "../Molecules/FormSelectMolecule";

import "../../styles/style.css";


const LanguageFormComponent = () => {

  const [languageData, setLanguageData] = useState({
    languageType: "",
    languageLevel: "",
  });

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

      dispatch(addLanguage({
        languageType: languageData.languageType,
        languageLevel: languageData.languageLevel
      }));

      setLanguageData((prevLanguageData) => ({
        ...prevLanguageData,
        languageType: "",
        languageLevel: "",
      }));
    }
  };


  return (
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
  );
};

export default LanguageFormComponent;
