import { useState, useRef, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router";
import DropdownButton from "react-bootstrap/DropdownButton";
import Dropdown from "react-bootstrap/Dropdown";

import axios from "axios";

import H2TitleWithLinkAtom from "../components/Atoms/H2TitleWithLinkAtom";
import ButtonAtom from "../components/Atoms/ButtonAtom";
import "../styles/style.css";

import PersonalInfoCardComponent from "../components/Cards/PersonalInfoCardComponent";
import ExperienceCardComponent from "../components/Cards/ExperienceCardComponent";
import EducationCardComponent from "../components/Cards/EducationCardComponent";
import SkillCardComponent from "../components/Cards/SkillCardComponent";
import CertificateCardComponent from "../components/Cards/CertificateCardComponent";
import LanguageCardComponent from "../components/Cards/LanguageCardComponent";
import InterestCardComponent from "../components/Cards/InterestCardComponent";

import {
  selectFirstName,
  selectLastName,
  selectLocation,
  selectProfilePicture,
  selectStream,
} from "../features/personalInfoSlice";
import { selectExperience } from "../features/experienceSlice";
import { selectEducation } from "../features/educationSlice";
import { selectSkill } from "../features/skillSlice";
import { selectCertificate } from "../features/certificateSlice";
import { selectLanguage } from "../features/languageSlice";
import { selectInterest } from "../features/interestSlice";
import { selectStreamDependentSkills } from "../features/streamSkillSlice";

import {
  setFirsName,
  setLastName,
  setLocation,
  setProfilePicture,
  setStream,
} from "../features/personalInfoSlice";
import { setExperience } from "../features/experienceSlice";
import { setEducation } from "../features/educationSlice";
import { setSkill } from "../features/skillSlice";
import { setCertificate } from "../features/certificateSlice";
import { setLanguage } from "../features/languageSlice";
import { setInterest } from "../features/interestSlice";
import { clearExperienceDraft } from "../features/experienceDraftSlice";
import { clearEducationDraft } from "../features/educationDraftSlice";
import { setStreamDependentSkills } from "../features/streamSkillSlice";
import {
  selectMinCertificate,
  selectMinCompetence,
  selectMinEducation,
  selectMinExperience,
  selectMinInterest,
  selectMinLanguage,
} from "../features/minMaxNumberInputSlice";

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
  const apiPath = "http://localhost:8088/api/v1/cv-template";
  const navigate = useNavigate();
  const dispatch = useDispatch();

  // State to track the dropdown visibility
  const [dropdownVisible, setDropdownVisible] = useState(false);
  const [selectedFormat, setSelectedFormat] = useState("Word");

  const handleFormatChange = (format) => {
    return (event) => {
      event.preventDefault();
      setSelectedFormat(format);
      setDropdownVisible(false); // Hide the dropdown after selection

      // Pass the selected format to the submitCV function
      submitCV(event, format);
    };
  };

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

  // fetch data from store
  const user = { firstName: "Felix", lastName: "Bögge", email: "fb@gmail.com", password: "password", role: "ROLE_ADMIN" };
  const firstName = useSelector(selectFirstName);
  const lastName = useSelector(selectLastName);
  const location = useSelector(selectLocation);
  const stream = useSelector(selectStream);
  const profilePictureBase64 = useSelector(selectProfilePicture);

  const experiences = useSelector(selectExperience);
  const educations = useSelector(selectEducation);
  const skills = useSelector(selectSkill);
  const certificates = useSelector(selectCertificate);
  const languages = useSelector(selectLanguage);
  const interests = useSelector(selectInterest);

  const streamDependentSkills = useSelector(selectStreamDependentSkills);

  // min number of inputs
  const minNumberExperiences = useSelector(selectMinExperience);
  const minNumberEducations = useSelector(selectMinEducation);
  const minNumberCompetences = useSelector(selectMinCompetence);
  const minNumberCertifcates = useSelector(selectMinCertificate);
  const minNumberLanguages = useSelector(selectMinLanguage);
  const minNumberInterests = useSelector(selectMinInterest);

  const experiencesWithouIDs = [];
  const educationsWithouIDs = [];
  const skillsWithouIDs = [];
  const certificatesWithouIDs = [];
  const languagesWithouIDs = [];
  const interestsWithouIDs = [];
  const profilePictureBase64WithouIDs = (profilePictureBase64 ? { base64: profilePictureBase64.base64, type: profilePictureBase64.type } : null);

  // remove IDs from all experiences
  useSelector(selectExperience).forEach((element) => {
    const experienceTmp = {
      jobTitle: element.jobTitle,
      companyName: element.companyName,
      companyPlace: element.companyPlace,
      startDate: element.startDate,
      endDate: element.endDate,
      positionsFeatures: element.positionsFeatures,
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

  // scroll to top of the page when entering the page
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  // on click 'generate CV'
  const submitCV = (event, format) => {
    event.preventDefault();

    // adding up skills given by the stream and the submitted skills
    const streamSkills = streamDependentSkills.map((skill) => ({
      competenceName: skill
    }));

    // request body
    let CVData = {
      firstName: firstName,
      lastName: lastName,
      location: location,
      stream: stream,
      profilePicture: profilePictureBase64WithouIDs,
      experience: experiencesWithouIDs,
      education: educationsWithouIDs,
      competence: skillsWithouIDs,
      certificate: certificatesWithouIDs,
      language: languagesWithouIDs,
      interest: interestsWithouIDs,
    };

    // set error messages, if data is not provided
    setErrorMessageMissing((prevErrorMessageMissing) => ({
      ...prevErrorMessageMissing,
      personalData:
        firstName === "" || lastName === "" || location === "" || stream === ""
          ? "Please provide your personal data."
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

    if (
      personalDataElementRef &&
      (firstName === "" ||
        lastName === "" ||
        location === "" ||
        stream === "" ||
        (profilePictureBase64WithouIDs === null && location === "GERMANY"))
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

    // make post request to backend, if all neccessary data is provided
    if (
      firstName !== "" &&
      lastName !== "" &&
      location !== "" &&
      stream !== "" &&
      (profilePictureBase64WithouIDs || (profilePictureBase64WithouIDs === null && location !== "GERMANY")) &&
      experiences.length >= minNumberExperiences &&
      educations.length >= minNumberEducations &&
      skills.length >= minNumberCompetences &&
      certificates.length >= minNumberCertifcates &&
      languages.length >= minNumberLanguages &&
      interests.length >= minNumberInterests
    ) {
      // clear form
      dispatch(clearExperienceDraft());
      dispatch(clearEducationDraft());
      dispatch(setStreamDependentSkills([]));
      dispatch(setFirsName(""));
      dispatch(setLastName(""));
      dispatch(setLocation(""));
      dispatch(setStream(""));
      dispatch(setProfilePicture(null));
      dispatch(setExperience([]));
      dispatch(setEducation([]));
      dispatch(setSkill([]));
      dispatch(setCertificate([]));
      dispatch(setLanguage([]));
      dispatch(setInterest([]));

      axios
        .post(apiPath, JSON.stringify(CVData), {
          headers: {
            "Content-Type": "application/json",
          },
          params: { format },
          responseType: "blob",
        })
        .then((response) => {
          const blob = new Blob([response.data]);
          const link = document.createElement("a");
          link.href = window.URL.createObjectURL(blob);

          if (format === "Word") {
            link.download = `CV_${firstName}_${lastName}_${stream.toLowerCase()}_${location.toLowerCase()}.docx`;
          } else if (format === "PDF") {
            link.download = `CV_${firstName}_${lastName}_${stream.toLowerCase()}_${location.toLowerCase()}.pdf`;
          }

          link.click();
          navigate("/");
        })
        .catch((error) => {
          console.error("Error generating file", error);
        });
    }
  };

  const saveCV = (event) => {
    event.preventDefault();
    const CVData = {
      user,
      firstName,
      lastName,
      location,
      stream,
      profilePicture: profilePictureBase64WithouIDs,
      experience: experiencesWithouIDs,
      education: educationsWithouIDs,
      competence: skillsWithouIDs,
      certificate: certificatesWithouIDs,
      language: languagesWithouIDs,
      interest: interestsWithouIDs,
    };

    axios
      .post(apiPath, JSON.stringify(CVData), {
        headers: {
          "Content-Type": "application/json",
        },
        responseType: "blob",
      })
      .then((response) => {
        console.log("CV saved successfully");
        navigate("/");
      })
      .catch((error) => {
        console.error("CV could not be saved to the database", error);
      });
  };

  return (
    <div className="container col-xl-10 col-xxl-8 px-4 py-5 skill-container">
      <div className="h-100 p-5 mb-4 bg-body rounded-3 col-skills">
        {/*____________________ Personal Information ____________________*/}
        <div
          ref={personalDataElementRef}
          className="mb-5"
        >
          <div className="hint-info">
            <H2TitleWithLinkAtom
              text="Personal Information"
              address="/personal-info"
              id="personalInfoLink"
            />
          </div>
          <div>
            {firstName !== "" && (
              <PersonalInfoCardComponent />
            )}
          </div>
          {errorMessageMissing.personalData && (
            <p className="error-message">{errorMessageMissing.personalData}</p>
          )}
        </div>

        {/*_________________________ Experience _________________________*/}
        <div
          ref={experienceDataElementRef}
          className="mb-5"
        >
          <div className="hint-info">
            <H2TitleWithLinkAtom text="Experience" address="/experience" id="experienceLink" />
          </div>
          <div>
            {experiences.map((experience) => (
              <div className="single-card-container">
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
          className="mb-5"
        >
          <div className="hint-info">
            <H2TitleWithLinkAtom text="Education" address="/education" id="educationLink" />
          </div>
          <div>
            {educations.map((education) => (
              <div className="single-card-container">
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
        <div className="d-grid gap-2 " id="generate-cv-button-container">
          <ButtonAtom
            id="save-cv-button"
            textOnButton="Save"
            onClick={saveCV}
            look="btn btn-primary col-8 m-auto"
          />

          {/* Dropdown button for Word/PDF */}
          <DropdownButton
            id="generate-cv-button"
            title="Generate CV"
          >
            <Dropdown.Item onClick={handleFormatChange("Word")} id="generateWord">
              Word
            </Dropdown.Item>
            <Dropdown.Item onClick={handleFormatChange("PDF")} id="generatePDF">PDF</Dropdown.Item>
          </DropdownButton>
        </div>
      </div>
    </div>
  );
};

export default SummaryPage;
