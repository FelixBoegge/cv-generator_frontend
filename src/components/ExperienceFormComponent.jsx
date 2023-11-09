import { useState } from "react";

import ExperienceKeySkillComponent from "./ExperienceKeySkillComponent";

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
    keySkills: [],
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
  const sendExperienceData = () => {
    console.log("key skill list before adding to experienceData: ", experienceKeySkillList);
    console.log("experienceData before keySkills are added: ", experienceData);
    setExperienceData((prevData) => ({
      ...prevData,
      keySkills: experienceKeySkillList,
    }));
    console.log("key skill list after adding to experienceData: ", experienceKeySkillList);
    console.log("experienceData after keySkills were added: ", experienceData);

    props.callback(experienceData);
    setExperienceKeySkillList([]);
    setExperienceData((prevExperienceData) => ({
      ...prevExperienceData,
      jobTitle: "",
      companyName: "",
      companyPlace: "",
      startDate: "",
      endDate: "",
      keySkills: [],
    }));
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
          <ul>
            {experienceKeySkillList.map((keySkill) => (
              <li key={keySkill.id}>{keySkill}</li>
            ))}
          </ul>
          <ExperienceKeySkillComponent callback={addExperienceKeySkillToList}/>
        </div>

        <div>
          <button onClick={sendExperienceData}>add Experience</button>
        </div>

      </div>
    </div>
  );
};

export default ExperienceFormComponent;
