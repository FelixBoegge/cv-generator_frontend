import "../../styles/Card.css";
import { useDispatch } from "react-redux";

import DeleteButtonSmall from "../Atoms/DeleteButtonSmall";
import EditButtonSmall from "../Atoms/EditButtonSmall";
import { deleteSkill } from "../../features/skillSlice";
import { useNavigate } from "react-router-dom";


const SkillCardComponent = (props) => {

  const dispatch = useDispatch();
  const navigate = useNavigate();

  return (
    <div className="skill-card-container">
        <ul>      
          {props.data.map((skill) => (
            <li className="skills-list-item" key={skill.id}>
              {skill.competenceName}
              <DeleteButtonSmall onClick={(event) => {
                event.preventDefault();
                dispatch(deleteSkill(skill.id));
              }} />
              <EditButtonSmall onClick={(event) => {
                event.preventDefault();
                navigate("/skills")
              }} />
            </li>
          ))}
        </ul>
    </div>
  )
}

export default SkillCardComponent;
