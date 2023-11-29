import "../../styles/Card.css";
import { useDispatch } from "react-redux";

import DeleteButtonSmall from "../Atoms/DeleteButtonSmall";
import { deleteLanguage } from "../../features/languageSlice";


const LanguageCardComponent = (props) => {

  const dispatch = useDispatch();

  const handleOnClickDelete = (event) => {
    event.preventDefault();

    dispatch(deleteLanguage(props.data.id));
  };


  return (
    <div className="skill-card-container">
        <ul>
        
          {props.data.map((language) => (
            <li className="skills-list-item" key={language.id}>{language.languageType} - {language.languageLevel.toLowerCase()}
              <DeleteButtonSmall onClick={handleOnClickDelete} />
            </li>
          ))}
        </ul>
    </div>
  )
}

export default LanguageCardComponent;
