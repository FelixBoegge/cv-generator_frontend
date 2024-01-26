import { useState } from "react";

import FormInputMolecule from "../Molecules/FormInputMolecule";

/**
 * EducationKeyModuleComponent
 *
 * The EducationKeyModuleComponent is a React component for handling education key module input.
 * It allows users to input key modules related to their education experience.
 * The component provides real-time validation and triggers a callback to add the key module to a list.
 *
 * @component
 * @param {Object} props - The properties passed to the component.
 * @param {(keyModule: string) => void} props.callback - The callback function to add the key module to a list.
 * @returns {JSX.Element} - React element
 *
 * @remarks
 * This component utilizes the following features:
 * - The {@link FormInputMolecule} component for handling form input.
 * - Utilizes React Hooks for managing state (useState).
 *
 * @see {@link FormInputMolecule}
 *
 * @example
 * // Example usage of EducationKeyModuleComponent
 * <EducationKeyModuleComponent callback={handleKeyModuleCallback} />
 */
const EducationKeyModuleComponent = (props) => {
  const [keyModule, setKeyModule] = useState("");
  const [error, setError] = useState("")

  // handle education key module input changes
  const handleInputChange = (event) => {
    setKeyModule(event.target.value);
    setError("");
  };

  // upon add button click, current value will be added to educationKeyModuleList in the ExperienceFormComponent
  // and field is cleared
  const passEducaitonKeyModuleData = (event) => {
    event.preventDefault();

    if (keyModule.trim() === "") {
      setError("Please provide a key module.");
    } else {
      setError("");
      props.callback(keyModule);
      setKeyModule("");
    }
  };

  return (
    <FormInputMolecule
      id="keyModule"
      onChange={handleInputChange}
      type="text"
      name="keyModule"
      placeholder="next key module"
      value={keyModule}
      label="Key modules"
      errorMessage={error}
      useButton={true}
      textOnButton="add"
      onClickButton={passEducaitonKeyModuleData}
      lookButton="btn btn-success btn-black"
    />

  )
}

export default EducationKeyModuleComponent;