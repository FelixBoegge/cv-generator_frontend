import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const AddExperienceForm = ({ key, id, onExperienceInputChange }) => {
  const apiPath = "http://localhost:8088/api/v1/experience";
  const navigate = useNavigate();

  const [experienceData, setExperienceData] = useState({
    companyName: "",
    startDate: "",
    endDate: "",
    jobTitle: "",
    jobDescription: "",
    keySkills: "",
  });

  const handleInputChange = (event) => {
    const { name, value } = event.target;
    setExperienceData({ ...experienceData, [name]: value });
  };

  /*const handleCreateExperience = (event) => {
    event.preventDefault();
    axios
      .post(apiPath, {
        companyName: companyName, 
        startDate: startDate,
        endDate: endDate,
        jobTitle: jobTitle,
        jobDescription: jobDescription,
        keySkills: keySkills
      })
      .then(response => navigate("/api-list-experiences")) 
      .catch(error => console.error("Experience could not be created"))
  };*/

  return (
    <div>
      {/*<form onSubmit={handleCreateExperience}>*/}
      <form>
        <div className="input-container">
          <label>Company name:</label>
          <input
            type="text"
            name="companyName"
            value={experienceData.companyName}
            onChange={handleInputChange}
          />
        </div>

        <div className="input-container date-inputs">
          <div>
            <label>Start date:</label>
            <input
              type="date"
              name="startDate"
              value={experienceData.startDate}
              onChange={handleInputChange}
            />
          </div>

          <div>
            <label>End date:</label>
            <input
              type="date"
              name="endDate"
              value={experienceData.endDate}
              onChange={handleInputChange}
            />
          </div>
        </div>

        <div className="input-container">
          <label>Job title:</label>
          <input
            type="text"
            name="jobTitle"
            value={experienceData.jobTitle}
            onChange={handleInputChange}
          />
        </div>

        <div className="input-container">
          <label>Short description:</label>
          <br />
          <textarea
            name="jobDescription"
            value={experienceData.jobDescription}
            onChange={handleInputChange}
          />
        </div>

        <div className="input-container">
          <label>Key skills:</label>
          <input
            type="text"
            name="keySkills"
            value={experienceData.keySkills}
            onChange={handleInputChange}
          />
        </div>
      </form>
    </div>
  );
};

export default AddExperienceForm;
