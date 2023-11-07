import { useState } from "react";

const SkillFormComponent = () => {
  const [skill, setSkill] = useState("");

  return (
    <div>
      <form>
        <div className="input-container">
          <input
            type="text"
            id="skill"
            name="skill"
            value={skill}
            placeholder="skill"
            onChange={(event) => setSkill(event.target.value)}
          />
        </div>
      </form>
    </div>
  )
}

export default SkillFormComponent;