import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { addSkill } from "../../features/skillSlice";

import FormInputMolecule from "../Molecules/FormInputMolecule";
import { incrementSkillIdCounter, selectIdCounter } from "../../features/idCounterSlice";


const SkillFormComponent = () => {

  const [skillData, setSkillData] = useState({ competenceName: "" });
  const [skillId, setSkillId] = useState(useSelector(selectIdCounter).skillIdCounter);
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

      setSkillId(skillId + 1);

      dispatch(addSkill({
        id: skillId,
        competenceName: skillData.competenceName
      }));

      dispatch(incrementSkillIdCounter());
      setSkillData({
        competenceName: ""
      });
    }
  };

  const [isHintShown, setIsHintShown] = useState(false);

  return (
    <div>
      <div className="hint-info">
        <div className="green-box" onClick={() => setIsHintShown(!isHintShown)}>
          <span className="white-icon">!</span>
          {isHintShown && <dialog open>
            In the "Skills" section, it is mandatory to fill in at least one skill. Adding more skills you will do by pressing the "Add skill" button.
          </dialog>}
        </div>
      </div>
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
