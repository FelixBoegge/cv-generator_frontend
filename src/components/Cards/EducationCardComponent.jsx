import "../../styles/Card.css";
import { useDispatch } from "react-redux";

import DeleteButton from "../Atoms/DeleteButton";
import { deleteEducation } from "../../features/educationSlice";
import EditButton from "../Atoms/EditButton";
import { useNavigate } from "react-router-dom";

const EducationCardComponent = (props) => {

  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleOnClickDelete = (event) => {
    event.preventDefault();

    dispatch(deleteEducation(props.data.id));
  };

  const handleOnClickEdit = (event) => {
    event.preventDefault();
    navigate("/education");
  };

  return (
    <div className="card-container">
      <DeleteButton onClick={handleOnClickDelete} />
      <EditButton onClick={handleOnClickEdit}/>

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