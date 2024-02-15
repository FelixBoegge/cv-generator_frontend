import "../../styles/Button.css";

const DeleteButton = ({ onClick, identifier }) => {

  return (
    <div>
      <span id={"deleteButton" + identifier} className="delete-button" onClick={onClick}>
        <div className="delete-button_stem"></div>
        <div className="delete-button_stem right"></div>
      </span>
    </div>
  );
};

export default DeleteButton;