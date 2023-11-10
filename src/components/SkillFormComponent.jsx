import { useState } from "react";
import "../styles/style.css";

const SkillFormComponent = (props) => {
  const [competenceName, setCompetenceName] = useState("");
  const [error, setError] = useState("");

  // upon add skill button click, current values will be added to skillList in the CVFormComponent
  // and fields are cleared
  const passSkillData = (event) => {
    event.preventDefault();

    if (competenceName.trim() === "") {
      setError("The skill name must not be empty.");
    } else {
      setError(""); // Clear error if data is correct
      props.callback(competenceName);
      setCompetenceName("");
    }
  };

  return (
    <div className="input-container">
      <input
        type="text"
        id="skill"
        name="skill"
        value={competenceName}
        placeholder="skill"
        onChange={(event) => {
          setCompetenceName(event.target.value);
          setError("");
        }}
      />
      {error && <p className="error-message">{error}</p>}
      {/* Display the error if it exists */}
      <button onClick={passSkillData}>add Skill</button>
    </div>
  );
};

export default SkillFormComponent;
