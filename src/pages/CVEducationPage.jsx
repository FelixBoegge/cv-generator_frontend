import { useState } from "react";

import H2TitleAtom from "../components/Atoms/H2TitleAtom";
import CVEducationFormComponent from "../components/CVEducationFormComponent";
import EducationCardComponent from "../components/EducationCardComponent";

const CVEducationPage = () => {
  const [educationList, setEducationList] = useState([]);

  const addEducationToList = (newEducation) => {
    setEducationList([...educationList, newEducation]);
  };

  return (
    <div>
      <div className="h-100 p-5 mb-4 bg-body rounded-3">
        <div className="hint-info">
          <H2TitleAtom text="Education" />
          <div className="green-box">
            <span className="white-icon">!</span>
            <div className="hint-message">
              In the "Education" section, it is mandatory to complete all data. <br /> You can add more positions of your education using the button "Add education". <hr />{" "}
              <i>
                In the "key modul" field, enter the specialization of your
                field of study. <br /> You can also add information about Erasmus, if you have one, by clicking the "Add" button.{" "}
              </i>
            </div>
          </div>
        </div>

        {educationList.map((education) => (
          <EducationCardComponent data={education} />
        ))}

        <CVEducationFormComponent callback={addEducationToList} />
      </div>
    </div>
  )
}

export default CVEducationPage;