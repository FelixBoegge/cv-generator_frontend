import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const AddExperienceForm = () => { 
  const apiPath = "http://localhost:8088/api/v1/experience"; 
  const navigate = useNavigate();
  const [companyName, setCompanyName] = useState(""); 
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [jobTitle, setJobTitle] = useState("");
  const [jobDescription, setJobDescription] = useState("");
  const [keySkills, setKeySkills] = useState("");

  const handleCreateExperience = (event) => {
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
  };

  return (
    <div>
      <form onSubmit={handleCreateExperience}>
        <h2>Company information</h2>
        <label>Company name:</label>
        <input type="text" name="companyName" value={companyName} onChange={event => setCompanyName(event.target.value)} />
        <br/>
        <label>Start Date:</label>
        <input type="date" name="startDate" value={startDate} onChange={event => setStartDate(event.target.value)} />
        <br/>
        <label>End Date:</label>
        <input type="date" name="endDate" value={endDate} onChange={event => setEndDate(event.target.value)} />
        <br/>
        <label>Job Title:</label>
        <input type="text" name="jobTitle" value={jobTitle} onChange={event => setJobTitle(event.target.value)} />
        <br/>
        <label>Short Description:</label>
        <textarea name="jobDescription" value={jobDescription} onChange={event => setJobDescription(event.target.value)} />
        <br/>
        <label>Key Skills:</label>
        <input type="text" name="keySkills" value={keySkills} onChange={event => setKeySkills(event.target.value)} />
        <br/>
        <input type="submit" value="Create Experience" />
      </form>
    </div>
  )
}

export default AddExperienceForm; 
