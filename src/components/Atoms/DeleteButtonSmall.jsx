import "../../styles/Button.css";

const DeleteButtonSmall = ({ onClick }) => {

  return (
    <div>
      <span className="delete-button-small" onClick={onClick}>
        <div className="delete-button-small_stem"></div>
        <div className="delete-button-small_stem right"></div>
      </span>
    </div>
  );
};

export default DeleteButtonSmall;