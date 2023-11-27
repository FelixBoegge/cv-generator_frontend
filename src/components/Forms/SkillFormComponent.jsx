import { useState } from "react";
import { useDispatch } from "react-redux";
import { addSkill } from "../../features/skillSlice";

import FormInputMolecule from "../Molecules/FormInputMolecule";

import "../../styles/style.css";


const SkillFormComponent = () => {

  const [skillData, setSkillData] = useState({
    competenceName: ""
  });

  const [error, setError] = useState("");

  const dispatch = useDispatch();

  // update input changes
  const handleInputChange = (event) => {
    const { name, value } = event.target;
    setSkillData({ [name]: value });
    setError("");
  };

  // update input changes
  const sendSkillData = (event) => {
    event.preventDefault();

    if (skillData.competenceName.trim() === "") {
      setError("The skill name must not be empty.");
    } else {
      setError(""); // Clear error if data is correct

      dispatch(addSkill({
        competenceName: skillData.competenceName
      }));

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
        onClickButton={sendSkillData}
        lookButton="btn btn-success"
      />
      {/* <ButtonAtom textOnButton="Add skill" onClick={passSkillData} look="btn btn-primary" /> */}
    </div>
  );
};

export default SkillFormComponent;
