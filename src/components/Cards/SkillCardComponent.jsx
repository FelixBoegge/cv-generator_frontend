import "../../styles/Card.css";
import { useDispatch } from "react-redux";
import DeleteButtonSmall from "../Atoms/DeleteButtonSmall";
import { deleteSkill } from "../../features/skillSlice";


const SkillCardComponent = (props) => {

  const dispatch = useDispatch();

  return (
    <div className="skill-card-container">
        <ul>

          {props.streamSkills && props.streamSkills.map((streamSkill, index) => (
            <li className="skill-list-item" key={index}>
              {streamSkill}
            </li>
          ))}   

          {props.data.map((skill) => (
            <li className="skills-list-item" key={skill.id}>
              {skill.competenceName}
              <DeleteButtonSmall onClick={(event) => {
                event.preventDefault();
                dispatch(deleteSkill(skill.id));
              }} />
            </li>
          ))}

        </ul>
    </div>
  )
}

export default SkillCardComponent;
