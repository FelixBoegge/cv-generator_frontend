import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

import ExperienceFormComponent from "./ExperienceFormComponent";
import EducationFormComponent from "./EducationFormComponent";
import SkillFormComponent from "./SkillFormComponent";
import CertificateFormComponent from "./CertificateFormComponent";
import LanguageFormComponent from "./LanguageFormComponent";
import InterestFormComponent from "./InterestFormComponent";
import HobbyFormComponent from "./HobbyFormComponent";

import "../styles/style.css";

const CVFormComponent = () => {
  const apiPath = "http://localhost:8088/api/v1/cv-template";
  const navigate = useNavigate();

  // CV data
  const [cvData, setCvData] = useState({
    location: "",
    stream: "",
    firstName: "",
    lastName: "",
    profileText: "",
    profilePicture: null,
  });

  // child component data __________________________________________________________________________________
  const [experienceData, setExperienceData] = useState({});
  const [educationData, setEducationData] = useState({});
  const [skillData, setSkillData] = useState({});
  const [certificateData, setCertificateData] = useState({});
  const [languageData, setLanguageData] = useState({});
  const [interestData, setInterestData] = useState({});
  const [hobbyData, setHobbyData] = useState({});

   // handle input changes _________________________________________________________________________________
   // CV data
   const handleCvInputChange = (event) => {
    const { name, value } = event.target;
    setCvData({ ...cvData, [name]: value });
  };

  // experience data
  const handleExperienceInputChange = (experienceId, newExperienceValue) => {
    setExperienceData((experienceData) => ({
      experienceData,
      [experienceId]: newExperienceValue,
    }));
  };

  // education data
  const handleEducationInputChange = (educationId, newEducationValue) => {
    setEducationData((educationData) => {
      const newEducation = [...educationData];
      newEducation[educationId] = newEducationValue;
      return newEducation;
    });
  };

  /* TO-DO
      handle input changes for
      - skill data
      - certificate data
      - language data
      - interest data
      - hobby data*/

  // submit full CV ________________________________________________________________________________________
  // TO-DO: construct reqeuest body
  const CVSubmit = (event) => {
    event.preventDefault();
    axios
      .post(apiPath, {})
      .then((response) => navigate("/success"))
      .catch((error) =>
        console.error("CV data could not be submitted to backend")
      );
  };

  const printData = (event) => {
    event.preventDefault();
    console.log(experienceData);
  }

  // child components and counters _________________________________________________________________________
  const [experienceComponents, setExperienceComponents] = useState([<ExperienceFormComponent key={1} onExperienceFormChange={handleExperienceInputChange}/>]);
  const [experienceCounter, setExperienceCounter] = useState(2);

  const [educationComponents, setEducationComponents] = useState([<EducationFormComponent key={1} onEducationFormChange={handleEducationInputChange}/>]);
  const [educationCounter, setEducationCounter] = useState(2);

  const [skillComponents, setSkillComponents] = useState([<SkillFormComponent key={1} />]);
  const [skillCounter, setSkillCounter] = useState(2);

  const [certificateComponents, setCertificateComponents] = useState([<CertificateFormComponent key={1} />]);
  const [certificateCounter, setCertificateCounter] = useState(2);

  const [languageComponents, setLanguageComponents] = useState([<LanguageFormComponent key={1} />]);
  const [languageCounter, setLanguageCounter] = useState(2);

  const [interestComponents, setInterestComponents] = useState([<InterestFormComponent key={1} />]);
  const [interestCounter, setInterestCounter] = useState(2);

  const [hobbyComponents, setHobbyComponents] = useState([<HobbyFormComponent key={1} />]);
  const [hobbyCounter, setHobbyCounter] = useState(2);

  // handle add components _________________________________________________________________________________
  // experience component
  const addExperienceComponent = () => {
    const newExperienceComponents = [
      ...experienceComponents,
      <ExperienceFormComponent key={experienceCounter} onExperienceFormChange={handleExperienceInputChange} />,
    ];
    setExperienceComponents(newExperienceComponents);
    setExperienceCounter(experienceCounter + 1);
  };

  // education component
  const addEducationComponent = () => {
    const newEducationComponents = [
      ...educationComponents,
      <EducationFormComponent key={educationCounter} onEducationFormChange={handleEducationInputChange}/>,
    ];
    setEducationComponents(newEducationComponents);
    setEducationCounter(educationCounter + 1);
  };

  // skill component
  const addSkillComponent = () => {
    const newSkillComponents = [
      ...skillComponents,
      <SkillFormComponent key={skillCounter} />,
    ];
    setSkillComponents(newSkillComponents);
    setSkillCounter(skillCounter + 1);
  };

  // certificate component
  const addCertificateComponent = () => {
    const newCertificateComponents = [
      ...certificateComponents,
      <CertificateFormComponent key={certificateCounter} />,
    ];
    setCertificateComponents(newCertificateComponents);
    setCertificateCounter(certificateCounter + 1);
  };

  // language component
  const addLanguageComponent = () => {
    const newLanguageComponents = [
      ...languageComponents,
      <LanguageFormComponent key={languageCounter} />,
    ];
    setLanguageComponents(newLanguageComponents);
    setLanguageCounter(languageCounter + 1);
  };

  // interest component
  const addInterestComponent = () => {
    const newInterestComponents = [
      ...interestComponents,
      <InterestFormComponent key={interestCounter} />,
    ];
    setInterestComponents(newInterestComponents);
    setInterestCounter(interestCounter + 1);
  };

  // hobby component
  const addHobbyComponent = () => {
    const newHobbyComponents = [
      ...hobbyComponents,
      <HobbyFormComponent key={hobbyCounter} />,
    ];
    setHobbyComponents(newHobbyComponents);
    setHobbyCounter(hobbyCounter + 1);
  };

  // form document _________________________________________________________________________________________
  return (
    <div>
      <form onSubmit={printData}>
        <h2>Personal Information</h2>
        <div id="personal-info-container" className="input-container">
          {/* ___________________________________ market ________________________________ */}
          <div id="location">
            <label>Location:</label>
            <select
              name="location"
              onChange={handleCvInputChange}
            >
              <option value="germany">Germany</option>
              <option value="international">International</option>
              <option value="poland">Poland</option>
            </select>
          </div>
          {/* __________________________________ stream _________________________________ */}
          <div id="stream">
            <label>Stream:</label>
            <div>
              <input
                type="radio"
                name="stream"
                value={cvData.stream}
                onChange={handleCvInputChange}
              />{" "}
              Technical
              <input
                type="radio"
                name="stream"
                value={cvData.stream}
                onChange={handleCvInputChange}
              />{" "}
              Business
            </div>
          </div>
          {/* ___________________________________ name __________________________________ */}
          <div id="name">
            <input
              type="text"
              name="firstName"
              value={cvData.firstName}
              placeholder="First Name"
              onChange={handleCvInputChange}
            />
            <input
              type="text"
              name="lastName"
              value={cvData.lastName}
              placeholder="Last Name"
              onChange={handleCvInputChange}
            />
          </div>
          {/* _______________________________ profile text ______________________________ */}
          <div id="profile">
            <label>
              Profile:
              <br />
              <textarea
                name="profileText"
                value={cvData.profileText}
                onChange={handleCvInputChange}
              />
            </label>
          </div>
          {/* _____________________________ profile picture _____________________________ */}
          <div>
            <input
              type="file"
              id="profile-picture"
              name="profilePicture"
              value={cvData.profilePicture}
              onChange={handleCvInputChange}
            />
          </div>

        </div>

        <hr />
        {/* ______________________________ experience form ______________________________ */}
        <div id="experience-container">
          <h2>Experiences</h2>
          {experienceComponents}
          <button className="button" onClick={addExperienceComponent}>
            Add experience
          </button>
        </div>

        <hr />
        {/* _______________________________ education form ______________________________ */}
        <div id="education-container">
          <h2>Education</h2>
          {educationComponents}
          <button className="button" onClick={addEducationComponent}>
            Add education
          </button>
        </div>

        <hr />
        {/* _________________________________ skill form ________________________________ */}
        <div id="skill-container">
          <h2>Skills</h2>
          {skillComponents}
          <button className="button" onClick={addSkillComponent}>
            Add skill
          </button>
        </div>

        <hr />
        {/* ______________________________ certificate form _____________________________ */}
        <div id="certificate-container">
          <h2>Certificates</h2>
          {certificateComponents}
          <button className="button" onClick={addCertificateComponent}>
            Add certifiate
          </button>
        </div>

        <hr />
        {/* _______________________________ language form _______________________________ */}
        <div id="language-container">
          <h2>Languages</h2>
          {languageComponents}
          <button className="button" onClick={addLanguageComponent}>
            Add language
          </button>
        </div>

        <hr />
        {/* _______________________________ interest form _______________________________ */}
        <div id="interest-container">
          <h2>Interests</h2>
          {interestComponents}
          <button className="button" onClick={addInterestComponent}>
            Add interest
          </button>
        </div>

        <hr />
        {/* _________________________________ hobby form ________________________________ */}
        <div id="hobby-container">
          <h2>Hobbies</h2>
          {hobbyComponents}
          <button className="button" onClick={addHobbyComponent}>
            Add hobby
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
