import { useSelector } from "react-redux";
import { useEffect } from "react";

import CVEducationFormComponent from "../components/Forms/CVEducationFormComponent";
import EducationCardComponent from "../components/Cards/EducationCardComponent";

import { selectEducation } from "../features/educationSlice";

// import "../styles/style.css";
import TitleHintMolecule from "../components/Molecules/TitleHintMolecule";
import PrimaryInputComment from "../components/Atoms/PrimaryInputComment";
import { selectInputRules } from "../features/inputRulesSlice";

/**
 * CVEducationPage Component
 *
 * The CVEducationPage features a form for capturing education information using the CVEducationFormComponent.
 *
 * @component
 * @returns {JSX.Element} - React element
 *
 * @remarks
 * This page includes a form component ({@link CVEducationFormComponent}) to collect details about the user's education.
 * Information about the form is provided to the user using the {@link TitleHintMolecule} component.
 * The education entries are displayed using the {@link EducationCardComponent}.
 */


const CVEducationPage = () => {

  const educations = useSelector(selectEducation);
  const inputRules = useSelector(selectInputRules);

  // scroll to top of the page when entering the page
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);


  return (
    <div className="container col-xl-10 col-xxl-8 px-4 py-5">
      <div className="h-100 p-5 mb-4 bg-body rounded-3">
        <TitleHintMolecule title='Education'
          hint='In the "Education" section, it is mandatory to complete all data. You can add more positions of your education using the button "Add education".'
          additionalHint='* In the "key modul" field, enter the specialization of your field of study. You can also add information about Erasmus, if you have one, by clicking the "Add" button.' />
        <PrimaryInputComment
          min={inputRules.minEducation}
          max={inputRules.maxEducation}
          minSecondary={inputRules.minKeyModule}
          maxSecondary={inputRules.maxKeyModule}
          inputCategory="education"
          inputCategorySecondary="key module"
        />
        <CVEducationFormComponent />

        <div>
          {educations.map((education, index) => (
            <div className="single-card-container" key={index}>
              <EducationCardComponent data={education} />
            </div>
          ))}
        </div>

      </div>
    </div>
  )
}

export default CVEducationPage;
