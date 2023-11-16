import { useState } from "react";

import "../styles/cards.css";

const EducationCardComponent = (props) => {
  const [education, setEducation] = useState(props.data);

  return (
    <div className="card-container">
      <div className="table">
        <div className="tr">
          <div className="left">{education.degree} {education.studyTitle}</div>
          <div className="center">{education.universityName}, {education.universityPlace}</div>
          <div className="right">{education.startDate} - {education.endDate}</div>
        </div>
      </div>

      <div>
        Final Thesis: {education.thesisTitle}
      </div>

      <ul>
        {education.keyModules.map((module) => (
        <li key={module.id}>
          {module}
        </li>
        ))}
      </ul>
    </div>
  )
}

export default EducationCardComponent;