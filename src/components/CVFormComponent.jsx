import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

import ExperienceFormComponent from "./ExperienceFormComponent";
import EducationFormComponent from "./EducationFormComponent";
import SkillFormComponent from "./SkillFormComponent";
import CertificateFormComponent from "./CertificateFormComponent";
import LanguageFormComponent from "./LanguageFormComponent";
import InterestFormComponent from "./InterestFormComponent";
import ProfilePictureUploader from "./ProfilePictureUploader";

import "../styles/style.css";
import H2TitleAtom from "./Atoms/H2TitleAtom";
import LabelAtom from "./Atoms/LabelAtom";
import FormInputMolecule from "./Molecules/FormInputMolecule";
import SelectAtom from "./Atoms/SelectAtom";
import ButtonAtom from "./Atoms/ButtonAtom";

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
  const [selectedProfilePicture, setSelectedProfilePicture] = useState(null);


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
    interest: []
  });

  // handle input changes ____________________________________________________________________________
  const handleCvInputChange = (event) => {
    const { name, value } = event.target;
    setCvData({ ...cvData, [name]: value });

    if (event.type === 'file' && event.name === 'profilePicture') {
      const file = event.target.files[0];
      setSelectedProfilePicture(file);
    }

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
      profilePicture: selectedProfilePicture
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
        console.error("CV data could not be submitted to backend", error)
      );
  };


  /*const printData = (event) => {
    event.preventDefault();
    let tmpCVData = {
      ...cvData,
      experience: experienceList,
      education: educationList,
      competence: skillList,
      certificate: certificateList,
      language: languageList,
      interest: interestList
    };

    console.log("cvData:", tmpCVData);
  };*/

  // form document __________________________________________________________________________________________________
  return (
    <div>
      <form
        onSubmit={CVSubmit}
        encType="multipart/form-data">

        <div className="h-100 p-5 mb-4 bg-body rounded-3">
          <div className="hint-info">
            <H2TitleAtom text="Personal Information" />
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


          {/*___________________________________________ Profile Picture __________________________________________*/}
          <FormInputMolecule
            id="profile-picture"
            onChange={handleCvInputChange}
            type="file"
            name="profilePicture"
            value={cvData.profilePicture}
            label="Upload picture"
            accept="image/*"
          />



          <ProfilePictureUploader onProfilePictureChange={setSelectedProfilePicture} />



          {/*______________________________________________ Location ______________________________________________*/}
          <div>
            <LabelAtom boundTo="location" label="Location" />
            <SelectAtom
              id="location"
              name="location"
              value={cvData.location}
              onChange={handleCvInputChange}
              options={["Germany", "International", "Poland"]}
            />
          </div>

          {/*_______________________________________________ Stream _______________________________________________*/}
          <div>
            <LabelAtom boundTo="stream" label="Stream" />
            <SelectAtom
              id="stream"
              name="stream"
              value={cvData.stream}
              onChange={handleCvInputChange}
              options={["Technical", "Bussiness"]}
            />
          </div>

          {/*_____________________________________________ First Name _____________________________________________*/}
          <FormInputMolecule
            id="firstName"
            onChange={handleCvInputChange}
            type="text"
            name="firstName"
            placeholder="John"
            value={cvData.firstName}
            label="First Name"
            errorMessage={null}
          />

          {/*_____________________________________________ Last Name ______________________________________________*/}
          <FormInputMolecule
            id="lastName"
            onChange={handleCvInputChange}
            type="text"
            name="lastName"
            placeholder="Doe"
            value={cvData.lastName}
            label="Last Name"
            errorMessage={null}
          />

          {/*___________________________________________ Profile Text _____________________________________________*/}
          <FormInputMolecule
            id="profile"
            label="Profile"
            name="profileText"
            onChange={handleCvInputChange}
            placeholder="Write something about yourself"
            value={cvData.profileText}
            textarea={true}
            errorMessage={null}
          />
        </div>

        {/*_____________________________________________ Experience _______________________________________________*/}
        <div className="h-100 p-5 mb-4 bg-body rounded-3">
          <div className="hint-info">
            <H2TitleAtom text="Experience" />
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

        {/*_____________________________________________ Education ________________________________________________*/}
        <div className="h-100 p-5 mb-4 bg-body rounded-3">
          <div className="hint-info">
            <H2TitleAtom text="Education" />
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

        {/*_____________________________________________ Skills ___________________________________________________*/}
        <div className="h-100 p-5 mb-4 bg-body rounded-3">
          <div className="hint-info">
            <H2TitleAtom text="Skills" />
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

        {/*_____________________________________________ Certificate ______________________________________________*/}
        <div className="h-100 p-5 mb-4 bg-body rounded-3">
          <div className="hint-info">
            <H2TitleAtom text="Certificates" />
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

        {/*_____________________________________________ Language _________________________________________________*/}
        <div className="h-100 p-5 mb-4 bg-body rounded-3">
          <div className="hint-info">
            <H2TitleAtom text="Languages" />
            <h2></h2>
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

        {/*_____________________________________________ Interest _________________________________________________*/}
        <div className="h-100 p-5 mb-4 bg-body rounded-3">
          <div className="hint-info">
            <H2TitleAtom text="Interests" />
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

        {/*_____________________________________________ Submit __________________________________________________*/}
        <div className="d-grid gap-2">
          <ButtonAtom textOnButton="Upload data" type="submit" look="btn btn-primary btn-lg" />
        </div>
      </form >
    </div >
  );
};

export default CVFormComponent;
