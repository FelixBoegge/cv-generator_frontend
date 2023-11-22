import { useState } from "react";
import "../styles/style.css";

import FormInputMolecule from "./Molecules/FormInputMolecule";
import ButtonAtom from "./Atoms/ButtonAtom";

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
      <FormInputMolecule
        id="competenceName"
        onChange={handleInputChange}
        type="text"
        name="competenceName"
        placeholder="Negotiation skills"
        value={skillData.competenceName}
        label="Add skills"
        errorMessage={error}
        useButton={true}
        textOnButton="Add skill"
        onClickButton={passSkillData}
        lookButton="btn btn-success"
      />
      {/* <ButtonAtom textOnButton="Add skill" onClick={passSkillData} look="btn btn-primary" /> */}
    </div>
  );
};

export default SkillFormComponent;
