import { useState } from "react";

import InputAtom from "./Atoms/InputAtom";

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
      <label>Key module
        <InputAtom onChange={handleInputChange} type="text" name="keyModule" value={keyModule} placeholder="analitical chemistry" id="key-module" />
      </label>
      {error && <p className="error-message">{error}</p>}
      <button onClick={passEducaitonKeyModuleData}>add Module</button>
    </div>
  )
}


export default EducationKeyModuleComponent;