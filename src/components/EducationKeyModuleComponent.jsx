import { useState } from "react";

import InputAtom from "./Atoms/InputAtom";

const EducationKeyModuleComponent = (props) => {
  const [keyModule, setKeyModule] = useState("");

  // handle education key module input changes
  const handleInputChange = (event) => {
    setKeyModule(event.target.value);
  };

  // upon add button click, current value will be added to educationKeyModuleList in the ExperienceFormComponent
  // and field is cleared
  const passEducaitonKeyModuleData = (event) => {
    event.preventDefault();

    props.callback(keyModule);
    setKeyModule("");
  };

  return (
    <div>
      <label>Key Modules
        <InputAtom onChange={handleInputChange} type="text" name="keyModule" value={keyModule} placeholder="e.g. key module" id="key-module" />
      </label>
      <button onClick={passEducaitonKeyModuleData}>add Module</button>
    </div>
  )
}


export default EducationKeyModuleComponent;