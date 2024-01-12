import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { addSkill, selectSkill } from "../../features/skillSlice";

import FormInputMolecule from "../Molecules/FormInputMolecule";
import { incrementSkillIdCounter, selectIdCounter } from "../../features/idCounterSlice";

import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { selectMaxCompetence } from "../../features/minMaxNumberInputSlice";


const SkillFormComponent = () => {

  const dispatch = useDispatch();

  const [skillData, setSkillData] = useState({ competenceName: "" });
  const [skillId, setSkillId] = useState(useSelector(selectIdCounter).skillIdCounter);
  const [error, setError] = useState("");
  const [errorMaxSkill, setErrorMaxSkill] = useState("");
  const numberSkills = useSelector(selectSkill).length;
  const [isHintShown, setIsHintShown] = useState(false);
  const maxNumberCompetences = useSelector(selectMaxCompetence);


  // update input changes
  const handleInputChange = (event) => {
    const { name, value } = event.target;
    setSkillData({ [name]: value });
    setError("");
  };

  // save data to store, set error messages, reset local variables
  const sendSkillData = (event) => {
    event.preventDefault();

    if (skillData.competenceName.trim() === "") {
      setError("Provide a competence to submit.");
    } else {
      setError("");
      if (numberSkills >= maxNumberCompetences) {
        setErrorMaxSkill(`You reached the max. number of additonal Competences (${maxNumberCompetences}).`);
      } else {
        setErrorMaxSkill("");
        setSkillId(skillId + 1);
        dispatch(addSkill({
          id: skillId,
          competenceName: skillData.competenceName
        }));

        dispatch(incrementSkillIdCounter());

        toast.info("Added Competence", {
          position: toast.POSITION.TOP_CENTER,
          autoClose: 2000,
          hideProgressBar: true,
          style: { background: 'lightgreen' }
        });

        setSkillData({
          competenceName: ""
        });
      }
    };
  };


  return (
    <div>
      <div className="hint-info">
        <div className="green-box"
          onMouseEnter={() => setIsHintShown(true)}
          onMouseLeave={() => setIsHintShown(false)}>
          <span className="white-icon">?</span>
        </div>
        {isHintShown && <div className="green-hint-message">
          <p>
            In the "Skills" section, it is mandatory to fill in at least one skill. Adding more skills you will do by pressing the "Add skill" button.
          </p>
        </div>}
      </div>

      <FormInputMolecule
        id="competenceName"
        onChange={handleInputChange}
        type="text"
        name="competenceName"
        placeholder="next competence"
        value={skillData.competenceName}
        /* label="Skills" */
        errorMessage={error}
        useButton={true}
        textOnButton="add"
        onClickButton={sendSkillData}
        lookButton="btn btn-success btn-black"
      />
      {errorMaxSkill && <p className="error-message">{errorMaxSkill}</p>}
      {/* <ButtonAtom textOnButton="Add skill" onClick={passSkillData} look="btn btn-primary" /> */}
    </div>
  );
};

export default SkillFormComponent;
