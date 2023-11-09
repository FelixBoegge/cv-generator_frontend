import { useState } from "react";
import "../styles/style.css";

const SkillFormComponent = (props) => {
  const [skill, setSkill] = useState("");
  const [error, setError] = useState("");

  // upon add skill button click, current values will be added to skillList in the CVFormComponent
  // and fields are cleared
  const passSkillData = () => {
    if (skill.trim() === "") {
      setError("The skill name must not be empty.");
    } else {
      setError(""); // Clear error if data is correct
      props.callback(skill);
      setSkill("");
    }
  };

  return (
    <div className="input-container">
      <input
        type="text"
        id="skill"
        name="skill"
        value={skill}
        placeholder="skill"
        onChange={(event) => {
          setSkill(event.target.value);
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
