import "../../styles/Card.css";
import "../../styles/Button.css";

const EducationCardComponent = (props) => {

  return (
    <div className="card-container">
      <span className="delete-button">
        <div className="delete-button_stem"></div>
        <div className="delete-button_stem right"></div>
      </span>
      <div className="table">
        <div className="tr">
          <div className="left">{props.data.degree} {props.data.studyTitle}</div>
          <div className="center">{props.data.universityName}, {props.data.universityPlace}</div>
          <div className="right">{props.data.startDate} - {props.data.endDate}</div>
        </div>
      </div>

      <div>
        Final Thesis: {props.data.thesisTitle}
      </div>

      <ul>
        {props.data.keyModules.map((module) => (
        <li key={module.id}>
          {module}
        </li>
        ))}
      </ul>
    </div>
  )
}

export default EducationCardComponent;