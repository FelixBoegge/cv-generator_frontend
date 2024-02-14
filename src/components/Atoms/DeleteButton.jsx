import "../../styles/Button.css";

const DeleteButton = ({ onClick, number }) => {

  return (
    <div>
      <span id={"deleteButton" + (number)} className="delete-button" onClick={onClick}>
        <div className="delete-button_stem"></div>
        <div className="delete-button_stem right"></div>
      </span>
    </div>
  );
};

export default DeleteButton;