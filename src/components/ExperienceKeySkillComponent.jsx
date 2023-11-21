import { useState } from "react";

import FormInputMolecule from "./Molecules/FormInputMolecule";
import ButtonAtom from "./Atoms/ButtonAtom";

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
    <FormInputMolecule
      id="keySkill"
      onChange={handleInputChange}
      type="text"
      name="keySkill"
      placeholder="JavaScript"
      value={keySkill}
      label="Key skills"
      errorMessage={error}
      useButton={true}
      textOnButton="Add skill"
      onClickButton={passExperienceKeySkillData}
      lookButton="btn btn-success"
    />
  )
}

export default ExperienceKeySkillComponent;