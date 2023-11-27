import "../../styles/Card.css";

const LanguageCardComponent = (props) => {

  return (
    <div className="skill-card-container">
        <ul>
        
          {props.data.map((language) => (
            <li className="skills-list-item" key={language.id}>{language.languageType} - {language.languageLevel.toLowerCase()}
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

export default LanguageCardComponent;
