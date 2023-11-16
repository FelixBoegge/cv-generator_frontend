import { useState } from "react";
import "../styles/style.css";

import InputAtom from "./Atoms/InputAtom";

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
      <label>Add languages
        <InputAtom
          onChange={handleInputChange}
          type="text"
          name="languageType"
          value={languageData.languageType}
          placeholder="english"
          id="language"
        />
      </label>
      
      <label>Level
        <select
          name="languageLevel"
          value={languageData.languageLevel}
          onChange={handleInputChange}
        >
          <option value="">Select</option>
          <option value="NATIVE">Native</option>
          <option value="PROFICIENT">Proficient</option>
          <option value="ADVANCED">Advanced</option>
          <option value="INTERMEDIATE">Intermediate</option>
          <option value="BEGINNER">Beginner</option>
        </select>
      </label>

      <button onClick={sendLanguageData}>add Language</button>

      {error && <p className="error-message">{error}</p>}{" "}
    </div>
  );
};

export default LanguageFormComponent;
