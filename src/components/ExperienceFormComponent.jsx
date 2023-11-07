import { useState } from "react";
import { useNavigate } from "react-router-dom";

import ExperienceKeySkillComponent from "./ExperienceKeySkillComponent";

const ExperienceFormComponent = ({ key, onExperienceInputChange }) => {
  const navigate = useNavigate();

  const [experienceKeySkillsInputs, setExperienceKeySkillsInputs] = useState({});
  const [experienceData, setExperienceData] = useState({
    companyName: "",
    companyPlace: "",
    startDate: "",
    endDate: "",
    jobTitle: "",
    jobDescription: "",
    keySkills: "",
  });

  const [experienceKeySkillsComponents, setExperienceKeySkillsComponents] = useState([<ExperienceKeySkillComponent key={1} />]);
  const [experienceKeySkillsCounter, setExperienceKeySkillsCounter] = useState(2);

  const addExperienceKeySkillComponent = () => {
    const newExperienceKeySkillComponents = [
      ...experienceKeySkillsComponents,
      <ExperienceKeySkillComponent key={experienceKeySkillsCounter} />,
    ];
    setExperienceKeySkillsComponents(newExperienceKeySkillComponents);
    setExperienceKeySkillsCounter(experienceKeySkillsCounter + 1);
  };

  const handleInputChange = (event) => {
    const { name, value } = event.target;
    setExperienceData({ ...experienceData, [name]: value });
  };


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
            value={experienceData.companyName}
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
