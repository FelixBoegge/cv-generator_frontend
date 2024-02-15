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

/**
 * ExperienceCardComponent Component
 *
 * The ExperienceCardComponent is a card component used to display details of an individual work experience.
 * It includes information such as job title, company name, location, start and end dates, and position features.
 * The component provides options to delete the experience or edit its details.
 *
 * @component
 * @param {Object} props - The properties of the component.
 * @param {Object} props.data - The data representing the work experience to be displayed on the card.
 * @param {string} props.data.jobTitle - The job title associated with the work experience.
 * @param {string} props.data.companyName - The name of the company where the work experience took place.
 * @param {string} props.data.companyPlace - The location (place) of the company.
 * @param {string} props.data.startDate - The start date of the work experience.
 * @param {string} props.data.endDate - The end date of the work experience (or "ongoing" if applicable).
 * @param {Array} props.data.positionsFeatures - An array of position features or key responsibilities during the experience.
 * @returns {JSX.Element} - React element
 *
 * @remarks
 * The ExperienceCardComponent is used in scenarios where a user's work experiences need to be displayed:
 * - {@link CVExperiencePage}
 * - {@link SummaryPage}
 *
 * It provides options for deleting the experience or editing its details. The card includes details such as
 * job title, company name, location, and duration. Additionally, a list of position features is displayed.
 *
 * @see [DeleteButton]{@link DeleteButton}
 * @see [EditButton]{@link EditButton}
 */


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
      <DeleteButton onClick={handleOnClickDelete} identifier={"Experience" + (props.data.id + 1)} />
      <EditButton onClick={handleOnClickEdit} identifier={"Experience" + (props.data.id + 1)} />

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