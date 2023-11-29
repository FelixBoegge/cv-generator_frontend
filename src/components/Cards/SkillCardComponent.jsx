import "../../styles/Card.css";
import { useDispatch } from "react-redux";

import DeleteButtonSmall from "../Atoms/DeleteButtonSmall";
import { deleteSkill } from "../../features/skillSlice";


const SkillCardComponent = (props) => {

  const dispatch = useDispatch();

  const handleOnClickDelete = (event) => {
    event.preventDefault();

    dispatch(deleteSkill(props.data.id));
  };


  return (
    <div className="skill-card-container">
        <ul>
        
          {props.data.map((skill) => (
            <li className="skills-list-item" key={skill.id}>{skill.competenceName}
              <DeleteButtonSmall onClick={handleOnClickDelete} />
            </li>
          ))}
        </ul>
    </div>
  )
}

export default SkillCardComponent;
