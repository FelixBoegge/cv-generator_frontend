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

/**
 * EducationCardComponent
 *
 * The EducationCardComponent represents an individual card displaying education details.
 * It includes buttons for deleting and editing the education entry.
 *
 * @component
 * @param {Object} props - The properties of the component.
 * @param {Object} props.data - The education data to be displayed on the card.
 * @param {string} props.data.degree - The academic degree.
 * @param {string} props.data.studyTitle - The study title.
 * @param {string} props.data.universityName - The name of the university.
 * @param {string} props.data.universityPlace - The location of the university.
 * @param {string} props.data.startDate - The start date of the education.
 * @param {string} props.data.endDate - The end date of the education. Can be "ongoing".
 * @param {string} props.data.thesisTitle - The title of the final thesis.
 * @param {Array} props.data.keyModules - An array of key modules related to the education.
 * @returns {JSX.Element} - React element
 *
 * @remarks
 * This component utilizes the {@link DeleteButton} and {@link EditButton} atoms for the delete and edit functionality.
 * The education details are presented in a card format with a table-like structure.
 * Buttons trigger actions to delete the education entry or edit it, redirecting to the education form.
 * The education details include degree, study title, university name, university place, start and end date.
 * Additionally, it displays the title of the final thesis and a list of key modules associated with the education.
 * The card is styled using the "Card.css" stylesheet.
 */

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
      <DeleteButton onClick={handleOnClickDelete} identifier={"Education" + (props.data.id + 1)} />
      <EditButton onClick={handleOnClickEdit} identifier={"Education" + (props.data.id + 1)} />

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
        {/* Changed module.id to index */}
        {props.data.keyModules.map((module, index) => (
          <li key={index}>
            {module}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default EducationCardComponent;
