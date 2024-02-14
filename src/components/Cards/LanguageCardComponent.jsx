import "../../styles/Card.css";
import { useDispatch } from "react-redux";
import DeleteButtonSmall from "../Atoms/DeleteButtonSmall";
import { deleteLanguage } from "../../features/languageSlice";

/**
 * LanguageCardComponent Component
 *
 * The LanguageCardComponent is a card component used to display a list of user languages and their proficiency levels.
 * It allows users to view their language skills and provides an option to delete each language entry individually.
 *
 * @component
 * @param {Object} props - The properties of the component.
 * @param {Array} props.data - An array representing the languages to be displayed on the card.
 * @param {number} props.data.id - The unique identifier for each language entry.
 * @param {string} props.data.languageType - The name of the language.
 * @param {string} props.data.languageLevel - The proficiency level of the language (B1 - C2).
 * @returns {JSX.Element} - React element
 *
 * @remarks
 * The LanguageCardComponent is used in scenarios where a user's language skills need to be displayed.
 * - Used in: {@link CVSkillsPage}
 * - Used in: {@link SummaryPage}
 *
 * It renders a list of languages, each accompanied by a small delete button for removing the language entry.
 *
 * @see {@link DeleteButtonSmall}
 */

const LanguageCardComponent = (props) => {

  const dispatch = useDispatch();

  return (
    <div className="skill-card-container">
      <ul>
        {props.data.map((language) => (
          <li className="skills-list-item" key={language.id}>
            {language.languageType} - {language.languageLevel}
            <DeleteButtonSmall
              identifier={"Language" + language.id}
              className="delete-button-small"
              onClick={(event) => {
                event.preventDefault();
                dispatch(deleteLanguage(language.id));
              }}
            />
          </li>
        ))}
      </ul>
    </div>
  )
}

export default LanguageCardComponent;
