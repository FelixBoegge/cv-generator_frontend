import { useSelector } from "react-redux";

import H2TitleAtom from "../components/Atoms/H2TitleAtom";
import SkillFormComponent from "../components/Forms/SkillFormComponent";
import CertificateFormComponent from "../components/Forms/CertificateFormComponent";
import LanguageFormComponent from "../components/Forms/LanguageFormComponent";
import InterestFormComponent from "../components/Forms/InterestFormComponent";
import SkillCardComponent from "../components/Cards/SkillCardComponent";
import CertificateCardComponent from "../components/Cards/CertificateCardComponent";
import LanguageCardComponent from "../components/Cards/LanguageCardComponent";
import InterestCardComponent from "../components/Cards/InterestCardComponent";

import { selectSkill } from "../features/skillSlice";
import { selectCertificate } from "../features/certificateSlice";
import { selectLanguage } from "../features/languageSlice";
import { selectInterest } from "../features/interestSlice";

import LinkButtonAtom from "../components/Atoms/LinkButtonAtom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowLeftLong, faArrowRightLong } from "@fortawesome/free-solid-svg-icons";
import ButtonAtom from "../components/Atoms/ButtonAtom";

const CVSkillsPage = () => {

  const skills = useSelector(selectSkill);
  const certificates = useSelector(selectCertificate);
  const languages = useSelector(selectLanguage);
  const interests = useSelector(selectInterest);


  return (
    <div className="container col-xl-10 col-xxl-8 px-4 py-5">
      {/*_____________________________________________ Skills ___________________________________________________*/}
      <div className="h-100 p-5 mb-4 bg-body rounded-3">
        <div>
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

          <SkillFormComponent />

          {skills.length > 0 && <SkillCardComponent data={skills} />}

        </div>


        {/*_____________________________________________ Certificate ______________________________________________*/}
        <div>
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

          <CertificateFormComponent />

          {certificates.length > 0 && <CertificateCardComponent data={certificates} />}
        </div>

        {/*_____________________________________________ Language _________________________________________________*/}
        <div>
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

          <LanguageFormComponent />

          {languages.length > 0 && <LanguageCardComponent data={languages} />}
        </div>

        {/*_____________________________________________ Interest _________________________________________________*/}
        <div>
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

          <InterestFormComponent />

          {interests.length > 0 && <InterestCardComponent data={interests} />}
        </div>

        {/*________________________ Submit Experience __________________________________*/}
        <div className="row align-items-center text-center">
          <div className="col-auto ">
            <LinkButtonAtom
              textOnButton="Education"
              iconLeft={<FontAwesomeIcon icon={faArrowLeftLong} />}
              address="/education"
            />
          </div>

          <div className="col" >
            <button className="btn btn-primary btn-lg" disabled>Disabled button</button>
          </div>

          <div className="col-auto">
            <LinkButtonAtom
              textOnButton="Summary"
              iconRight={<FontAwesomeIcon icon={faArrowRightLong} />}
              address="/summary"
            />
          </div>
        </div>
      </div>
    </div>
  )
}

export default CVSkillsPage;