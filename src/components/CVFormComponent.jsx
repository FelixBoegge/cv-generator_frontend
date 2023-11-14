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

import InputAtom, { FileInputAtom, TextAreaAtom } from "./Atoms/InputAtom";

import "../styles/style.css";

const CVFormComponent = () => {
  const apiPath = "http://localhost:8088/api/v1/cv-template";
  const navigate = useNavigate();

  // child component data _____________________________________________________________________________
  const [experienceList, setExperienceList] = useState([]);
  const [educationList, setEducationList] = useState([]);
  const [skillList, setSkillList] = useState([]);
  const [certificateList, setCertificateList] = useState([]);
  const [languageList, setLanguageList] = useState([]);
  const [interestList, setInterestList] = useState([]);
  const [hobbyList, setHobbyList] = useState([]);

  // CV data __________________________________________________________________________________________
  const [cvData, setCvData] = useState({
    firstName: "",
    lastName: "",
    location: "",
    stream: "",
    profileText: "",
    profilePicture: null,
    experience: [],
    education: [],
    competence: [],
    certificate: [],
    language: [],
    interest: [],
    hobby: []
  });

  // handle input changes ____________________________________________________________________________
  const handleCvInputChange = (event) => {
    const { name, value } = event.target;
    setCvData({ ...cvData, [name]: value });
  };

  // add data of child components to lists in parent component _______________________________________
  const addExperienceToList = (newExperience) => {
    setExperienceList([...experienceList, newExperience]);
  };

  const addEducationToList = (newEducation) => {
    setEducationList([...educationList, newEducation]);
  };

  const addSkillToList = (newSkill) => {
    setSkillList([...skillList, newSkill]);
  };

  const addCertificateToList = (newCertificate) => {
    setCertificateList([...certificateList, newCertificate]);
  };

  const addLanguageToList = (newLanguage) => {
    setLanguageList([...languageList, newLanguage]);
  };

  const addInterestToList = (newInterest) => {
    setInterestList([...interestList, newInterest]);
  };

  const addHobbyToList = (newHobby) => {
    setHobbyList([...hobbyList, newHobby]);
  };

  // submit full CV ___________________________________________________________________________________
  const CVSubmit = (event) => {
    event.preventDefault();

    let tmpCVData = {
      ...cvData,
      experience: experienceList,
      education: educationList,
      competence: skillList,
      certificate: certificateList,
      language: languageList,
      interest: interestList,
      hobby: hobbyList,
    };

    setCvData(tmpCVData);

    axios
      .post(
        apiPath,
        JSON.stringify(tmpCVData),
        {
          headers:
          {
            'Content-Type': 'application/json'
          }
        })
      .then((response) => navigate("/success"))
      .catch((error) =>
        console.error("CV data could not be submitted to backend", tmpCVData)
      );


    /*
    axios
      .post(
        "http://localhost:8088/api/v1/hobby",
        tmpCVData.interest[0],
        {headers: {'Content-Type': 'application/json'}}
      )
      .then((response) => navigate("/success"))
      .catch((error) =>
        console.error(error.response.data));
        */


  };


  const printData = (event) => {
    event.preventDefault();
    let tmpCVData = {
      ...cvData,
      experience: experienceList,
      education: educationList,
      competence: skillList,
      certificate: certificateList,
      language: languageList,
      interest: interestList,
      hobby: hobbyList,
    };

    console.log("cvData:", tmpCVData);
  };

  // form document ____________________________________________________________________________________
  return (
    <div>
      <form
        onSubmit={CVSubmit}
        encType="multipart/form-data">

        <div id="personal-info-container" className="input-container">

          <div className="hint-info">
            <h2>Personal Information</h2>
            <div className="green-box">
              <span className="white-icon">!</span>
              <div className="hint-message">
                In the "Personal information" section, it is mandatory to complete
                all data *. <hr />*
                <i>
                  If you choose the "Location: Poland" - only adding a photo is
                  optional for you - all other fields must be completed.
                </i>
              </div>
            </div>
          </div>

          {/* _____________________________ profile picture _____________________________ */}
          <div>
            <label>Upload picture
              <FileInputAtom id="profile-picture" onChange={handleCvInputChange} type="file" accept="image/*" name="profilePicture" value={cvData.profilePicture} />
            </label>
          </div>
          {/* ___________________________________ market ________________________________ */}
          <div id="location">
            <label>Location</label>
            <select
              name="location"
              value={cvData.location}
              onChange={handleCvInputChange}>
              <option value="">Select</option>
              <option value="GERMANY">Germany</option>
              <option value="INTERNATIONAL">International</option>
              <option value="POLAND">Poland</option>
            </select>
          </div>
          {/* __________________________________ stream _________________________________ */}
          <div id="stream">
            <label>Stream</label>
            <select
              name="stream"
              value={cvData.stream}
              onChange={handleCvInputChange}>
              <option value="">Select</option>
              <option value="TECHNICAL">Technical</option>
              <option value="BUSINESS">Business</option>
            </select>
          </div>
          {/* ___________________________________ name __________________________________ */}
          <div id="name">
            <label>First Name
              <InputAtom id="firstName" onChange={handleCvInputChange} type="text" name="firstName" value={cvData.firstName} placeholder="e.g. John" />
            </label>
            <label>Last Name
              <InputAtom id="lastName" onChange={handleCvInputChange} type="text" name="lastName" value={cvData.lastName} placeholder="e.g. Doe" />
            </label>
          </div>
          {/* _______________________________ profile text ______________________________ */}
          <div id="profile">
            <label>
              Profile
              <TextAreaAtom onChange={handleCvInputChange} name="profileText" value={cvData.profileText} placeholder="Write something about yourself" />
            </label>
          </div>
        </div>

        {/* ______________________________ experience form ______________________________ */}
        <div id="experience-container" className="input-container">
          <div className="hint-info">
            <h2>Experiences</h2>
            <div className="green-box">
              <span className="white-icon">!</span>
              <div className="hint-message">
                In the "Experience" section, it is mandatory to complete all
                data. You can add more positions of your experience using the
                button "Add experience". <hr />
                <i>
                  In the "key skill" field, enter what responsibilities you had
                  for the position. By clicking the "Add" button, you will add
                  more items describing your work experience.
                </i>
              </div>
            </div>
          </div>

          <ul>
            {/* Why isn't it in ExperienceFormComponent? */}
            {experienceList.map((experience) => (
              <li key={experience.id}>
                <div>
                  {experience.jobTitle} at {experience.companyName} in{" "}
                  {experience.companyPlace}
                  <br />
                  {experience.startDate} - {experience.endDate}
                  <br />
                  <ul>
                    {experience.positionsFeatures.map((feature) => (
                      <li key={feature.id}>
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>
              </li>
            ))}
          </ul>
          <ExperienceFormComponent callback={addExperienceToList} />
        </div>

        {/* _______________________________ education form ______________________________ */}
        <div id="education-container" className="input-container">
          <div className="hint-info">
            <h2>Education</h2>
            <div className="green-box">
              <span className="white-icon">!</span>
              <div className="hint-message">
                In the "Education" section, it is mandatory to complete all
                data. You can add more positions of your education using the
                button "Add education". <hr />{" "}
                <i>
                  In the "key modul" field, enter the specialization of your
                  field of study. You can also add information about Erasmus, if
                  you have one, by clicking the "Add" button.{" "}
                </i>
              </div>
            </div>
          </div>

          <ul>
            {/* Why isn't it in EducationFormComponent? */}
            {educationList.map((education) => (
              <li key={education.id}>
                {education.degree} {education.studyTitle} at{" "}
                {education.universityName} in {education.universityPlace}
                <br />
                Thesis: {education.thesisTitle}
                <br />
                {education.startDate} - {education.endDate}
                <br />
                <ul>
                  {education.keyModules.map((keyModule) => (
                    <li key={keyModule.id}>
                      {keyModule}
                    </li>
                  ))}
                </ul>
              </li>
            ))}
          </ul>
          <EducationFormComponent callback={addEducationToList} />
        </div>

        {/* _________________________________ skill form ________________________________ */}
        <div id="skill-container"
          className="input-container">
          <div className="hint-info">
            <h2>Skills</h2>
            <div className="green-box">
              <span className="white-icon">!</span>
              <div className="hint-message">
                In the "Skills" section, it is mandatory to fill in at least one
                skill. Adding more skills you will do by pressing the "Add
                skill" button.
              </div>
            </div>
          </div>

          <ul>
            {skillList.map((skill) => (
              <li key={skill.id}>{skill.competenceName}</li>
            ))}
          </ul>
          <SkillFormComponent callback={addSkillToList} />
        </div>

        {/* ______________________________ certificate form _____________________________ */}
        <div id="certificate-container"
          className="input-container">
          <div className="hint-info">
            <h2>Certificates</h2>
            <div className="green-box">
              <span className="white-icon">!</span>
              <div className="hint-message">
                In the "Certificates" section, enter the name of the certificate
                you have. If you want to add more certificates press the "Add
                certifiacte" button.
                <hr />
                <i>
                  If you do not have any certificates leave this section empty.
                </i>
              </div>
            </div>
          </div>
          <ul>
            {certificateList.map((certificate) => (
              <li key={certificate.id}>{certificate.certificateName}</li>
            ))}
          </ul>
          <CertificateFormComponent callback={addCertificateToList} />
        </div>

        {/* _______________________________ language form _______________________________ */}
        <div id="language-container"
          className="input-container">
          <div className="hint-info">
            <h2>Languages</h2>
            <div className="green-box">
              <span className="white-icon">!</span>
              <div className="hint-message">
                In the "Languages" section, enter the name of the language you
                know. It is mandatory to fill in at least one language. Select
                the level of language proficiency from the provided list.
                <hr />
                <i>
                  You will add more elements using the "Add Language" button.
                </i>
              </div>
            </div>
          </div>
          <ul>
            {languageList.map((language) => (
              <li key={language.id}>
                {language.languageType} - {language.languageLevel.toLowerCase()}
              </li>
            ))}
          </ul>
          <LanguageFormComponent callback={addLanguageToList} />
        </div>

        {/* _______________________________ interest form _______________________________ */}
        <div id="interest-container"
          className="input-container">
          <div className="hint-info">
            <h2>Interests</h2>
            <div className="green-box">
              <span className="white-icon">!</span>
              <div className="hint-message">
                In the "Interests" section, it is mandatory to fill in at least
                one interest. Adding more interests you will do by pressing the
                "Add interest" button.
              </div>
            </div>
          </div>
          <ul>
            {interestList.map((interest) => (
              <li key={interest.id}>{interest.interestName}</li>
            ))}
          </ul>
          <InterestFormComponent callback={addInterestToList} />
        </div>

        {/* _________________________________ hobby form ________________________________ */}
        <div id="hobby-container"
          className="input-container">
          <div className="hint-info">
            <h2>Hobbies</h2>
            <div className="green-box">
              <span className="white-icon">!</span>
              <div className="hint-message">
                In the "Hobbies" section, it is mandatory to fill in at least
                one hobby. Adding more hobbies you will do by pressing the "Add
                hobby" button.
              </div>
            </div>
          </div>
          <ul>
            {hobbyList.map((hobby) => (
              <li key={hobby.id}>{hobby.hobbyName}</li>
            ))}
          </ul>
          <HobbyFormComponent callback={addHobbyToList} />
        </div>

        <hr />

        <div id="submit">
          <input type="submit" value="Upload data" className="upload-button" />
        </div>
      </form >
    </div >
  );
};

export default CVFormComponent;
