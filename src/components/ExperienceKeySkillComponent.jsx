import { useState } from "react";

const ExperienceKeySkillComponent = ({ experienceKeySkillId, onExperienceKeySkillFormChange }) => {
  const [keySkill, setKeySkill] = useState("");

  // handle experience key skill input changes
  const handleInputChange = (event) => {
    setKeySkill(event.target.value);
    onExperienceKeySkillFormChange(experienceKeySkillId, keySkill);
  };

  return (
     <div>
      <form>
        <input
          type="text"
          id="key-skill"
          name="keySkill"
          value={keySkill}
          placeholder="key skill"
          onChange={handleInputChange}
        />
      </form>
    </div>
  )
}

export default ExperienceKeySkillComponent;