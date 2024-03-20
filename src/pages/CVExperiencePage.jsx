import { useSelector } from "react-redux";
import { useEffect } from "react";

import H2TitleAtom from "../components/Atoms/H2TitleAtom";
import TitleHintMolecule from "../components/Molecules/TitleHintMolecule";
import CVExperienceFormComponent from "../components/Forms/CVExperienceFormComponent";
import ExperienceCardComponent from "../components/Cards/ExperienceCardComponent";

import { selectExperience } from "../features/experienceSlice";
import { useState } from "react";
import PrimaryInputComment from "../components/Atoms/PrimaryInputComment";
import { selectInputRules } from "../features/inputRulesSlice";

/**
 * CVExperiencePage Component
 *
 * The CVExperiencePage features a form for adding and displaying work experience using the CVExperienceFormComponent and ExperienceCardComponent.
 *
 * @component
 * @returns {JSX.Element} - React element
 *
 * @remarks
 * This page includes a form component ({@link CVExperienceFormComponent}) for adding work experience details and a list of experience cards using the {@link ExperienceCardComponent}.
 * Information about the form is provided to the user using the {@link TitleHintMolecule} component.
 *
 */

const CVExperiencePage = () => {
  const experiences = useSelector(selectExperience);
  const inputRules = useSelector(selectInputRules);

  // scroll to top of the page when entering the page
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="container col-xl-10 col-xxl-8 px-4 py-5">
      <div className="h-100 p-5 mb-4 bg-body rounded-3">
        <TitleHintMolecule title="Experience"
          hint='In the "Experience" section, it is mandatory to complete all data. You can add more positions of your experience using the button "Add experience".'
          additionalHint='* In the "key skill" field, enter what responsibilities you had for the position. By clicking the "Add" button, you will add more items describing your work experience.' />
        <PrimaryInputComment
          min={inputRules.minExperience}
          max={inputRules.maxExperience} 
          minSecondary={inputRules.minPositionFeature}
          maxSecondary={inputRules.maxPositionFeature}
          inputCategory="experience"
          inputCategorySecondary="position feature"
        />
        <CVExperienceFormComponent />

        <div>
          {experiences.map((experience) => (
            <div key={experience.id} className="single-card-container">
              <ExperienceCardComponent data={experience} />
            </div>
          ))}
        </div>
      </div>
    </div >
  )
}

export default CVExperiencePage;
