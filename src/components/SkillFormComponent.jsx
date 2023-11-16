import { useState } from "react";
import "../styles/style.css";

import InputAtom from "./Atoms/InputAtom";
import FormInputMolecule from "./Molecules/FormInputMolecule";

const SkillFormComponent = (props) => {
  const [skillData, setSkillData] = useState({
    competenceName: ""
  });
  const [error, setError] = useState("");

  // handle skill input changes
  const handleInputChange = (event) => {
    const { name, value } = event.target;
    setSkillData({ [name]: value });
    setError("");
  };

  // upon add skill button click, current values will be added to skillList in the CVFormComponent
  // and fields are cleared
  const passSkillData = (event) => {
    event.preventDefault();

    if (skillData.competenceName.trim() === "") {
      setError("The skill name must not be empty.");
    } else {
      setError(""); // Clear error if data is correct
      props.callback(skillData);
      setSkillData({
        competenceName: ""
      });
    }
  };

  return (
    <div>
      <label>Add skills
        <InputAtom
          onChange={handleInputChange}
          type="text"
          name="competenceName"
          value={skillData.competenceName}
          placeholder="Negotiation skills"
          id="skill"
        />
      </label>

      <button onClick={passSkillData}>add Skill</button>

      {error && <p className="error-message">{error}</p>}
    </div>
  );
};

export default SkillFormComponent;
