import { useSelector } from "react-redux";

import H2TitleAtom from "../components/Atoms/H2TitleAtom";
import SkillFormComponent from "../components/SkillFormComponent";
import CertificateFormComponent from "../components/CertificateFormComponent";
import LanguageFormComponent from "../components/LanguageFormComponent";
import InterestFormComponent from "../components/InterestFormComponent";

import { selectSkill } from "../features/skillSlice";
import { selectCertificate } from "../features/certificateSlice";
import { selectLanguage } from "../features/languageSlice";
import { selectInterest } from "../features/interestSlice";


const CVSkillsPage = () => {

  const skills = useSelector(selectSkill);
  const certificates = useSelector(selectCertificate);
  const languages = useSelector(selectLanguage);
  const interests = useSelector(selectInterest);


  return (
    <div>
      {/*_____________________________________________ Skills ___________________________________________________*/}
      <div className="h-100 p-5 mb-4 bg-body rounded-3">
          <div className="hint-info">
            <H2TitleAtom text="Skills" />
            <div className="green-box">
              <span className="white-icon">!</span>
              <div className="hint-message">
                In the "Skills" section, it is mandatory to fill in at least one
                skill. <br /> Adding more skills you will do by pressing the "Add
                skill" button.
              </div>
            </div>
          </div>

          <ul>
            {skills.map((skill) => (
              <li key={skill.id}>{skill.competenceName}</li>
            ))}
          </ul>
          <SkillFormComponent />
        </div>

        {/*_____________________________________________ Certificate ______________________________________________*/}
        <div className="h-100 p-5 mb-4 bg-body rounded-3">
          <div className="hint-info">
            <H2TitleAtom text="Certificates" />
            <div className="green-box">
              <span className="white-icon">!</span>
              <div className="hint-message">
                In the "Certificates" section, enter the name of the certificate
                you have. <br /> If you want to add more certificates press the "Add certifiacte" button.
                <hr />
                <i>
                  If you do not have any certificates leave this section empty.
                </i>
              </div>
            </div>
          </div>
          <ul>
            {certificates.map((certificate) => (
              <li key={certificate.id}>{certificate.certificateName}</li>
            ))}
            </ul>
          <CertificateFormComponent />
        </div>

        {/*_____________________________________________ Language _________________________________________________*/}
        <div className="h-100 p-5 mb-4 bg-body rounded-3">
          <div className="hint-info">
            <H2TitleAtom text="Languages" />
            <div className="green-box">
              <span className="white-icon">!</span>
              <div className="hint-message">
                In the "Languages" section, enter the name of the language you
                know. <br /> It is mandatory to fill in at least one language. <br /> Select the level of language proficiency from the provided list.
                <hr />
                <i>
                  You will add more elements using the "Add Language" button.
                </i>
              </div>
            </div>
          </div>
          <ul>
            {languages.map((language) => (
              <li key={language.id}>
                {language.languageType} - {language.languageLevel.toLowerCase()}
              </li>
            ))}
          </ul>
          <LanguageFormComponent />
        </div>

        {/*_____________________________________________ Interest _________________________________________________*/}
        <div className="h-100 p-5 mb-4 bg-body rounded-3">
          <div className="hint-info">
            <H2TitleAtom text="Interests" />
            <div className="green-box">
              <span className="white-icon">!</span>
              <div className="hint-message">
                In the "Interests" section, it is mandatory to fill in at least
                one interest. <br /> Adding more interests you will do by pressing the
                "Add interest" button.
              </div>
            </div>
          </div>
          <ul>
            {interests.map((interest) => (
              <li key={interest.id}>{interest.interestName}</li>
            ))}
          </ul>
          <InterestFormComponent />
        </div>
    </div>
  )
}

export default CVSkillsPage;