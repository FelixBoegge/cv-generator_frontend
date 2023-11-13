import { useState } from "react";
import "../styles/style.css";

import InputAtom from "./Atoms/InputAtom";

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
    <div>
      <label>Company name
        <InputAtom onChange={handleInputChange} type="text" name="hobbyName" value={hobbyData.hobbyName} placeholder="Why there are interests and hobbies?" id="hobby" />
      </label>
      {error && <p className="error-message">{error}</p>}
      {/* Display the error if it exists */}
      <button onClick={sendHobbyData}>add Hobby</button>
    </div>
  );
};

export default HobbyFormComponent;
