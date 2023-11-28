import { useSelector } from "react-redux";

import H2TitleAtom from "../components/Atoms/H2TitleAtom";
import CVExperienceFormComponent from "../components/Forms/CVExperienceFormComponent";
import ExperienceCardComponent from "../components/Cards/ExperienceCardComponent";

import { selectExperience } from "../features/experienceSlice";


const CVExperiencePage = () => {

  const experiences = useSelector(selectExperience);

  return (
    <div className="container col-xl-10 col-xxl-8 px-4 py-5">
      <div className="h-100 p-5 mb-4 bg-body rounded-3">
        <div className="hint-info">
          <H2TitleAtom text="Experience" />
          <div className="green-box">
            <span className="white-icon">!</span>
            <div className="hint-message">
              In the "Experience" section, it is mandatory to complete all
              data. <br /> You can add more positions of your experience using the
              button "Add experience". <hr />
              <i>
                In the "key skill" field, enter what responsibilities you had
                for the position. <br /> By clicking the "Add" button, you will add
                more items describing your work experience.
              </i>
            </div>
          </div>
        </div>

        <CVExperienceFormComponent />

        <div>
          {experiences.map((experience) => (
            <div className="single-card-container">
              <ExperienceCardComponent data={experience} />
            </div>
          ))}
        </div>

      </div>
    </div>
  )
}

export default CVExperiencePage;