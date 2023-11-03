import { useState } from "react";

const SkillSetComponent = () => {
  const [skillSet, setSkillSet] = useState("");
  const [skill, setSkill] = useState("");

  return (
    <div>
      <form>
        <div className="input-container">
          <label>Skill set:</label>
          <select
            name="skillSet"
            onChange={(event) => setSkillSet(event.target.value)}
          >
            <option value="programming languages">Programming languages</option>
            <option value="web-technologies">Web-Technologies</option>
            <option value="operating systems">Operating Systems</option>
            <option value="other software">Other Software / Tools</option>
            <option value="databases ">Databases</option>
            <option value="languages">Languages</option>
          </select>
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
  );
};

export default SkillSetComponent;
