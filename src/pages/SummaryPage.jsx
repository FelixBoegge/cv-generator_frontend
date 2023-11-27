import { useSelector } from "react-redux";

import H2TitleAtom from "../components/Atoms/H2TitleAtom";
import ExperienceCardComponent from "../components/Cards/ExperienceCardComponent";
import EducationCardComponent from "../components/Cards/EducationCardComponent";
import SkillCardComponent from "../components/Cards/SkillCardComponent";
import CertificateCardComponent from "../components/Cards/CertificateCardComponent";
import LanguageCardComponent from "../components/Cards/LanguageCardComponent";
import InterestCardComponent from "../components/Cards/InterestCardComponent";

import { selectExperience } from "../features/experienceSlice";
import { selectEducation } from "../features/educationSlice";
import { selectSkill } from "../features/skillSlice";
import { selectCertificate } from "../features/certificateSlice";
import { selectLanguage } from "../features/languageSlice";
import { selectInterest } from "../features/interestSlice";

const SummaryPage = () => {
  
  //const personalInfos = useSelector(selec);
  const experiences = useSelector(selectExperience);
  const educations = useSelector(selectEducation);
  const skills = useSelector(selectSkill);
  const certificates = useSelector(selectCertificate);
  const languages = useSelector(selectLanguage);
  const interests = useSelector(selectInterest);

  return (
    <div>
      {/*____________________ Personal Information ____________________*/}
      <div className="h-100 p-5 mb-4 bg-body rounded-3">
        <div className="hint-info">
          <H2TitleAtom text="Personal Information" />
        </div>
        <div>
          {experiences.map((experience) => (
            <div className="single-card-container">
              
            </div>
          ))}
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

    </div>
  )
}

export default SummaryPage;