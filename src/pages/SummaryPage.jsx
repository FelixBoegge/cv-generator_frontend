import { useState, useRef, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router";
import DropdownButton from "react-bootstrap/DropdownButton";
import Dropdown from "react-bootstrap/Dropdown";

import axios from "axios";
import Cookies from "js-cookie";

import H2TitleWithLinkAtom from "../components/Atoms/H2TitleWithLinkAtom";
import ButtonAtom from "../components/Atoms/ButtonAtom";
import "../styles/style.css";
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

import PersonalInfoCardComponent from "../components/Cards/PersonalInfoCardComponent";
import ExperienceCardComponent from "../components/Cards/ExperienceCardComponent";
import EducationCardComponent from "../components/Cards/EducationCardComponent";
import SkillCardComponent from "../components/Cards/SkillCardComponent";
import CertificateCardComponent from "../components/Cards/CertificateCardComponent";
import LanguageCardComponent from "../components/Cards/LanguageCardComponent";
import InterestCardComponent from "../components/Cards/InterestCardComponent";

import { selectLocation, selectStream, setLocation, setStream } from "../features/personalInfoSlice";
import { selectExperience, setExperience } from "../features/experienceSlice";
import { selectEducation, setEducation } from "../features/educationSlice";
import { selectSkill, setSkill } from "../features/skillSlice";
import { selectCertificate, setCertificate } from "../features/certificateSlice";
import { selectLanguage, setLanguage } from "../features/languageSlice";
import { selectInterest, setInterest } from "../features/interestSlice";
import { selectStreamDependentSkills, setStreamDependentSkills } from "../features/streamSkillSlice";
import { selectInputRules } from "../features/inputRulesSlice";
import { selectUserData } from "../features/userSlice";

import { setLoadedCvs } from "../features/loadedCvsSlice";
import { clearExperienceDraft } from "../features/experienceDraftSlice";
import { clearEducationDraft } from "../features/educationDraftSlice";

/**
 * SummaryPage Component
 *
 * The SummaryPage component represents the page where users can review and generate their complete CV.
 * It displays the personal information, experiences, education, skills, certificates, languages, and interests.
 * Users can save their CV or generate it in Word or PDF format.
 *
 * @component
 * @returns {JSX.Element} - React element
 *
 * @remarks
 * The SummaryPage is organized into sections for personal information, experiences, education, skills, certificates,
 * languages, and interests. Each section includes cards displaying relevant data. Users can save their CV or generate
 * it in Word or PDF format. Error messages are displayed if required information is missing.
 *
 * @see {@link PersonalInfoCardComponent}
 * @see {@link ExperienceCardComponent}
 * @see {@link EducationCardComponent}
 * @see {@link SkillCardComponent}
 * @see {@link CertificateCardComponent}
 * @see {@link LanguageCardComponent}
 * @see {@link InterestCardComponent}
 * @see {@link H2TitleWithLinkAtom}
 * @see {@link ButtonAtom}
 * @see {@link Dropdown}
 */


const SummaryPage = () => {
  const apiPathSave = "http://localhost:8088/api/v1/cv-template/save";
  const apiPathGenerate = "http://localhost:8088/api/v1/cv-template/generate";
  const yourCvsPath = "http://localhost:8088/api/v1/cv-template/your-cvs";
  const navigate = useNavigate();
  const dispatch = useDispatch();

  // State to track the dropdown visibility
  const [dropdownVisible, setDropdownVisible] = useState(false);
  const [selectedFormat, setSelectedFormat] = useState("Word");

  // scroll to top of the page when entering the page
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const personalDataElementRef = useRef(null);
  const experienceDataElementRef = useRef(null);
  const educationDataElementRef = useRef(null);
  const skillsDataElementRef = useRef(null);

  // error messages for missing entire input clusters
  const [errorMessageMissing, setErrorMessageMissing] = useState({
    personalData: "",
    experiences: "",
    educations: "",
    skills: "",
    certificates: "",
    languages: "",
    interests: "",
  });

  // fetch user data
  const userData = useSelector(selectUserData);

  // fetch data from store
  const location = useSelector(selectLocation);
  const stream = useSelector(selectStream);

  const experiences = useSelector(selectExperience);
  const educations = useSelector(selectEducation);
  const skills = useSelector(selectSkill);
  const certificates = useSelector(selectCertificate);
  const languages = useSelector(selectLanguage);
  const interests = useSelector(selectInterest);

  const streamDependentSkills = useSelector(selectStreamDependentSkills);

  // min number of inputs
  const minNumberExperiences = useSelector(selectInputRules).minExperience;
  const minNumberEducations = useSelector(selectInputRules).minEducation;
  const minNumberCompetences = useSelector(selectInputRules).minCompetence;
  const minNumberCertifcates = useSelector(selectInputRules).minCertificate;
  const minNumberLanguages = useSelector(selectInputRules).minLanguage;
  const minNumberInterests = useSelector(selectInputRules).minInterest;

  const experiencesWithouIDs = [];
  const educationsWithouIDs = [];
  const skillsWithouIDs = [];
  const certificatesWithouIDs = [];
  const languagesWithouIDs = [];
  const interestsWithouIDs = [];

  // remove IDs from all experiences
  useSelector(selectExperience).forEach((element) => {
    const experienceTmp = {
      jobTitle: element.jobTitle,
      companyName: element.companyName,
      companyPlace: element.companyPlace,
      startDate: element.startDate,
      endDate: element.endDate,
      positionFeatures: element.positionFeatures,
    };
    experiencesWithouIDs.push(experienceTmp);
  });

  // remove IDs from all educations
  useSelector(selectEducation).forEach((element) => {
    const educationTmp = {
      degree: element.degree,
      studyTitle: element.studyTitle,
      universityName: element.universityName,
      universityPlace: element.universityPlace,
      thesisTitle: element.thesisTitle,
      startDate: element.startDate,
      endDate: element.endDate,
      keyModules: element.keyModules,
    };
    educationsWithouIDs.push(educationTmp);
  });

  // remove IDs from all competences/skills
  useSelector(selectSkill).forEach((element) => {
    skillsWithouIDs.push({ competenceName: element.competenceName });
  });

  // remove IDs from all certificates
  useSelector(selectCertificate).forEach((element) => {
    certificatesWithouIDs.push({ certificateName: element.certificateName });
  });

  // remove IDs from all languages
  useSelector(selectLanguage).forEach((element) => {
    const languageTmp = {
      languageType: element.languageType,
      languageLevel: element.languageLevel,
    };
    languagesWithouIDs.push(languageTmp);
  });

  // remove IDs from all interests
  useSelector(selectInterest).forEach((element) => {
    interestsWithouIDs.push({ interestName: element.interestName });
  });

  // Function to capitalize the first letter of a string
  const capitalizeFirstLetter = (str) => {
    return str ? str.charAt(0).toUpperCase() + str.slice(1) : ''; // Check if str is defined before using charAt
  };


  // handle format change__________________________________________________________________________
  const handleFormatChange = (format) => {
    return (event) => {
      event.preventDefault();
      setSelectedFormat(format);
      setDropdownVisible(false); // Hide the dropdown after selection

      // Pass the selected format to the generateCV function
      generateCV(event, format);
    };
  };

  // load your cvs after you saved a cv____________________________________________________________
  const updateLoadYourCvs = () => {
    console.log("updated your cvs")
    axios
      .get(yourCvsPath, {
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${Cookies.get('jwt')}`
        },
      })
      .then((response) => {
        dispatch(setLoadedCvs(response.data));
      })
      .catch((error) => console.error("CVs could not be retrieved.", error));
  };


  // check for valid inputs________________________________________________________________________
  const checkForValidInputs = (event) => {
    event.preventDefault();

    /* // adding up skills given by the stream and the submitted skills
    const streamSkills = streamDependentSkills.map((skill) => ({
      competenceName: skill
    })); */

    // set error messages, if data is not provided
    setErrorMessageMissing((prevErrorMessageMissing) => ({
      ...prevErrorMessageMissing,
      personalData:
        location === "" || stream === ""
          ? "Please provide your location and stream."
          : "",
      experiences:
        experiencesWithouIDs.length < minNumberExperiences
          ? `Please provide at least ${minNumberExperiences} experience.`
          : "",
      educations:
        educationsWithouIDs.length < minNumberEducations
          ? `Please provide at least ${minNumberEducations} education.`
          : "",
      skills:
        skillsWithouIDs.length < minNumberCompetences
          ? `Please provide at least ${minNumberCompetences} competences.`
          : "",
      certificates:
        certificatesWithouIDs.length < minNumberCertifcates
          ? `Please provide at least ${minNumberCertifcates} certificate.`
          : "",
      languages:
        languagesWithouIDs.length < minNumberLanguages
          ? `Please provide at least ${minNumberLanguages} language.`
          : "",
      interests:
        interestsWithouIDs.length < minNumberInterests
          ? `Please provide at least ${minNumberInterests} interests or hobbies.`
          : "",
    }));

    // scroll to location if input is missing
    if (
      personalDataElementRef &&
      (location === "" || stream === "")
    ) {
      personalDataElementRef.current.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
      return;
    }

    if (experienceDataElementRef && experiences.length === 0) {
      experienceDataElementRef.current.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
      return;
    }

    if (educationDataElementRef && educations.length === 0) {
      educationDataElementRef.current.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
      return;
    }

    if (
      skillsDataElementRef &&
      (skills.length === 0 ||
        certificates.length === 0 ||
        languages.length === 0 ||
        interests.length === 0)
    ) {
      skillsDataElementRef.current.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
      return;
    }

  };

  // handle Generation only CV_____________________________________________________________________
  const generateCV = (event, format) => {
    event.preventDefault();

    checkForValidInputs(event);

    // make post request to backend, if all neccessary data is provided
    if (
      location !== "" &&
      stream !== "" &&
      experiences.length >= minNumberExperiences &&
      educations.length >= minNumberEducations &&
      skills.length >= minNumberCompetences &&
      certificates.length >= minNumberCertifcates &&
      languages.length >= minNumberLanguages &&
      interests.length >= minNumberInterests
    ) {

      // request body
      let CVData = {
        location: location,
        stream: stream,
        experiences: experiencesWithouIDs,
        educations: educationsWithouIDs,
        competences: skillsWithouIDs,
        certificates: certificatesWithouIDs,
        languages: languagesWithouIDs,
        interests: interestsWithouIDs,
      };
  
      axios
        .post(apiPathGenerate, JSON.stringify(CVData), {
          headers: {
            "Content-Type": "application/json",
            "Authorization": `Bearer ${Cookies.get('jwt')}`
          },
          params: { format },
          responseType: "blob",
        })
        .then((response) => {
          const blob = new Blob([response.data]);
          const link = document.createElement("a");
          link.href = window.URL.createObjectURL(blob);

          if (format === "Word") {
            link.download = `FDM - ${userData.firstName} ${userData.lastName} - CV ${capitalizeFirstLetter(location)} - ${capitalizeFirstLetter(stream)} Consultant.docx`;
          } else if (format === "PDF") {
            link.download = `FDM - ${userData.firstName} ${userData.lastName} - CV ${capitalizeFirstLetter(location)} - ${capitalizeFirstLetter(stream)} Consultant.pdf`;
          }

          link.click();
          toast.success(`Generated ${format} file`, {
            position: toast.POSITION.TOP_CENTER,
            autoClose: 3000,
            hideProgressBar: true,
            style: { background: 'grey', color: 'white' }
          });

          // clear form
          dispatch(clearExperienceDraft());
          dispatch(clearEducationDraft());
          dispatch(setStreamDependentSkills([]));
          dispatch(setLocation(""));
          dispatch(setStream(""));
          dispatch(setExperience([]));
          dispatch(setEducation([]));
          dispatch(setSkill([]));
          dispatch(setCertificate([]));
          dispatch(setLanguage([]));
          dispatch(setInterest([]));
          navigate("/");
        })
        .catch((error) => {
          console.error("Error generating file", error);
        });
      };
  };


  // handle Save only CV___________________________________________________________________________
  const saveCV = (event) => {
    event.preventDefault();

    checkForValidInputs(event);

    // make post request to /save endpoint, if all neccessary data is provided
    if (
      location !== "" &&
      stream !== "" &&
      experiences.length >= minNumberExperiences &&
      educations.length >= minNumberEducations &&
      skills.length >= minNumberCompetences &&
      certificates.length >= minNumberCertifcates &&
      languages.length >= minNumberLanguages &&
      interests.length >= minNumberInterests
    ) {
      
      const CVData = {
        location: location,
        stream: stream,
        experiences: experiencesWithouIDs,
        educations: educationsWithouIDs,
        competences: skillsWithouIDs,
        certificates: certificatesWithouIDs,
        languages: languagesWithouIDs,
        interests: interestsWithouIDs,
      };

      axios
        .post(apiPathSave, JSON.stringify(CVData), {
          headers: {
            "Content-Type": "application/json",
            "Authorization": `Bearer ${Cookies.get('jwt')}`
          }
        })
        .then((response) => {
          updateLoadYourCvs();

          toast.success("Saved CV", {
            position: toast.POSITION.TOP_CENTER,
            autoClose: 3000,
            hideProgressBar: true,
            style: { background: 'grey', color: 'white' }
          });
          
        })
        .catch((error) => {
          console.error("CV could not be saved to the database", error);
        });
    };
  };




  return (
    <div>
      {/*____________________ Personal Information ____________________*/}
      <div
        ref={personalDataElementRef}
        className="h-100 p-5 mb-4 bg-body rounded-3"
      >
        <div className="hint-info">
          <H2TitleWithLinkAtom
            text="Personal Information"
            address="/personal-info"
            id="personalInfoLink"
          />
        </div>
        <div>
          {(location || stream) && <PersonalInfoCardComponent /> }
        </div>
        {errorMessageMissing.personalData && (
          <p className="error-message">{errorMessageMissing.personalData}</p>
        )}
      </div>

      {/*_________________________ Experience _________________________*/}
      <div
        ref={experienceDataElementRef}
        className="h-100 p-5 mb-4 bg-body rounded-3"
      >
        <div className="hint-info">
          <H2TitleWithLinkAtom text="Experience" address="/experience" id="experienceLink" />
        </div>
        <div>
          {experiences.map((experience, index) => (
            <div className="single-card-container" key = {index}>
              <ExperienceCardComponent data={experience} />
            </div>
          ))}
        </div>
        {errorMessageMissing.experiences && (
          <p className="error-message">{errorMessageMissing.experiences}</p>
        )}
      </div>

      {/*_________________________ Education __________________________*/}
      <div
        ref={educationDataElementRef}
        className="h-100 p-5 mb-4 bg-body rounded-3"
      >
        <div className="hint-info">
          <H2TitleWithLinkAtom text="Education" address="/education" id="educationLink" />
        </div>
        <div>
          {educations.map((education, index) => (
            <div className="single-card-container" key = {index}>
              <EducationCardComponent data={education} />
            </div>
          ))}
        </div>
        {errorMessageMissing.educations && (
          <p className="error-message">{errorMessageMissing.educations}</p>
        )}
      </div>

      <div ref={skillsDataElementRef} className="skills-container">
        {/*___________________________ Skills ___________________________*/}
        <div className="h-100 p-5 mb-4 bg-body rounded-3 col-skills">
          <div className="hint-info">
            <H2TitleWithLinkAtom
              text="Competences"
              address="/skills/competence"
              id="skillsCompetencesLink"
            />
          </div>
          <div>
            {(skills.length > 0 || streamDependentSkills.length > 0) && (
              <SkillCardComponent
                data={skills}
                streamSkills={streamDependentSkills}
              />
            )}
          </div>
          {errorMessageMissing.skills && (
            <p className="error-message">{errorMessageMissing.skills}</p>
          )}
        </div>

        {/*________________________ Certificates ________________________*/}
        <div className="h-100 p-5 mb-4 bg-body rounded-3">
          <div className="hint-info">
            <H2TitleWithLinkAtom
              text="Certificates"
              address="/skills/certificate"
              id="skillsCertificatesLink"
            />
          </div>
          <div>
            {certificates.length > 0 && (
              <CertificateCardComponent data={certificates} />
            )}
          </div>
          {errorMessageMissing.certificates && (
            <p className="error-message">{errorMessageMissing.certificates}</p>
          )}
        </div>

        {/*_________________________ Languages __________________________*/}
        <div className="h-100 p-5 mb-4 bg-body rounded-3">
          <div className="hint-info">
            <H2TitleWithLinkAtom text="Languages" address="/skills/language" id="skillsLanguagesLink" />
          </div>
          <div>
            {languages.length > 0 && <LanguageCardComponent data={languages} />}
          </div>
          {errorMessageMissing.languages && (
            <p className="error-message">{errorMessageMissing.languages}</p>
          )}
        </div>

        {/*_________________________ Interests __________________________*/}
        <div className="h-100 p-5 mb-4 bg-body rounded-3">
          <div className="hint-info">
            <H2TitleWithLinkAtom text="Interests" address="/skills/interest" id="skillsInterestsLink" />
          </div>
          <div>
            {interests.length > 0 && <InterestCardComponent data={interests} />}
          </div>
          {errorMessageMissing.interests && (
            <p className="error-message">{errorMessageMissing.interests}</p>
          )}
        </div>
      </div>

      {/*__________________________ Submit ____________________________*/}
      <div id="generate-cv-button-container">
        <ButtonAtom
          id="save-cv-button"
          textOnButton="Save"
          onClick={saveCV}
          look="btn btn-primary"
        />

        {/* Dropdown button for Word/PDF */}
        <DropdownButton
          id="generate-cv-button"
          look="btn btn-primary"
          title="Generate CV"
          style={{ marginTop: '10px' }}
        >
          <Dropdown.Item onClick={handleFormatChange("Word")} id="generateWord">
            Word
          </Dropdown.Item>
          <Dropdown.Item onClick={handleFormatChange("PDF")} id="generatePDF">PDF</Dropdown.Item>
        </DropdownButton>
      </div>
    </div>
  );
};

export default SummaryPage;
