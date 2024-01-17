import "../../styles/Button.css";

const DeleteButtonSmall = (props) => {

  return (
    <div>
      <span className={props.className} onClick={props.onClick}>
        <div className="delete-button-small_stem"></div>
        <div className="delete-button-small_stem right"></div>
      </span>
    </div>
  );
};

export default DeleteButtonSmall;