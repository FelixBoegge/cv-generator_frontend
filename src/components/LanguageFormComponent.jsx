import { useState } from "react";
import "../styles/style.css";

import InputAtom from "./Atoms/InputAtom";
import ButtonAtom from "./Atoms/ButtonAtom";
import SelectAtom from "./Atoms/SelectAtom";
import LabelAtom from "./Atoms/LabelAtom";

const LanguageFormComponent = (props) => {
  const [languageData, setLanguageData] = useState({
    languageType: "",
    languageLevel: "",
  });
  const [error, setError] = useState("");



  const handleInputChange = (event) => {
    const { name, value } = event.target;
    setLanguageData({ ...languageData, [name]: value });
    setError("");
  };

  // upon add language button click, current values will be added to languageList in the CVFormComponent
  // and fields are cleared
  const sendLanguageData = (event) => {
    event.preventDefault();

    if (languageData.languageType.trim() === "" || languageData.languageLevel === "") {
      setError("Enter a language and select a level of proficiency.");
    } else {
      setError(""); // Wyczyść błąd, jeśli dane są poprawne
      props.callback(languageData);
      setLanguageData((prevLanguageData) => ({
        ...prevLanguageData,
        languageType: "",
        languageLevel: "",
      }));
    }
  };

  return (
    <div>


      <LabelAtom boundTo="languageType" label="Language" />
      <InputAtom onChange={handleInputChange} type="text" name="languageType" value={languageData.languageType} placeholder="english" id="languageType" />
      <LabelAtom boundTo="languageLevel" label="Level" />
      <SelectAtom
        id="languageLevel"
        name="languageLevel"
        value={languageData.languageLevel}
        onChange={handleInputChange}
        options={["Native", "Proficient", "Advanced", "Intermediate", "Beginner"]}
      />
      <ButtonAtom textOnButton="Add language" onClick={sendLanguageData} look="btn btn-primary" />
      {error && <p className="error-message">{error}</p>}{" "}
      {/* Display the error if it exists */}
    </div>
  );
};

export default LanguageFormComponent;
