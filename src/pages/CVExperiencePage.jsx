import { useSelector } from "react-redux";
import { useEffect } from "react";

import H2TitleAtom from "../components/Atoms/H2TitleAtom";
import CVExperienceFormComponent from "../components/Forms/CVExperienceFormComponent";
import ExperienceCardComponent from "../components/Cards/ExperienceCardComponent";

import { selectExperience } from "../features/experienceSlice";
import { useState } from "react";


const CVExperiencePage = () => {

  const experiences = useSelector(selectExperience);
  const [isHintShown, setIsHintShown] = useState(false);

  // scroll to top of the page when entering the page
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  /* // sort experiences by startDate descending
  function compareByStartDate (a, b) {
    const [monthA, yearA] = a.startDate.split("/");
    const {monthB, yearB} = b.startDate.split("/");
    const dateA = new Date(Number(yearA), Number(monthA) -1);
    const dateB = new Date(Number(yearB), Number(monthB) -1);
    return dateA - dateB;
  };
  experiences.sort(compareByStartDate); */


  return (
    <div className="container col-xl-10 col-xxl-8 px-4 py-5">
      <div className="h-100 p-5 mb-4 bg-body rounded-3">
        <div className="hint-info">
          <H2TitleAtom text="Experience" />
          <div className="green-box"
            onMouseEnter={() => setIsHintShown(true)}
            onMouseLeave={() => setIsHintShown(false)}>
            <span className="white-icon">?</span>
          </div>
          {isHintShown && <div className="green-hint-message">
            <p>
              In the "Experience" section, it is mandatory to complete all data. You can add more positions of your experience using the button "Add experience".
              <hr />
              <i>
                * In the "key skill" field, enter what responsibilities you had for the position. By clicking the "Add" button, you will add more items describing your work experience.
              </i>
            </p>
          </div>}
        </div>

        <CVExperienceFormComponent />

        <div>
          {experiences.map((experience) => (
            <div key={experience.id} className="single-card-container">
              <ExperienceCardComponent data={experience} />
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default CVExperiencePage;