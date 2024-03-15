import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";

import { selectLocation, selectStream, clearPersonalData } from "../../features/personalInfoSlice";
import profilePicturePlaceholder from "../../app/assets/img/profilePictureDummy.jpg";
import DeleteButton from "../Atoms/DeleteButton";
import EditButton from "../Atoms/EditButton";
import "../../styles/Card.css";
import { selectUserData } from "../../features/userSlice";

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
  const location = useSelector(selectLocation);
  const stream = useSelector(selectStream);
  const profilePicture = useSelector(selectUserData).profilePicture;

  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleOnClickDelete = (event) => {
    event.preventDefault();

    dispatch(clearPersonalData());
  };

  const handleOnClickEdit = (event) => {
    event.preventDefault();
    navigate("/personal-info");
  };

  // Function to capitalize the first letter of a string
  const capitalizeFirstLetter = (str) => {
    return str ? str.charAt(0).toUpperCase() + str.slice(1) : ''; // Check if str is defined before using charAt
  };

  return (
    <div className="card-container">
      <DeleteButton onClick={handleOnClickDelete} identifier="PersonalInfo" />
      <EditButton onClick={handleOnClickEdit} identifier="PersonalInfo" />

      <div className="row-card">
        <div className="col-text">
          <div className="key">Location:</div>
          <div>{capitalizeFirstLetter(location)}</div>
          <div className="key">Stream:</div>
          <div>{capitalizeFirstLetter(stream)}</div>
        </div>

        <div className="col-img">
          {/* Display the image instead of Base64 itself */}
          <div>
            {profilePicture && (
              <img
                src={`data:image/png;base64,${profilePicture.base64}`}
                alt={profilePicturePlaceholder}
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
