import { useState } from "react";

const SkillFormComponent = (props) => {
  const [skill, setSkill] = useState("");

  // upon add skill button click, current values will be added to skillList in the CVFormComponent
  // and fields are cleared
  const passSkillData = () => {
    props.callback(skill);
    setSkill("");
  };

  return (
    <div className="input-container">
      <input
        type="text"
        id="skill"
        name="skill"
        value={skill}
        placeholder="skill"
        onChange={(event) => setSkill(event.target.value)}
      />
      <button onClick={passSkillData}>add Skill</button>
    </div>
  )
}

export default SkillFormComponent;