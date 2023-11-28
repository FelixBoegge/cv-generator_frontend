import { useSelector } from "react-redux";
import { useNavigate } from "react-router";
import axios from "axios";

import H2TitleAtom from "../components/Atoms/H2TitleAtom";
import ButtonAtom from "../components/Atoms/ButtonAtom";

import PersonalInfoCardComponent from "../components/Cards/PersonalInfoCardComponent";
import ExperienceCardComponent from "../components/Cards/ExperienceCardComponent";
import EducationCardComponent from "../components/Cards/EducationCardComponent";
import SkillCardComponent from "../components/Cards/SkillCardComponent";
import CertificateCardComponent from "../components/Cards/CertificateCardComponent";
import LanguageCardComponent from "../components/Cards/LanguageCardComponent";
import InterestCardComponent from "../components/Cards/InterestCardComponent";

import { selectFirstName, selectLastName, selectLocation, selectPicture, selectStream } from "../features/personalInfoSlice";
import { selectExperience } from "../features/experienceSlice";
import { selectEducation } from "../features/educationSlice";
import { selectSkill } from "../features/skillSlice";
import { selectCertificate } from "../features/certificateSlice";
import { selectLanguage } from "../features/languageSlice";
import { selectInterest } from "../features/interestSlice";


const SummaryPage = () => {
  const apiPath = "http://localhost:8088/api/v1/cv-template";
  const navigate = useNavigate();
  
  const firstName = useSelector(selectFirstName);
  const lastName = useSelector(selectLastName);
  const location = useSelector(selectLocation);
  const stream = useSelector(selectStream);
  const profilePicture = useSelector(selectPicture);

  const experiences = useSelector(selectExperience);
  const educations = useSelector(selectEducation);
  const skills = useSelector(selectSkill);
  const certificates = useSelector(selectCertificate);
  const languages = useSelector(selectLanguage);
  const interests = useSelector(selectInterest);

  const submitCV = (event) => {
    event.preventDefault();

    console.log(skills);
    console.log(certificates);
    console.log(languages);
    console.log(interests);

    let CVData = {
      firstName: firstName,
      lastName: lastName,
      location: location,
      stream: stream,
      profilePicture: null,
      experience: experiences,
      education: educations,
      competence: skills,
      certifcate: certificates,
      language: languages,
      interest: interests 
    };

    axios
      .post(
        apiPath,
        JSON.stringify(CVData),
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

  return (
    <div>
      {/*____________________ Personal Information ____________________*/}
      <div className="h-100 p-5 mb-4 bg-body rounded-3">
        <div className="hint-info">
          <H2TitleAtom text="Personal Information" />
        </div>
        <div>
          <PersonalInfoCardComponent />
        </div>
      </div>

      {/*_________________________ Experience _________________________*/}
      <div className="h-100 p-5 mb-4 bg-body rounded-3">
        <div className="hint-info">
          <H2TitleAtom text="Experience" />
        </div>
        <div>
          {experiences.map((experience) => (
            <div className="single-card-container">
              <ExperienceCardComponent data={experience} />
            </div>
          ))}
        </div>
      </div>

      {/*_________________________ Education __________________________*/}
      <div className="h-100 p-5 mb-4 bg-body rounded-3">
        <div className="hint-info">
          <H2TitleAtom text="Education" />
        </div>
        <div>
          {educations.map((education) => (
            <div className="single-card-container">
              <EducationCardComponent data={education} />
            </div>
          ))}
        </div>
      </div>

      {/*___________________________ Skills ___________________________*/}
      <div className="h-100 p-5 mb-4 bg-body rounded-3">
        <div className="hint-info">
          <H2TitleAtom text="Skills" />
        </div>
        <div>
          {skills.length > 0 && <SkillCardComponent data={skills} />}
        </div>
      </div>

      {/*________________________ Certificates ________________________*/}
      <div className="h-100 p-5 mb-4 bg-body rounded-3">
        <div className="hint-info">
          <H2TitleAtom text="Certificates" />
        </div>
        <div>
          {certificates.length > 0 && <CertificateCardComponent data={certificates} />}
        </div>
      </div>

      {/*_________________________ Languages __________________________*/}
      <div className="h-100 p-5 mb-4 bg-body rounded-3">
        <div className="hint-info">
          <H2TitleAtom text="Languages" />
        </div>
        <div>
          {languages.length > 0 && <LanguageCardComponent data={languages} />}
        </div>
      </div>

      {/*_________________________ Interests __________________________*/}
      <div className="h-100 p-5 mb-4 bg-body rounded-3">
        <div className="hint-info">
          <H2TitleAtom text="Interests" />
        </div>
        <div>
          {interests.length > 0 && <InterestCardComponent data={interests} />}
        </div>
      </div>

      {/*__________________________ Submit ____________________________*/}
      <div>
        <ButtonAtom textOnButton="Generate CV" onClick={submitCV} look="btn btn-primary" />
      </div>
      

    </div>
  )
}

export default SummaryPage;