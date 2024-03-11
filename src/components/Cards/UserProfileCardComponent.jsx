import "../../styles/ProfilePictureUploader.css";

import { useState } from "react";
import profilePicture from "../../app/assets/img/profilePictureDummy.jpg";
import ProfilePictureUploader from "../Molecules/ProfilePictureUploader";
import { useDispatch } from "react-redux";
import { setProfilePicture } from "../../features/userSlice";


const UserProfileCardComponent = (props) => {

  const dispatch = useDispatch();

  const [isProfilePictureUploaderOpen, setIsProfilePcitureUploaderOpen] = useState(false);
  const [profilePicture, setProfilePicture] = useState(null);


  const handleImageClick = () => {
    setIsProfilePcitureUploaderOpen(true);
  };

  const handleCloseProfilePictureUploader = () => {
    setIsProfilePcitureUploaderOpen(false);
  };

  const handleProfilePictureChange = (event) => {
    const file = event.target.files[0];
    const reader = new FileReader();
    reader.onload = async => {
      const base64Data = reader.result.split(",")[1];
      setProfilePicture(base64Data);
      dispatch(setProfilePicture(base64Data));
    };
    reader.readAsDataURL(file);
  };

  // Function to capitalize the first letter of a string
  const capitalizeFirstLetter = (str) => {
    return str ? str.charAt(0).toUpperCase() + str.slice(1) : ''; // Check if str is defined before using charAt
  };


  {/* Profile Picture */}
      /* <ProfilePictureUploader
        onProfilePictureChange={handleInputChange}
        errorMessage={errorMessage.profilePicture}
      /> */


  /* if (type === "file" && name === "profilePicture") {
      const file = event.target.files[0];
      const reader = new FileReader();
      reader.onload = async () => {
        const base64Data = reader.result.split(",")[1];
        setPersonalInfoData({ ...personalInfoData, [name]: base64Data });
        dispatch(setProfilePicture(base64Data));
      };

      reader.readAsDataURL(file);
    }; */

  return (
    <div className="row-card">

        <div className="col-text">
          <div className="key">First Name:</div>
          <div>{props.userData.firstName}</div>
          <div className="key">Last Name:</div>
          <div>{props.userData.lastName}</div>
          <div className="key">Email:</div>
          <div>{props.userData.email}</div>
          <div className="key">Role:</div>
          <div>{capitalizeFirstLetter(props.userData.role)}</div>
        </div>

        <div className="col-img">
          {/* Display the image instead of Base64 itself */}
          <div>
            
              <img
                src={profilePicture}
                /* src={`data:image/png;base64,${props.userData.profilePicture}`} */
                alt="Profile picture"
                onClick={handleImageClick}
                style={{
                  maxWidth: "40%",
                  height: "auto",
                  marginLeft: "auto",
                  display: "block",
                }}
              />
          </div>

        </div>

        {isProfilePictureUploaderOpen && (
          <div className="dark-background">
            <ProfilePictureUploader 
              onProfilePictureChange={handleProfilePictureChange}
              onClose={handleCloseProfilePictureUploader} />
          </div>
        )}
      </div>
  )
};

export default UserProfileCardComponent;