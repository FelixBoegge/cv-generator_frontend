import "../../styles/Card.css";
import { useDispatch } from "react-redux";
import DeleteButtonSmall from "../Atoms/DeleteButtonSmall";
import { deleteInterest } from "../../features/interestSlice";

/**
 * InterestCardComponent Component
 *
 * The InterestCardComponent is a card component used to display a list of user interests.
 * It allows users to view their interests and provides an option to delete each interest individually.
 *
 * @component
 * @param {Object} props - The properties of the component.
 * @param {Array} props.data - An array representing the interests to be displayed on the card.
 * @param {number} props.data.id - The unique identifier for each interest.
 * @param {string} props.data.interestName - The name or description of the interest.
 * @returns {JSX.Element} - React element
 *
 * @remarks
 * The InterestCardComponent is used in scenarios where a user's interests need to be displayed.
 * - Used in: {@link CVSkillPage}
 * - Used in: {@link SummaryPage}
 *
 * It renders a list of interests, each accompanied by a small delete button for removing the interest.
 *
 * @see {@link DeleteButtonSmall}
 */

const InterestCardComponent = (props) => {

  const dispatch = useDispatch();

  return (
    <div className="skill-card-container">
      <ul>
        {props.data.map((interest) => (
          <li className="skills-list-item" key={interest.id}>
            {interest.interestName}
            <DeleteButtonSmall
              identifier={"Interest" + interest.id}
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
