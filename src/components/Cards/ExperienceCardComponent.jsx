import "../../styles/Card.css";
import { useDispatch } from "react-redux";

import DeleteButton from "../Atoms/DeleteButton";
import { deleteExperience } from "../../features/experienceSlice";
import EditButton from "../Atoms/EditButton";
import { useNavigate } from "react-router-dom";

const ExperienceCardComponent = (props) => {

  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleOnClickDelete = (event) => {
    event.preventDefault();

    dispatch(deleteExperience(props.data.id));
  };

  const handleOnClickEdit = (event) => {
    event.preventDefault();
    navigate("/experience");
  };

  return (
    <div className="card-container">
      <DeleteButton onClick={handleOnClickDelete} />
      <EditButton onClick={handleOnClickEdit} />
      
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