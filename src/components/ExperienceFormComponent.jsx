import { useState } from "react";

import ExperienceKeySkillComponent from "./ExperienceKeySkillComponent";

const ExperienceFormComponent = ({ experinceId, onExperienceFormChange }) => {
  // experience key skill data
  const [experienceKeySkillData, setExperienceKeySkillData] = useState({});

  // experience data
  const [experienceData, setExperienceData] = useState({
    jobTitle: "",
    companyName: "",
    companyPlace: "",
    startDate: "",
    endDate: "",
    keySkills: experienceKeySkillData,
  });

  // handle experience input changes
  const handleInputChange = (event) => {
    const { name, value } = event.target;
    setExperienceData({ ...experienceData, [name]: value });
    onExperienceFormChange(experinceId, experienceData);
  };

  // handle experience key skill (child component) changes
  const handleExperienceKeySkillInputChange = (experienceKeySkillId, newExperienceKeySkillValue) => {
    setExperienceKeySkillData((experienceKeySkillData) => ({
      experienceKeySkillData,
      [experienceKeySkillId]: newExperienceKeySkillValue,
    }));
  };

  // experience key skill component and counter
  const [experienceKeySkillsComponents, setExperienceKeySkillsComponents] = useState([<ExperienceKeySkillComponent key={1} onExperienceKeySkillFormChange={handleExperienceKeySkillInputChange}/>]);
  const [experienceKeySkillsCounter, setExperienceKeySkillsCounter] = useState(2);

  // handle add experience key skill component
  const addExperienceKeySkillComponent = () => {
    const newExperienceKeySkillComponents = [
      ...experienceKeySkillsComponents,
      <ExperienceKeySkillComponent key={experienceKeySkillsCounter} onExperienceKeySkillFormChange={handleExperienceKeySkillInputChange}/>,
    ];
    setExperienceKeySkillsComponents(newExperienceKeySkillComponents);
    setExperienceKeySkillsCounter(experienceKeySkillsCounter + 1);
  };

  // form document
  return (
    <div>
      <div className="input-container">

        <div id="job-title">
          <label>Job title:</label>
          <input
            type="text"
            name="jobTitle"
            value={experienceData.jobTitle}
            onChange={handleInputChange}
          />
        </div>

        <div id="company-name">
          <label>Company name:</label>
          <input
            type="text"
            name="companyName"
            value={experienceData.companyName}
            onChange={handleInputChange}
          />
        </div>

        <div id="company-place">
          <label>Company place:</label>
          <input
            type="text"
            name="companyPlace"
            value={experienceData.companyPlace}
            onChange={handleInputChange}
          />
        </div>

        <div id="start-date">
          <label>Start date:</label>
          <input
            type="month"
            name="startDate"
            value={experienceData.startDate}
            onChange={handleInputChange}
          />
        </div>

        <div id="end-date">
          <label>End date:</label>
          <input
            type="month"
            name="endDate"
            value={experienceData.endDate}
            onChange={handleInputChange}
          />
        </div>

        <div id="key-skills">
          {experienceKeySkillsComponents}
          <button className="button" onClick={addExperienceKeySkillComponent}>
            Add key skill
          </button>
        </div>

      </div>
    </div>
  );
};

export default ExperienceFormComponent;
