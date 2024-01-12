import H2TitleAtom from "../components/Atoms/H2TitleAtom";
import CVPersonalInfoFormComponent from "../components/Forms/CVPersonalInfoFormComponent";

import { useState, useEffect } from "react";

const CVPersonalInfoPage = () => {

  const [isHintShown, setIsHintShown] = useState(false);


  // scroll to top of the page when entering the page
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);


  return (
    <div className="container col-xl-10 col-xxl-8 px-4 py-5" >
      <div className="h-100 p-5 mb-4 bg-body rounded-3">
        <div className="hint-info">
          <H2TitleAtom text="Personal Information" />
          <div className="green-box"
            onMouseEnter={() => setIsHintShown(true)}
            onMouseLeave={() => setIsHintShown(false)}>
            <span className="white-icon">?</span>
          </div>
          {isHintShown && <div className="green-hint-message">
            <p>
              In the "Personal information" section, it is mandatory to complete all data *. <hr />
              <i>
                * If you choose the "Location: Poland" - only adding a photo is optional for you - all other fields must be completed.
              </i>
            </p>
          </div>}
        </div>


        <CVPersonalInfoFormComponent />
      </div>
      <button onMouseEnter={() => setIsHintShown(true)}
        onMouseLeave={() => setIsHintShown(false)}>hover over me</button>
    </div >
  )
}

export default CVPersonalInfoPage;