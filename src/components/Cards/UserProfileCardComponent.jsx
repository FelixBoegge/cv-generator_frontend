import "../../styles/ProfilePictureUploader.css";

import { useState } from "react";
import profilePicturePlaceholder from "../../app/assets/img/profilePictureDummy.jpg";
import ProfilePictureUploader from "../Molecules/ProfilePictureUploader";
import { useDispatch } from "react-redux";
import { setUserData } from '../../features/userSlice';
import { setProfilePicture } from "../../features/userSlice";
import { Link } from "react-router-dom";
import axios from "axios";
import Cookies from 'js-cookie';


const UserProfileCardComponent = ({userData, setUserData }) => {
  const [editing, setEditing] = useState(false);
  const [editedData, setEditedData] = useState({ ...userData });

  const handleEditToggle = () => {
    setEditing(!editing);
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setEditedData((prevData) => ({ ...prevData, [name]: value }));
  };

  const handleSaveChanges = async () => {
    const dataToSend = { ...editedData };
    delete dataToSend.role;
    delete dataToSend.profilePicture;

    try {
      console.log("Header: ", Cookies.get('jwt'));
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
      console.log('User Data:', userData);
      console.log('send Data:', dataToSend);
    }

  };

  const dispatch = useDispatch();

  const [isProfilePictureUploaderOpen, setIsProfilePcitureUploaderOpen] = useState(false);
  const [profilePicture, setProfilePicture] = useState(profilePicturePlaceholder);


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
    return str ? str.charAt(0).toUpperCase() + str.slice(1) : ''; 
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

        {/* <div className="col-text">
          <div className="key">First Name:</div>
          <div>{props.userData.firstName}</div>
          <div className="key">Last Name:</div>
          <div>{props.userData.lastName}</div>
          <div className="key">Email:</div>
          <div>{props.userData.email}</div>
          <div className="key">Role:</div>
          <div>{capitalizeFirstLetter(props.userData.role)}</div>
        </div> */}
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
                      userData.firstName)}
                      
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
                      userData.lastName)}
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
                      userData.email)}
                      </td>
                  </tr>
                  <tr>
                    <td>Role:</td>
                    <td>{capitalizeFirstLetter(userData.role)}</td>
                  </tr>
                  {/*
                  <tr>
                    <td colSpan="2"> 
                      <img
                        src={profilePicture}
                        alt="Profile picture"
                        style={{
                          maxWidth: "40%",
                          height: "auto",
                          marginLeft: "auto",
                          display: "block",
                        }}
                      />
                    </td>
                  </tr>
                */}
                </tbody>
              </table>

        
         <div className="col-img">
          {/* Display the image instead of Base64 itself */}
          <div>
            
              <img
                src={profilePicture}
                /* src={`data:image/png;base64,${userData.profilePicture}`} */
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
            <ProfilePictureUploader 
              onProfilePictureChange={handleProfilePictureChange}
              onClose={handleCloseProfilePictureUploader} />
          </div>
        )}
      </div>
  )
};

export default UserProfileCardComponent;