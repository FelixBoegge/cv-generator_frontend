import { useState } from "react";

const LanguageFormComponent = (props) => {
  const [languageData, setLanguageData] = useState({
    language: "",
    level: "",
  });
  
  const handleInputChange = (event) => {
    const { name, value } = event.target;
    setLanguageData({ ...languageData, [name]: value });
  };

  // upon add language button click, current values will be added to languageList in the CVFormComponent
  // and fields are cleared
  const sendLanguageData = () => {
    props.callback(languageData);
    setLanguageData((prevLanguageData) => ({
      ...prevLanguageData,
      language: "",
      level: "",
    }));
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
      <select name="level" onChange={handleInputChange}>
        <option value="NATIVE">Native</option>
        <option value="PROFICIENT">Proficient</option>
        <option value="ADVANCED">Advanced</option>
        <option value="INTERMEDIATE">Intermediate</option>
        <option value="BEGINNER">Beginner</option>
      </select>
      <button onClick={sendLanguageData}>add Language</button>
    </div>
  )
}

export default LanguageFormComponent