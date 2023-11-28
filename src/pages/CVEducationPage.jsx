import { useSelector } from "react-redux";

import H2TitleAtom from "../components/Atoms/H2TitleAtom";
import CVEducationFormComponent from "../components/Forms/CVEducationFormComponent";
import EducationCardComponent from "../components/Cards/EducationCardComponent";

import { selectEducation } from "../features/educationSlice";

import "../styles/style.css";


const CVEducationPage = () => {

  const educations = useSelector(selectEducation);

  return (
    <div className="container col-xl-10 col-xxl-8 px-4 py-5">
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

        <CVEducationFormComponent />

        <div>
          {educations.map((education) => (
            <div className="single-card-container">
              <EducationCardComponent data={education} />
            </div>
          ))}
        </div>

      </div>
    </div>
  )
}

export default CVEducationPage;