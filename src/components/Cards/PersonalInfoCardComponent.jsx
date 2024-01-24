import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";

import {
  selectFirstName,
  selectLastName,
  selectLocation,
  selectProfilePicture,
  selectStream,
  clearPersonalData,
} from "../../features/personalInfoSlice";
import DeleteButton from "../Atoms/DeleteButton";
import EditButton from "../Atoms/EditButton";
import "../../styles/Card.css";

/**
 * PersonalInfoCardComponent Component
 *
 * The PersonalInfoCardComponent is a card component used to display the user's personal information.
 * It includes details such as name, location, stream, and a profile picture.
 * Users have the option to delete their personal data or edit the information.
 *
 * @component
 * @returns {JSX.Element} - React element
 *
 * @remarks
 * The PersonalInfoCardComponent is used in the {@link SummaryPage} where a user's basic personal information
 * are displayed. It provides options for deleting the personal
 * data or navigating to the personal information editing page.
 *
 * @see {@link DeleteButton}
 * @see {@link EditButton}
 */

const PersonalInfoCardComponent = () => {
  const firstName = useSelector(selectFirstName);
  const lastName = useSelector(selectLastName);
  const location = useSelector(selectLocation);
  const stream = useSelector(selectStream);
  const profilePicture = useSelector(selectProfilePicture);

  const dispatch = useDispatch();
  const navigate = useNavigate();

  // // Add <img> tag to display Base64 image
  // const profilePictureElement = profilePictureBase64 ? (
  //   <img
  //     src={`data:image/png;base64, ${profilePictureBase64}`}
  //     alt="Profile"
  //     style={{ maxWidth: "100%", height: "auto" }}
  //   />
  // ) : null;

  const handleOnClickDelete = (event) => {
    event.preventDefault();

    dispatch(clearPersonalData());
  };

  const handleOnClickEdit = (event) => {
    event.preventDefault();
    navigate("/personal-info");
  };

  return (
    <div className="card-container">
      <DeleteButton onClick={handleOnClickDelete} />
      <EditButton onClick={handleOnClickEdit} />

      <div className="row-card">
        <div className="col-text">
          <div className="key">Name:</div>
          <div>
            {firstName} {lastName}
          </div>
          <div className="key">Location:</div>
          <div>{location.charAt(0) + location.substring(1).toLowerCase()}</div>
          <div className="key">Stream:</div>
          <div>{stream.charAt(0) + stream.substring(1).toLowerCase()}</div>
        </div>

        <div className="col-img">
          {/* Display the image instead of Base64 itself */}
          <div>
            {profilePicture && (
              <img
                src={`data:${profilePicture.type};base64,${profilePicture.base64}`}
                alt="Profile"
                style={{
                  maxWidth: "40%",
                  height: "auto",
                  marginLeft: "auto",
                  display: "block",
                }}
              />
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default PersonalInfoCardComponent;
