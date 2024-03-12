import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { addSkill, selectSkill } from "../../features/skillSlice";

import FormInputMolecule from "../Molecules/FormInputMolecule";
import { incrementSkillIdCounter, selectIdCounter } from "../../features/idCounterSlice";

import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { selectInputRules } from "../../features/inputRulesSlice";

/**
 * SkillFormComponent
 *
 * The SkillFormComponent allows users to input and submit competence information.
 * Users can add competences, and the component provides feedback on errors and the max limit of competences.
 *
 * @component
 * @returns {JSX.Element} - React element representing the SkillFormComponent.
 *
 * @remarks
 * This component utilizes the following features:
 * - The {@link FormInputMolecule} component for individual form input fields.
 * - Utilizes Redux state management from the {@link skillSlice} and {@link idCounterSlice}.
 * - Integrates React Toastify for displaying informative messages to the user.
 *
 * @see {@link FormInputMolecule}
 * @see {@link skillSlice}
 * @see {@link idCounterSlice}
 * @see {@link toast}
 *
 * @example
 * // Example usage of SkillFormComponent
 * <SkillFormComponent />
 */
const SkillFormComponent = () => {

  const dispatch = useDispatch();

  const [skillData, setSkillData] = useState({ competenceName: "" });
  const [skillId, setSkillId] = useState(useSelector(selectIdCounter).skillIdCounter);
  const [error, setError] = useState("");
  const [errorMaxSkill, setErrorMaxSkill] = useState("");
  const numberSkills = useSelector(selectSkill).length;
  const maxNumberCompetences = useSelector(selectInputRules).maxCompetence;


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

        toast.success("Added Compoetence", {
          position: toast.POSITION.TOP_CENTER,
          autoClose: 3000,
          hideProgressBar: true,
          style: { background: 'grey', color: 'white' }
        });

        setSkillData({
          competenceName: ""
        });
      }
    };
  };


  return (
    <div>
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
