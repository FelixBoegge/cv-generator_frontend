import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import "../../styles/Button.css";
import { faPen } from "@fortawesome/free-solid-svg-icons";


const EditButtonSmall = ({ onClick }) => {

  return (
    <div>
      <span className="edit-button-small" onClick={onClick}>
        <FontAwesomeIcon className="edit-button-small-pen" icon={faPen} />
      </span>
    </div>
  );
};

export default EditButtonSmall;