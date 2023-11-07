import { useState } from "react";

const LanguageFormComponent = () => {
  const [languageData, setLanguageData] = useState({
    language: "",
    level: "",
  });
  
  const handleInputChange = (event) => {
    const { name, value } = event.target;
    setLanguageData({ ...languageData, [name]: value });
  };

  return (
    <div>
    <form>
      <div className="input-container">
        <input
          type="text"
          id="language"
          name="language"
          value={languageData.language}
          placeholder="language"
          onChange={handleInputChange}
        />

        <label>Level:</label>
        <select name="language-level" onChange={handleInputChange}>
          <option value={languageData.level}>Native</option>
          <option value={languageData.level}>Proficient</option>
          <option value={languageData.level}>Advanced</option>
          <option value={languageData.level}>Intermediate</option>
          <option value={languageData.level}>Beginner</option>
        </select>
      </div>
    </form>
  </div>
  )
}

export default LanguageFormComponent