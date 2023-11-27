import "../../styles/Card.css";

const InterestCardComponent = (props) => {

  return (
    <div className="skill-card-container">
        <ul>
        
          {props.data.map((interest) => (
            <li className="skills-list-item" key={interest.id}>{interest.interestName}
              <span className="delete-button-small">
                <div className="delete-button-small_stem"></div>
                <div className="delete-button-small_stem right"></div>
              </span>
            </li>
          ))}
        </ul>
    </div>
  )
}

export default InterestCardComponent;
