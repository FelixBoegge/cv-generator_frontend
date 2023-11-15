import { useState } from "react";

import ExperienceKeySkillComponent from "./ExperienceKeySkillComponent";

import FormInputMolecule from "./Molecules/FormInputMolecule";

const ExperienceFormComponent = (props) => {
  // experience key skill data
  const [experienceKeySkillList, setExperienceKeySkillList] = useState([]);

  // experience data
  const [experienceData, setExperienceData] = useState({
    jobTitle: "",
    companyName: "",
    companyPlace: "",
    startDate: "",
    endDate: "",
    positionsFeatures: [],
  });

  // handle experience input changes
  const handleInputChange = (event) => {
    const { name, value } = event.target;
    setExperienceData({ ...experienceData, [name]: value });
  };

  // add ExperienceKeySkill to Experience
  const addExperienceKeySkillToList = (newKeySkill) => {
    setExperienceKeySkillList([...experienceKeySkillList, newKeySkill]);
  };


  // upon add experience button click, current values will be added to experienceList in the CVFormComponent
  // and fields are cleared
  const sendExperienceData = (event) => {
    event.preventDefault();

    let tmpExperienceData = {
      ...experienceData,
      positionsFeatures: experienceKeySkillList
    };
    setExperienceData(tmpExperienceData);

    props.callback(tmpExperienceData);
    setExperienceKeySkillList([]);
    setExperienceData((prevExperienceData) => ({
      ...prevExperienceData,
      jobTitle: "",
      companyName: "",
      companyPlace: "",
      startDate: "",
      endDate: "",
      positionsFeatures: [],
    }));
  };

  // form document
  return (
    <div>
      <FormInputMolecule id="jobTitle" onChange={handleInputChange} type="text" name="jobTitle" placeholder="Junior frontend engineer" value={experienceData.jobTitle} label="Job title" />

      <FormInputMolecule id="companyName" onChange={handleInputChange} type="text" name="companyName" placeholder="FDM Group" value={experienceData.companyName} label="Job title" />

      <FormInputMolecule id="companyPlace" onChange={handleInputChange} type="text" name="companyPlace" placeholder="Crackow, Poland" value={experienceData.companyPlace} label="Company place" />

      {/* PROBLEM: can't use type month -> doesn't work on firefox */}
      <FormInputMolecule id="startDate" onChange={handleInputChange} type="date" name="startDate" value={experienceData.startDate} label="Start date" />

      {/* PROBLEM: can't use type month -> doesn't work on firefox */}
      <FormInputMolecule id="endDate" onChange={handleInputChange} type="date" name="endDate" value={experienceData.endDate} label="End date" />

      <div id="key-skills">
        <ul>
          {experienceKeySkillList.map((keySkill) => (
            <li key={keySkill.id}>{keySkill}</li>
          ))}
        </ul>
        <ExperienceKeySkillComponent callback={addExperienceKeySkillToList} />
      </div>

      <div>
        <button onClick={sendExperienceData}>add Experience</button>
      </div>

    </div>
  );
};

export default ExperienceFormComponent;
