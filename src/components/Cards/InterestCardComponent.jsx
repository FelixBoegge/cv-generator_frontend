import "../../styles/Card.css";
import { useDispatch } from "react-redux";
import DeleteButtonSmall from "../Atoms/DeleteButtonSmall";
import { deleteInterest } from "../../features/interestSlice";


const InterestCardComponent = (props) => {

  const dispatch = useDispatch();

  return (
    <div className="skill-card-container">
        <ul>
          {props.data.map((interest) => (
            <li className="skills-list-item" key={interest.id}>
              {interest.interestName}
              <DeleteButtonSmall
                className="delete-button-small"
                onClick={(event) => {
                  event.preventDefault();
                  dispatch(deleteInterest(interest.id));
                }}
              />
            </li>
          ))}
        </ul>
    </div>
  )
}

export default InterestCardComponent;
