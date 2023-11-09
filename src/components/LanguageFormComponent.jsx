import { useState } from "react";
import "../styles/style.css";

const LanguageFormComponent = (props) => {
  const [languageData, setLanguageData] = useState({
    language: "",
    level: "",
  });
  const [error, setError] = useState("");

  const handleInputChange = (event) => {
    const { name, value } = event.target;
    setLanguageData({ ...languageData, [name]: value });
    setError("");
  };

  // upon add language button click, current values will be added to languageList in the CVFormComponent
  // and fields are cleared
  const sendLanguageData = () => {
    if (languageData.language.trim() === "" || languageData.level === "") {
      setError("Enter a language and select a level of proficiency.");
    } else {
      setError(""); // Wyczyść błąd, jeśli dane są poprawne
      props.callback(languageData);
      setLanguageData((prevLanguageData) => ({
        ...prevLanguageData,
        language: "",
        level: "",
      }));
    }
  };

  return (
    <div className="input-container">
      <input
        type="text"
        id="language"
        name="language"
        value={languageData.language}
        placeholder="language"
        onChange={handleInputChange}
      />
      <select
        name="level"
        value={languageData.level}
        onChange={handleInputChange}
      >
        <option value="">Select level</option>
        <option value="Native">Native</option>
        <option value="Proficient">Proficient</option>
        <option value="Advanced">Advanced</option>
        <option value="Intermediate">Intermediate</option>
        <option value="Beginner">Beginner</option>
      </select>
      <button onClick={sendLanguageData}>add Language</button>
      {error && <p className="error-message">{error}</p>}{" "}
      {/* Display the error if it exists */}
    </div>
  );
};

export default LanguageFormComponent;
