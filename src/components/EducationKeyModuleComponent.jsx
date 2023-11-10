import { useState } from "react";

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
      <input
        type="text"
        id="key-module"
        name="keyModule"
        value={keyModule}
        placeholder="key module"
        onChange={handleInputChange}
      />
      <button onClick={passEducaitonKeyModuleData}>add</button>
    </div>
  )
}


export default EducationKeyModuleComponent;