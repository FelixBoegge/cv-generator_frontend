/* import profilePicture from "../../assets/img/profilePictureDummy.jpg";
 */

const UserProfileCardComponent = (props) => {

  // Function to capitalize the first letter of a string
  const capitalizeFirstLetter = (str) => {
    return str ? str.charAt(0).toUpperCase() + str.slice(1) : ''; // Check if str is defined before using charAt
  };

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
                style={{
                  maxWidth: "40%",
                  height: "auto",
                  marginLeft: "auto",
                  display: "block",
                }}
              />
          </div>

        </div>
      </div>
  )
};

export default UserProfileCardComponent;