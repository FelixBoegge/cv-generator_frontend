import "../../styles/Card.css";
import { useDispatch, useSelector } from "react-redux";
import DeleteButtonSmall from "../Atoms/DeleteButtonSmall";
import { deleteSkill } from "../../features/skillSlice";
import { selectStreamDependentSkills } from "../../features/streamSkillSlice";


const SkillCardComponent = (props) => {

  const dispatch = useDispatch();
  const streamSkills = useSelector(selectStreamDependentSkills);

  return (
    <div className="skill-card-container">
        <ul>

          {streamSkills && streamSkills.map((streamSkill, index) => (
            <li className="skill-list-item" key={index}>
              {streamSkill}
            </li>
          ))}   

          {props.data.map((skill) => (
            <li className="skills-list-item" key={skill.id}>
              {skill.competenceName}
              <DeleteButtonSmall
                className="delete-button-small"
                onClick={(event) => {
                  event.preventDefault();
                  dispatch(deleteSkill(skill.id));
                }}
              />
            </li>
          ))}

        </ul>
    </div>
  )
}

export default SkillCardComponent;
