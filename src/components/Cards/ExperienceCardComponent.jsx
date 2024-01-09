import "../../styles/Card.css";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";

import DeleteButton from "../Atoms/DeleteButton";
import EditButton from "../Atoms/EditButton";

import { deleteExperience } from "../../features/experienceSlice";
import {
  setJobTitle, setCompanyName, setCompanyPlace,
  setEndDate, setStartDate, setPositionsFeatures, setIsOngoing
} from "../../features/experienceDraftSlice";


const ExperienceCardComponent = (props) => {

  const dispatch = useDispatch();
  const navigate = useNavigate();


  // handle delete event
  const handleOnClickDelete = (event) => {
    event.preventDefault();
    dispatch(deleteExperience(props.data.id));
  };


  // handle edit event
  const handleOnClickEdit = (event) => {
    event.preventDefault();

    dispatch(setJobTitle(props.data.jobTitle));
    dispatch(setCompanyName(props.data.companyName));
    dispatch(setCompanyPlace(props.data.companyPlace));
    dispatch(setStartDate(props.data.startDate));

    if (props.data.endDate === "ongoing") {
      dispatch(setIsOngoing());
    } else {
      dispatch(setEndDate(props.data.endDate));
    };
    
    dispatch(setPositionsFeatures(props.data.positionsFeatures));

    dispatch(deleteExperience(props.data.id));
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
  );
};

export default ExperienceCardComponent;