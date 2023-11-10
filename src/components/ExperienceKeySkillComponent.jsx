import { useState } from "react";

const ExperienceKeySkillComponent = (props) => {
  const [keySkill, setKeySkill] = useState("");

  // handle experience key skill input changes
  const handleInputChange = (event) => {
    setKeySkill(event.target.value);
  };

  // upon add button click, current value will be added to experienceKeySkillList in the ExperienceFormComponent
  // and field is cleared
  const passExperienceKeySkillData = (event) => {
    event.preventDefault();
    
    props.callback(keySkill);
    setKeySkill("");
  };

  return (
    <div>
      <input
        type="text"
        id="key-skill"
        name="keySkill"
        value={keySkill}
        placeholder="key skill"
        onChange={handleInputChange}
      />
      <button onClick={passExperienceKeySkillData}>add</button>
    </div>
  )
}

export default ExperienceKeySkillComponent;