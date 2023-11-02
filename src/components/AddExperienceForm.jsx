import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const AddExperienceForm = ({key, id, onExperienceInputChange}) => { 
  const apiPath = "http://localhost:8088/api/v1/experience"; 
  const navigate = useNavigate();

  const [experienceData, setExperienceData] = useState({
    companyName: "",
    startDate: "",
    endDate: "",
    jobTitle: "",
    jobDescription: "",
    keySkills: ""
  });

  const handleInputChange = (event) => {
    const {name, value} = event.target;
    setExperienceData({...experienceData, [name]: value});
  }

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
        <h2>Company information</h2>
        <label>Company name:</label>
        <input
          type="text"
          name="companyName"
          value={experienceData.companyName}
          onChange={handleInputChange} />
        <br/>
        <label>Start Date:</label>
        <input
          type="date"
          name="startDate"
          value={experienceData.startDate}
          onChange={handleInputChange} />
        <br/>
        <label>End Date:</label>
        <input
          type="date"
          name="endDate"
          value={experienceData.endDate}
          onChange={handleInputChange} />
        <br/>
        <label>Job Title:</label>
        <input
          type="text"
          name="jobTitle"
          value={experienceData.jobTitle}
          onChange={handleInputChange} />
        <br/>
        <label>Short Description:</label>
        <textarea
          name="jobDescription"
          value={experienceData.jobDescription}
          onChange={handleInputChange} />
        <br/>
        <label>Key Skills:</label>
        <input
          type="text"
          name="keySkills"
          value={experienceData.keySkills}
          onChange={handleInputChange} />
        <br/>
        {/*<input type="submit" value="Create Experience" />*/}
      </form>
    </div>
  )
}

export default AddExperienceForm; 
