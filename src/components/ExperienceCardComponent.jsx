import { useState } from "react";

import "../styles/cards.css";

const ExperienceCardComponent = (props) => {
  const [experience, setExperience] = useState(props.data);

  return (
    <div className="card-container">
      <div className="table">
        <div className="tr">
          <div className="left">{experience.jobTitle}</div>
          <div className="center">{experience.companyName}, {experience.companyPlace}</div>
          <div className="right">{experience.startDate} - {experience.endDate}</div>
        </div>
      </div>
      
      <ul>
        {experience.positionsFeatures.map((feature) => (
        <li key={feature.id}>
          {feature}
        </li>
        ))}
      </ul>
    </div>
  )
}

export default ExperienceCardComponent;