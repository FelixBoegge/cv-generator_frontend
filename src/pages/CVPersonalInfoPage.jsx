import CVPersonalInfoFormComponent from "../components/Forms/CVPersonalInfoFormComponent";

import { useEffect } from "react";
import TitleHintMolecule from "../components/Molecules/TitleHintMolecule";

/**
 * CVPersonalInfoPage Component
 *
 * The CVPersonalInfoPage features capturing personal information of the trainee using the CVPersonalInfoFormComponent.
 *
 * @component
 * @returns {JSX.Element} - React element
 *
 * @remarks
 * This page includes a form component ({@link CVPersonalInfoFormComponent}) to collect essential personal information of the trainee.
 * - Information about the form is provided to the user using the {@link TitleHintMolecule} component.
 */

const CVPersonalInfoPage = () => {

  // scroll to top of the page when entering the page
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);


  return (
    <div className="container col-xl-10 col-xxl-8 px-4 py-5" >
      <div className="h-100 p-5 mb-4 bg-body rounded-3">
        <TitleHintMolecule title="Personal Information"
          hint='In the "Personal information" section, it is mandatory to complete all data *.'
          additionalHint='* If you choose the "Location: Poland" - only adding a photo is optional for you - all other fields must be completed.' />

        <CVPersonalInfoFormComponent />
      </div>
    </div >
  )
}

export default CVPersonalInfoPage;
