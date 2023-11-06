import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

import AddExperienceForm from "./ExperienceFormComponent";
import Education from "./EducationFormComponent";
import FDMTraingFormComponent from "../components/FDMTrainingFormComponent";
import SkillComponent from "./SkillComponent";
import "../styles/style.css";

const CVFormComponent = () => {
  const apiPath = "http://localhost:8088/api/v1/cv-template";
  const navigate = useNavigate();

  const [location, setLocation] = useState("");
  const [stream, setStream] = useState("");
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [profileText, setProfileText] = useState("");
  const [hobbyText, setHobbyText] = useState("");
  const [profilePicture, setProfilePicture] = useState(null);
  const [experienceInputs, setExperienceInputs] = useState({});
  const [educationInputs, setEducationInputs] = useState({});
  const [skillInputs, setSkillInputs] = useState({});

  const [experienceComponents, setExperienceComponents] = useState([
    <AddExperienceForm key={1} />,
  ]);
  const [experienceCounter, setExperienceCounter] = useState(2);
  const [educationComponents, setEducationComponents] = useState([
    <Education key={1} />,
  ]);
  const [educationCounter, setEducationCounter] = useState(2);
  const [skillComponents, setSkillComponents] = useState([
    <SkillComponent key={1} />,
  ]);
  const [skillCounter, setSkillCounter] = useState(2);

  const addExperienceComponent = () => {
    const newExperienceComponents = [
      ...experienceComponents,
      <AddExperienceForm key={experienceCounter} />,
    ];
    setExperienceComponents(newExperienceComponents);
    setExperienceCounter(experienceCounter + 1);
  };

  const addEducationComponent = () => {
    const newEducationComponents = [
      ...educationComponents,
      <Education key={educationCounter} />,
    ];
    setEducationComponents(newEducationComponents);
    setEducationCounter(educationCounter + 1);
  };

  const addSkillComponent = () => {
    const newSkillComponents = [
      ...skillComponents,
      <SkillComponent key={skillCounter} />,
    ];
    setSkillComponents(newSkillComponents);
    setSkillCounter(skillCounter + 1);
  };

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
      .then((response) => navigate("/success"))
      .catch((error) =>
        console.error("CV data could not be submitted to backend")
      );
  };

  return (
    <div>
      <form onSubmit={CVSubmit}>
        <h2>Personal Information</h2>
        <div id="personal-info-container" className="input-container">
          <div id="location">
            <label>Location:</label>
            <select
              name="location"
              onChange={(event) => setLocation(event.target.value)}
            >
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
                value={stream}
                name="stream"
                onChange={(event) => setStream(event.target.value)}
              />{" "}
              Technical
              <input
                type="radio"
                value={stream}
                name="stream"
                onChange={(event) => setStream(event.target.value)}
              />{" "}
              Business
            </div>
          </div>

          <div id="name">
            <input
              type="text"
              id="first-name"
              name="firstName"
              value={firstName}
              placeholder="First Name"
              onChange={(event) => setFirstName(event.target.value)}
            />
            <input
              type="text"
              id="last-name"
              name="lastName"
              value={lastName}
              placeholder="Last Name"
              onChange={(event) => setLastName(event.target.value)}
            />
          </div>
        
          <div id="profile">
            <label>
              Profile:
              <br />
              <textarea
                value={profileText}
                onChange={(event) => setProfileText(event.target.value)}
              />
            </label>
          </div>

          <div>
            <input
              type="file"
              id="profile-picture"
              name="profilePicture"
              value={profilePicture}
              onChange={(event) => setProfilePicture(event.target.value)}
            />
          </div>

        </div>

        <hr />

        <div id="experience-container">
          <h2>Experiences</h2>
          {experienceComponents}
          <button className="button" onClick={addExperienceComponent}>
            Add experience
          </button>
        </div>

        <hr />

        <div id="education-container">
          <h2>Education</h2>
          {educationComponents}
          <button className="button" onClick={addEducationComponent}>
            Add education
          </button>
        </div>

        <hr />

        <div id="skills-container">
          <h2>Additonal Skills</h2>
          {skillComponents}
          <button className="button" onClick={addSkillComponent}>
            Add skill
          </button>
        </div>

        <hr />

        <div id="submit">
          <input type="submit" value="Upload data" className="upload-button" />
        </div>
      </form>
    </div>
  );
};

export default CVFormComponent;
