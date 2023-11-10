import { useState } from "react";
import "../styles/style.css";

const HobbyFormComponent = (props) => {
  const [hobbyData, setHobbyData] = useState({
    hobbyname: ""
  });
  const [error, setError] = useState("");

  // handle hobby input changes
  const handleInputChange = (event) => {
    const { name, value } = event.target;
    setHobbyData({ [name]: value });
    setError("");
  };

  // upon add hobby button click, current values will be added to hobbyList in the CVFormComponent
  // and fields are cleared
  const sendHobbyData = (event) => {
    event.preventDefault();
    
    if (hobbyData.hobbyName.trim() === "") {
      setError("The hobby name must not be empty.");
    } else {
      setError(""); // Clear error if data is correct
      props.callback(hobbyData);
      setHobbyData({
        hobbyName: ""
      });
    }
  };

  return (
    <div className="input-container">
      <input
        type="text"
        id="hobby"
        name="hobbyName"
        value={hobbyData.hobbyName}
        placeholder="hobby"
        onChange={handleInputChange}
      />
      {error && <p className="error-message">{error}</p>}
      {/* Display the error if it exists */}
      <button onClick={sendHobbyData}>add Hobby</button>
    </div>
  );
};

export default HobbyFormComponent;
