import { useState } from "react";
import "../styles/style.css";

const HobbyFormComponent = (props) => {
  const [hobby, setHobby] = useState("");
  const [error, setError] = useState("");

  // upon add hobby button click, current values will be added to hobbyList in the CVFormComponent
  // and fields are cleared
  const sendHobbyData = () => {
    if (hobby.trim() === "") {
      setError("The hobby name must not be empty.");
    } else {
      setError(""); // Clear error if data is correct
      props.callback(hobby);
      setHobby("");
    }
  };

  return (
    <div className="input-container">
      <input
        type="text"
        id="hobby"
        name="hobby"
        value={hobby}
        placeholder="hobby"
        onChange={(event) => {
          setHobby(event.target.value);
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
