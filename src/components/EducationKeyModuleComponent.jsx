import { useState } from "react";

import FormInputMolecule from "./Molecules/FormInputMolecule";
import ButtonAtom from "./Atoms/ButtonAtom";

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
    <div>
      <FormInputMolecule
        id="keyModule"
        onChange={handleInputChange}
        type="text"
        name="keyModule"
        placeholder="analitical chemistry"
        value={keyModule}
        label="Key module"
        errorMessage={error}
      />
      <ButtonAtom textOnButton="Add module" onClick={passEducaitonKeyModuleData} look="btn btn-success" />
    </div>
  )
}


export default EducationKeyModuleComponent;