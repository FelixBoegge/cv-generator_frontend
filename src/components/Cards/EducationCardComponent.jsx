import "../../styles/Card.css";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";

import DeleteButton from "../Atoms/DeleteButton";
import EditButton from "../Atoms/EditButton";

import { deleteEducation } from "../../features/educationSlice";
import {
  setDegree, setStudyTitle,
  setUniversityName, setUniversityPlace,
  setStartDate, setEndDate,
  setThesisTitle, setKeyModules, setIsOngoing
} from "../../features/educationDraftSlice";


const EducationCardComponent = (props) => {

  const dispatch = useDispatch();
  const navigate = useNavigate();


  // handle delete event
  const handleOnClickDelete = (event) => {
    event.preventDefault();
    dispatch(deleteEducation(props.data.id));
  };


  // handle edit event
  const handleOnClickEdit = (event) => {
    event.preventDefault();

    dispatch(setDegree(props.data.degree));
    dispatch(setStudyTitle(props.data.studyTitle));
    dispatch(setUniversityName(props.data.universityName));
    dispatch(setUniversityPlace(props.data.universityPlace));
    dispatch(setThesisTitle(props.data.thesisTitle));
    dispatch(setStartDate(props.data.startDate));
    
    if (props.data.endDate === "ongoing") {
      dispatch(setIsOngoing());
    } else {
      dispatch(setEndDate(props.data.endDate));
    };

    dispatch(setKeyModules(props.data.keyModules));

    dispatch(deleteEducation(props.data.id));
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
  );
};

export default EducationCardComponent;