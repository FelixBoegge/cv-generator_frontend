import "../../styles/Card.css";

const SkillCardComponent = (props) => {

  return (
    <div className="skill-card-container">
        <ul>
        
          {props.data.map((skill) => (
            <li className="skills-list-item" key={skill.id}>{skill.competenceName}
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

export default SkillCardComponent;
