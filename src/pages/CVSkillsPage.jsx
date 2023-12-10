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
import { selectStreamDependentSkills } from "../features/streamSkillSlice";

import LinkButtonAtom from "../components/Atoms/LinkButtonAtom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowLeftLong, faArrowRightLong } from "@fortawesome/free-solid-svg-icons";
import { useEffect, useRef } from "react";
import { useLocation } from "react-router-dom";


const CVSkillsPage = () => {

  const skillElementRef = useRef(null);
  const certificateElementRef = useRef(null);
  const languageElementRef = useRef(null);
  const interestElementRef = useRef(null);

  const location = useLocation();

  const skills = useSelector(selectSkill);
  const certificates = useSelector(selectCertificate);
  const languages = useSelector(selectLanguage);
  const interests = useSelector(selectInterest);

  const streamDependentSkills = useSelector(selectStreamDependentSkills);

  // scroll to top of the page when entering the page
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);


  useEffect(() => {
    const target = location.pathname.split('/').pop();

    switch (target) {

      case 'competence':
        skillElementRef.current?.scrollIntoView({
          behavior: 'smooth',
          block: 'start'
        });
        break;

      case 'certificate':
        certificateElementRef.current?.scrollIntoView({
          behavior: 'smooth',
          block: 'start'
        });
        break;

      case 'language':
      languageElementRef.current?.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
      });
      break;

    case 'interest':
      interestElementRef.current?.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
      });
      break;
    
    default:
      break;
    }
  }, [location.pathname]);

  
  return (
    <div className="container col-xl-10 col-xxl-8 px-4 py-5 skill-container">
      {/*_____________________________________________ Skills ___________________________________________________*/}
      <div className="h-100 p-5 mb-4 bg-body rounded-3 col-skills" ref={skillElementRef}>
        <H2TitleAtom text="Competences" />
        <div>
          <SkillFormComponent />
          {(skills.length > 0 || streamDependentSkills.length > 0) && <SkillCardComponent data={skills} streamSkills={streamDependentSkills} />}
        </div>
      </div>

      {/*_____________________________________________ Certificate ______________________________________________*/}
      <div className="h-100 p-5 mb-4 bg-body rounded-3 col-skills" ref={certificateElementRef}>
        <H2TitleAtom text="Certificates" />
        <div>
          <CertificateFormComponent />
          {certificates.length > 0 && <CertificateCardComponent data={certificates} />}
        </div>
      </div>

      {/*_____________________________________________ Language _________________________________________________*/}
      <div className="h-100 p-5 mb-4 bg-body rounded-3 col-skills" ref={languageElementRef}>
        <H2TitleAtom text="Languages" />
        <div>
          <LanguageFormComponent />
          {languages.length > 0 && <LanguageCardComponent data={languages} />}
        </div>
      </div>

      {/*_____________________________________________ Interest _________________________________________________*/}
      <div className="h-100 p-5 mb-4 bg-body rounded-3 col-skills" ref={interestElementRef}>
        <H2TitleAtom text="Interests & Hobbies" />
        <div>
          <InterestFormComponent />
          {interests.length > 0 && <InterestCardComponent data={interests} />}
        </div>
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
         {/*  <button className="btn btn-primary btn-lg" disabled>Disabled button</button> */}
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
  )
}

export default CVSkillsPage;