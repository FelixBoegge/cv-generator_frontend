import { useState } from "react";

const ExperienceKeySkillComponent = () => {
  const [keySkill, setKeySkill] = useState("");

  return (
     <div>
      <form>
        <input
          type="text"
          id="key-skill"
          name="keySkill"
          value={keySkill}
          placeholder="key skill"
          onChange={(event) => setKeySkill(event.target.value)}
        />
      </form>
    </div>
  )
}

export default ExperienceKeySkillComponent;