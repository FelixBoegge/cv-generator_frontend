import { useState } from "react";

import InputAtom from "./Atoms/InputAtom";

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
      <label>Key Skills
        <InputAtom onChange={handleInputChange} type="text" name="keySkill" value={keySkill} placeholder="e.g. JavaScript" />
      </label>
      <button onClick={passExperienceKeySkillData}>add Skill</button>
    </div>
  )
}

export default ExperienceKeySkillComponent;