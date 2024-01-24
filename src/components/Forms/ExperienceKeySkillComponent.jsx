import { useState } from "react";

import FormInputMolecule from "../Molecules/FormInputMolecule";

/**
 * ExperienceKeySkillComponent
 *
 * The ExperienceKeySkillComponent facilitates the input and addition of key skills related to work experience.
 * Users can enter key skills, and the component provides feedback on errors and invokes a callback
 * when a key skill is added. It includes an input field and a button to add key skills.
 *
 * @component
 * @param {Object} props - The properties passed to the component.
 * @param {Function} props.callback - The callback function invoked when a key skill is added.
 * @returns {JSX.Element} - React element representing the ExperienceKeySkillComponent.
 *
 * @remarks
 * This component relies on the following features:
 * - The {@link FormInputMolecule} component for individual form input fields.
 * - Utilizes React local state for managing input values and error messages.
 *
 * @see {@link FormInputMolecule}
 *
 * @example
 * // Example usage of ExperienceKeySkillComponent
 * <ExperienceKeySkillComponent callback={handleKeySkillAddition} />
 */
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
      placeholder="next position feature"
      value={keySkill}
      label="Key position features"
      errorMessage={error}
      useButton={true}
      textOnButton="add"
      onClickButton={passExperienceKeySkillData}
      lookButton="btn btn-success btn-black"
    />
  )
}

export default ExperienceKeySkillComponent;