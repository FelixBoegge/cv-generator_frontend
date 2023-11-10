import { useState } from "react";
import "../styles/style.css";

const HobbyFormComponent = (props) => {
  const [hobbyName, setHobbyName] = useState("");
  const [error, setError] = useState("");

  // upon add hobby button click, current values will be added to hobbyList in the CVFormComponent
  // and fields are cleared
  const sendHobbyData = (event) => {
    event.preventDefault();
    
    if (hobbyName.trim() === "") {
      setError("The hobby name must not be empty.");
    } else {
      setError(""); // Clear error if data is correct
      props.callback(hobbyName);
      setHobbyName("");
    }
  };

  return (
    <div className="input-container">
      <input
        type="text"
        id="hobby"
        name="hobby"
        value={hobbyName}
        placeholder="hobby"
        onChange={(event) => {
          setHobbyName(event.target.value);
          setError("");
        }}
      />
      {error && <p className="error-message">{error}</p>}
      {/* Display the error if it exists */}
      <button onClick={sendHobbyData}>add Hobby</button>
    </div>
  );
};

export default HobbyFormComponent;
