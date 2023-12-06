import "../../styles/Card.css";
import { useDispatch } from "react-redux";

import DeleteButtonSmall from "../Atoms/DeleteButtonSmall";
import EditButtonSmall from "../Atoms/EditButtonSmall";
import { deleteLanguage } from "../../features/languageSlice";
import { useNavigate } from "react-router-dom";


const LanguageCardComponent = (props) => {

  const dispatch = useDispatch();
  const navigate = useNavigate();


  return (
    <div className="skill-card-container">
        <ul>
          {props.data.map((language) => (
            <li className="skills-list-item" key={language.id}>
              {language.languageType} - {language.languageLevel}
              <DeleteButtonSmall onClick={(event) => {
                event.preventDefault();
                dispatch(deleteLanguage(language.id));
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

export default LanguageCardComponent;
