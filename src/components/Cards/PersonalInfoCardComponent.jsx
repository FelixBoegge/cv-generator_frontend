import { useSelector } from "react-redux";
import {
  selectFirstName,
  selectLastName,
  selectLocation,
  selectProfilePicture,
  selectStream,
} from "../../features/personalInfoSlice";

const PersonalInfoCardComponent = () => {
  const firstName = useSelector(selectFirstName);
  const lastName = useSelector(selectLastName);
  const location = useSelector(selectLocation);
  const stream = useSelector(selectStream);
  // const profilePicture = useSelector(selectPicture);
  const profilePictureBase64 = useSelector(selectProfilePicture);

  // Add <img> tag to display Base64 image
  const profilePictureElement = profilePictureBase64 ? (
    <img
      src={`data:image/png;base64, ${profilePictureBase64}`}
      alt="Profile"
      style={{ maxWidth: "100%", height: "auto" }}
    />
  ) : null;

  return (
    <div className="card-container">
      <span className="delete-button">
        <div className="delete-button_stem"></div>
        <div className="delete-button_stem right"></div>
      </span>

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
