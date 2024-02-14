import "../../styles/Card.css";
import { useDispatch, useSelector } from "react-redux";
import DeleteButtonSmall from "../Atoms/DeleteButtonSmall";
import { deleteSkill } from "../../features/skillSlice";
import { selectStreamDependentSkills } from "../../features/streamSkillSlice";

/**
 * SkillCardComponent Component
 *
 * The SkillCardComponent is a card component used to display a list of skills, including both
 * stream-dependent skills and indiviual user-added skills. It provides options to delete individual skills.
 *
 * @component
 * @param {Object} props - The properties of the component.
 * @param {Array} props.data - An array representing the user-added skills to be displayed on the card.
 * @param {number} props.data.id - The unique identifier for each skill.
 * @param {string} props.data.competenceName - The name or description of the skill.
 * @returns {JSX.Element} - React element
 *
 * @remarks
 * The SkillCardComponent is used in scenarios where a user's skills need to be displayed. (this is: 
 * - {@link CVSkillPage}
 * - {@link SummaryPage}
 * It renders a list of skills, including stream-dependent skills, each accompanied by a small delete button for removing the (individual) skills.
 *
 * @see [DeleteButtonSmall]{@link DeleteButtonSmall}
 */

const SkillCardComponent = (props) => {

  const dispatch = useDispatch();
  const streamSkills = useSelector(selectStreamDependentSkills);

  return (
    <div className="skill-card-container">
      <ul>

        {streamSkills && streamSkills.map((streamSkill, index) => (
          <li className="skill-list-item" key={index}>
            {streamSkill}
          </li>
        ))}

        {props.data.map((skill) => (
          <li className="skills-list-item" key={skill.id}>
            {skill.competenceName}
            <DeleteButtonSmall
              identifier={"Skill" + skill.id}
              className="delete-button-small"
              onClick={(event) => {
                event.preventDefault();
                dispatch(deleteSkill(skill.id));
              }}
            />
          </li>
        ))}

      </ul>
    </div>
  )
}

export default SkillCardComponent;
