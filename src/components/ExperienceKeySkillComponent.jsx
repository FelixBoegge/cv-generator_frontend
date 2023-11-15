import { useState } from "react";

import InputAtom from "./Atoms/InputAtom";

const ExperienceKeySkillComponent = (props) => {
  const [keySkill, setKeySkill] = useState("");
  const [error, setError] = useState("");

  // handle experience key skill input changes
  const handleInputChange = (event) => {
    setKeySkill(event.target.value);
    setError("");
  };

  // upon add button click, current value will be added to experienceKeySkillList in the ExperienceFormComponent
  // and field is cleared
  const passExperienceKeySkillData = (event) => {
    event.preventDefault();

    if (keySkill.trim() === "") {
      setError("Please provide a key skill.")
    } else {
      setError("");
      props.callback(keySkill);
      setKeySkill("");
    }
  };

  return (
    <div>
      <label>Key Skills
        <InputAtom onChange={handleInputChange} type="text" name="keySkill" value={keySkill} placeholder="e.g. JavaScript" />
      </label>
      {error && <p className="error-message">{error}</p>}
      <button onClick={passExperienceKeySkillData}>add Skill</button>
    </div>
  )
}

export default ExperienceKeySkillComponent;