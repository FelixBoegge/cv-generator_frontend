import "../../styles/ProfilePictureUploader.css";

import { useEffect, useState, useRef } from "react";
import profilePicturePlaceholder from "../../app/assets/img/profilePictureDummy.jpg";
import ProfilePictureUploader from "../Molecules/ProfilePictureUploader";
import { useDispatch, useSelector } from "react-redux";
import { selectUserData, setProfilePicture } from "../../features/userSlice";
import { Link } from "react-router-dom";
import axios from "axios";
import Cookies from 'js-cookie';


const UserProfileCardComponent = ({userData, setUserData}) => {

  const pathToUploadPicture = "http://localhost:8088/api/v1/profile-picture"

  const dispatch = useDispatch();

  const profilePictureUploaderRef = useRef(null);

  const [editing, setEditing] = useState(false);
  const [editedData, setEditedData] = useState({ ...userData });
  const [isProfilePictureUploaderOpen, setIsProfilePcitureUploaderOpen] = useState(false);
  const [profilePictureLocal, setProfilePictureLocal] = useState(useSelector(selectUserData).profilePicture ? userData.profilePicture : profilePicturePlaceholder);


  // closes profilePictureUploader when clicked outside of it
  useEffect(() => {
    function handleClickOutsideOfProfilePictureUploader(event) {
      if (profilePictureUploaderRef.current && !profilePictureUploaderRef.current.contains(event.target)) {
        setIsProfilePcitureUploaderOpen(false);
      }
    }
    // Bind the event listener
    document.addEventListener("mousedown", handleClickOutsideOfProfilePictureUploader);
    return () => {
      // Unbind the event listener on cleanup
      document.removeEventListener("mousedown", handleClickOutsideOfProfilePictureUploader);
    };
  }, [profilePictureUploaderRef]);


  // toggles editing mode
  const handleEditToggle = () => {
    setEditing(!editing);
  };

  // handles changes made to user data
  const handleInputChange = (event) => {
    const { name, value } = event.target;
    setEditedData((prevData) => ({ ...prevData, [name]: value }));
  };

  const handleSaveChanges = async () => {
    const dataToSend = { ...editedData };
    delete dataToSend.role;
    delete dataToSend.profilePicture;

    try {
      const response = await axios.patch(
        'http://localhost:8088/api/v1/user/you',
        editedData,
        {
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${Cookies.get('jwt')}`
          }
        }
      );
      const updatedUserData = response.data;
      setUserData(updatedUserData);
      setEditing(false);

    } catch (error) {
      console.error("Error updating user:", error);
    }
  };

  // open ProfilePictureUploader
  const handleImageClick = () => {
    setIsProfilePcitureUploaderOpen(true);
  };

  // close ProfilePictureUploader
  const handleCloseProfilePictureUploader = () => {
    setIsProfilePcitureUploaderOpen(false);
  };

  // is passed to the ProfilePictureUploader and used in the saveProfilePicture function
  const handleProfilePictureSave = (event) => {
    const rawImage = event.target.rawImage;
    const encodedImage = `data:image/png;base64,${event.target.encodedImage}`;

    setProfilePictureLocal(encodedImage);
    dispatch(setProfilePicture(encodedImage));

    const imageFormData = new FormData();
    imageFormData.append('fileData', rawImage);

    axios
      .post(
        pathToUploadPicture,
        imageFormData,
        {
          headers: {
            'Content-Type': "multipart/form-data",
            'Authorization': `Bearer ${Cookies.get('jwt')}`
          }
        })
      .then((response) => {
        console.log("Uploaded profile successfully", response);
      })
      .catch((error) => console.error("Error uplaoding profile picture", error));
  };

  // Function to capitalize the first letter of a string
  const capitalizeFirstLetter = (str) => {
    return str ? str.charAt(0).toUpperCase() + str.slice(1) : '';
  };

  //_______________________________________________________________________________________________
  return (
    <div className="row-card">
      <table>
        <tbody>
          <tr>
            <th>Key</th>
            <th>Value</th>
          </tr>
          <tr>
            <td>First Name:</td>
            <td>
              {editing ? (
                <input
                  type="text"
                  name="firstName"
                  value={editedData.firstName}
                  onChange={handleInputChange}
                />
              ) : (
                <span>{userData.firstName}</span>)}
            </td>
          </tr>
          <tr>
            <td>Last Name:</td>
            <td>
              {editing ? (
                <input
                  type="text"
                  name="lastName"
                  value={editedData.lastName}
                  onChange={handleInputChange}
                />
              ) : (
                <span>{userData.lastName}</span>)}
            </td>
          </tr>
          <tr>
            <td>Email:</td>
            <td>
              {editing ? (
                <input
                  type="text"
                  name="email"
                  value={editedData.email}
                  onChange={handleInputChange}
                />
              ) : (
                <span>{userData.email}</span>)}
            </td>
          </tr>
          <tr>
            <td>Role:</td>
            <td>{capitalizeFirstLetter(userData.role)}</td>
          </tr>
        </tbody>
      </table>


      <div className="col-img">
        {/* Display the image instead of Base64 itself */}
        <div>
          <img
            src={profilePictureLocal}
            alt="Profile picture"
            onClick={handleImageClick}
            style={{
              maxWidth: "40%",
              height: "auto",
              marginLeft: "auto",
              display: "block",
              cursor: "pointer",
              borderRadius: "50%",
            }}
          />
        </div>
      </div>

      <div className="col-actions">
        {editing ? (
          <>
            <button onClick={handleSaveChanges} style={{ marginRight: '20px' }}>
              Save Changes</button>
            <button onClick={handleEditToggle}>Cancel Changes</button>
          </>
        ) : (
          <>
            <button onClick={handleEditToggle} style={{ marginRight: '20px' }}>Edit Profile Data</button>
            <Link to="/password-change">
              <button>Change Password</button>
            </Link>
          </>
        )}
      </div>
      {isProfilePictureUploaderOpen && (
        <div className="dark-background">
          <div ref={profilePictureUploaderRef}>
            <ProfilePictureUploader
              onProfilePictureSave={handleProfilePictureSave}
              onCloseAfterSave={handleCloseProfilePictureUploader}
            />
          </div>
        </div>
      )}
    </div>
  )
};

export default UserProfileCardComponent;