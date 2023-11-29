import { useDispatch, useSelector } from "react-redux";
import {
  selectFirstName,
  selectLastName,
  selectLocation,
  selectProfilePicture,
  selectStream,
  clearPersonalData
} from "../../features/personalInfoSlice";
import DeleteButton from "../Atoms/DeleteButton";


const PersonalInfoCardComponent = () => {

  const firstName = useSelector(selectFirstName);
  const lastName = useSelector(selectLastName);
  const location = useSelector(selectLocation);
  const stream = useSelector(selectStream);
  // const profilePicture = useSelector(selectPicture);
  const profilePictureBase64 = useSelector(selectProfilePicture);

  const dispatch = useDispatch();

  // Add <img> tag to display Base64 image
  const profilePictureElement = profilePictureBase64 ? (
    <img
      src={`data:image/png;base64, ${profilePictureBase64}`}
      alt="Profile"
      style={{ maxWidth: "100%", height: "auto" }}
    />
  ) : null;

  const handleOnClickDelete = (event) => {
    event.preventDefault();

    dispatch(clearPersonalData());
  };


  return (
    <div className="card-container">
      <DeleteButton onClick={handleOnClickDelete} />
      <div>
        {firstName} {lastName}
      </div>
      <div>{location.charAt(0) + location.substring(1).toLowerCase()}</div>
      <div>{stream.charAt(0) + stream.substring(1).toLowerCase()}</div>

      {/* Display the image instead of Base64 itself */}
      <div>{profilePictureElement}</div>
    </div>
  );
};

export default PersonalInfoCardComponent;
