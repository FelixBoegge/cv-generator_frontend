import "../../styles/Button.css";

const DeleteButton = ({ onClick }) => {

  return (
    <div>
       <span className="delete-button" onClick={onClick}>
          <div className="delete-button_stem"></div>
          <div className="delete-button_stem right"></div>
      </span>
    </div>
  );
};

export default DeleteButton;