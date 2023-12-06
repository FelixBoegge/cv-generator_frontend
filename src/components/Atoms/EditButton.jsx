import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import "../../styles/Button.css";
import { faPen } from "@fortawesome/free-solid-svg-icons";


const EditButton = ({ onClick }) => {

  return (
    <div>
       <span className="edit-button" onClick={onClick}>
          <FontAwesomeIcon className="edit-button-pen" icon={faPen} />
      </span>
    </div>
  );
};

export default EditButton;