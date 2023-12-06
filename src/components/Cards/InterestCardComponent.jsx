import "../../styles/Card.css";
import { useDispatch } from "react-redux";

import DeleteButtonSmall from "../Atoms/DeleteButtonSmall";
import EditButtonSmall from "../Atoms/EditButtonSmall";
import { deleteInterest } from "../../features/interestSlice";
import { useNavigate } from "react-router-dom";


const InterestCardComponent = (props) => {

  const dispatch = useDispatch();
  const navigate = useNavigate();


  return (
    <div className="skill-card-container">
        <ul>
          {props.data.map((interest) => (
            <li className="skills-list-item" key={interest.id}>
              {interest.interestName}
              <DeleteButtonSmall onClick={(event) => {
                event.preventDefault();
                dispatch(deleteInterest(interest.id));
              }} />
              <EditButtonSmall onClick={(event) => {
                event.preventDefault();
                navigate("/skills");
              }} />
            </li>
          ))}
        </ul>
    </div>
  )
}

export default InterestCardComponent;
