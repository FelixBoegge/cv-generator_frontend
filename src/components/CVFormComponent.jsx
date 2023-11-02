import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

import AddExperienceForm from "../components/AddExperienceForm";
import Education from "../components/Education";
import FDMTraingFormComponent from "../components/FDMTrainingFormComponent";
import SkillSetComponent from "./SkillSetComponent";

const CVFormComponent = () => {
  const apiPath = "http://localhost:8088/api/v1/cv-template";
  const navigate = useNavigate();

  const [location, setLocation] = useState("");
  const [stream, setStream] = useState("");
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [profilePicture, setProfilePicture] = useState(null);
  const [experienceInputs, setExperienceInputs] = useState({});
  const [educationInputs, setEducationInputs] = useState({});

  const [experienceComponents, setExperienceComponents] = useState([<AddExperienceForm key={1} />]);
  const [experienceCounter, setExperienceCounter] = useState(2);
  const [educationComponents, setEducationComponents] = useState([<Education key={1} />]);
  const [educationCounter, setEducationCounter] = useState(2);

  const addExperienceComponent = () => {
    const newExperienceComponents = [...experienceComponents, <AddExperienceForm key={experienceCounter} />];
    setExperienceComponents(newExperienceComponents);
    setExperienceCounter(experienceCounter + 1);
  }

  const addEducationComponent = () => {
    const newEducationComponents = [...educationComponents, <Education key={educationCounter} />];
    setEducationComponents(newEducationComponents);
    setEducationCounter(educationCounter + 1);
  }

  const handleExperienceInputChange = (experienceId, value) => {
    setExperienceInputs((prevInputs) => ({
      ...prevInputs,
      [experienceId]: value,
    }));
    console.log(experienceInputs.companyName);
  };


  const CVSubmit = (event) => {
    event.preventDefault();
    axios
      .post(apiPath, {})
      .then(response => navigate("/success"))
      .catch(error => console.error("CV data could not be submitted to backend"))
  };


  return (
    <div>
      <form onSubmit={CVSubmit}>
        <div id="location-role-container">

          <div id="location">
            <label>Location:</label>
            <select name="location" onChange={event => setLocation(event.target.value)}>
              <option value="germany">Germany</option>
              <option value="international">International</option>
              <option value="poland">Poland</option>
            </select>
          </div>

          <div id="stream">
            <label>Stream:</label>
            <div>
              <input
                type="radio"
                value="technical"
                name="technical"
                onChange={event => setStream(event.target.value)}
              /> Technical
              <input
                type="radio"
                value="business"
                name="business"
                onChange={event => setStream(event.target.value)}
              /> Business
            </div>
          </div>

        </div>

        <div id="personal-info-container">
          <input
            type="text"
            id="first-name"
            name="firstName"
            value={firstName}
            placeholder="First Name"
            onChange={event => setFirstName(event.target.value)} />
          <input
            type="text"
            id="last-name"
            name="lastName"
            value={lastName}
            placeholder="Last Name"
            onChange={event => setLastName(event.target.value)} />
          <input
            type="file"
            id="profile-picture"
            name="profilePicture"
            value={profilePicture}
            onChange={event => setProfilePicture(event.target.value)} />
        </div>

        <hr/>

        <div id="experience-container">
          {experienceComponents}
          <button className="button" onClick={addExperienceComponent}>add Experience</button>
        </div>

        <hr/>

        <div id="education-container">
        {educationComponents}
          <button className="button" onClick={addEducationComponent}>add Education</button>
        </div>

        <hr/>

        <div id="fdmtraining-container">
          <FDMTraingFormComponent />
        </div>

        <hr/>

        <div id="skills-container">
          <SkillSetComponent />
        </div>

        <hr/>

        <div id="submit">
          <input type="submit" value="upload data" />
        </div>

      </form>
    </div>
  )
}

export default CVFormComponent;