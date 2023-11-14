import { useState } from "react";

import ExperienceKeySkillComponent from "./ExperienceKeySkillComponent";

import InputAtom from "./Atoms/InputAtom";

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
      <div id="job-title">
        <label>Job title
          <InputAtom onChange={handleInputChange} type="text" name="jobTitle" value={experienceData.jobTitle} placeholder="e.g. Junior frontend engineer" />
        </label>
      </div>

      <div id="company-name">
        <label>Company name
          <InputAtom onChange={handleInputChange} type="text" name="companyName" value={experienceData.companyName} placeholder="e.g. FDM Group" />
        </label>
      </div>

      <div id="company-place">
        <label>Company place
          {/* NO IN WIREFRAME - delete? */}
          <InputAtom onChange={handleInputChange} type="text" name="companyPlace" value={experienceData.companyPlace} placeholder="+++ DELETE THIS? +++ no in wireframe +++" />
        </label>
      </div>

      <div id="start-date">
        <label>Start date
          {/* PROBLEM: can't use type month -> doesn't work on firefox */}
          <InputAtom onChange={handleInputChange} type="date" name="startDate" value={experienceData.startDate} />
        </label>
      </div>

      <div id="end-date">
        <label>End date
          {/* PROBLEM: can't use type month -> doesn't work on firefox */}
          <InputAtom onChange={handleInputChange} type="date" name="endDate" value={experienceData.endDate} />
        </label>
      </div>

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
