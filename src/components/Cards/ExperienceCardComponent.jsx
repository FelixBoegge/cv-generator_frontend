import "../../styles/Card.css";
import "../../styles/Button.css";

const ExperienceCardComponent = (props) => {

  return (
    <div className="card-container">
      <span className="delete-button">
        <div className="delete-button_stem"></div>
        <div className="delete-button_stem right"></div>
      </span>
      <div className="table">
        <div className="tr">
          <div className="left">{props.data.jobTitle}</div>
          <div className="center">{props.data.companyName}, {props.data.companyPlace}</div>
          <div className="right">{props.data.startDate} - {props.data.endDate}</div>
        </div>
      </div>
      
      <ul>
        {props.data.positionsFeatures.map((feature) => (
        <li key={feature.id}>
          {feature}
        </li>
        ))}
      </ul>
    </div>
  )
}

export default ExperienceCardComponent;