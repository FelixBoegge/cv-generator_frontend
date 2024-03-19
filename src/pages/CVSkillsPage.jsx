import { useSelector } from "react-redux";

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
import TitleHintMolecule from "../components/Molecules/TitleHintMolecule";
import PrimaryInputComment from "../components/Atoms/PrimaryInputComment";
import { selectInputRules } from "../features/inputRulesSlice";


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

  const inputRules = useSelector(selectInputRules);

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
      <div className="h-100 p-5 mb-4 bg-body rounded-3 col-skills">
        <div className="mb-5" ref={skillElementRef}>
          {/*_____________________________________________ Skills ___________________________________________________*/}
          <TitleHintMolecule title='Competences'
            hint='In the "Skills" section, it is mandatory to fill in at least one skill. Adding more skills you will do by pressing the "Add skill" button.' />
          <PrimaryInputComment min={inputRules.minCompetence} max={inputRules.maxCompetence} inputCategory="competence"/>
          <div>
            <SkillFormComponent />
            {(skills.length > 0 || streamDependentSkills.length > 0) && <SkillCardComponent data={skills} streamSkills={streamDependentSkills} />}
          </div>
        </div>

        {/*_____________________________________________ Certificate ______________________________________________*/}
        <div className="mb-5" ref={certificateElementRef}>
          <TitleHintMolecule title='Certificates'
            hint='In the "Certificates" section, enter the name of the certificate you have. If you want to add more certificates press the "Add certifiacte" button.'
            additionalHint='* If you do not have any certificates leave this section empty.' />
          <PrimaryInputComment min={inputRules.minCertificate} max={inputRules.maxCertificate} inputCategory="certificate"/>
          <div>
            <CertificateFormComponent />
            {certificates.length > 0 && <CertificateCardComponent data={certificates} />}
          </div>
        </div>

        {/*_____________________________________________ Language _________________________________________________*/}
        <div className="mb-5" ref={languageElementRef}>
          <TitleHintMolecule title='Languages'
            hint='In the "Languages" section, enter the name of the language you know. It is mandatory to fill in at least one language. Select the level of language proficiency from the provided list.'
            additionalHint='* You will add more elements using the "Add" button.' />
          <PrimaryInputComment min={inputRules.minLanguage} max={inputRules.maxLanguage} inputCategory="language"/>
          <div>
            <LanguageFormComponent />
            {languages.length > 0 && <LanguageCardComponent data={languages} />}
          </div>
        </div>

        {/*_____________________________________________ Interest _________________________________________________*/}
        <div className="mb-5" ref={interestElementRef}>
          <TitleHintMolecule title='Interests & Hobbies'
            hint='In the "Interests" section, it is mandatory to fill in at least one interest. Adding more interests you will do by pressing the "Add interest" button.' />
          <PrimaryInputComment min={inputRules.minInterest} max={inputRules.maxInterest} inputCategory="interests & hobbie"/>
          <div>
            <InterestFormComponent />
            {interests.length > 0 && <InterestCardComponent data={interests} />}
          </div>
        </div>

        {/*________________________ Submit Experience __________________________________*/}
        <div className="container d-grid gap-2 d-lg-flex px-lg-0 justify-content-lg-between">
          <LinkButtonAtom
            textOnButton="Education"
            iconLeft={<FontAwesomeIcon icon={faArrowLeftLong} />}
            address="/education"
            id="backEducationButton"
          />

          {/*  <button className="btn btn-primary btn-lg" disabled>Disabled button</button> */}

          <LinkButtonAtom
            textOnButton="Summary"
            iconRight={<FontAwesomeIcon icon={faArrowRightLong} />}
            address="/summary"
            id="forwardSummaryButton"
          />
        </div>
      </div>
    </div>
  )
}

export default CVSkillsPage;