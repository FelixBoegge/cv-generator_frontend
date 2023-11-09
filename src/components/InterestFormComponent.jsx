import { useState } from "react";
import "../styles/style.css";

const InterestFormComponent = (props) => {
  const [interest, setInterest] = useState("");
  const [error, setError] = useState("");

  // upon add interest button click, current values will be added to interestList in the CVFormComponent
  // and fields are cleared
  const passInterestData = () => {
    if (interest.trim() === "") {
      setError("The interest name must not be empty.");
    } else {
      setError(""); // Clear error if data is correct
      props.callback(interest);
      setInterest("");
    }
  };

  return (
    <div className="input-container">
      <input
        type="text"
        id="interest"
        name="interest"
        value={interest}
        placeholder="interest"
        onChange={(event) => {
          setInterest(event.target.value);
          setError("");
        }}
      />
      {error && <p className="error-message">{error}</p>}
      {/* Display the error if it exists */}
      <button onClick={passInterestData}>add Interest</button>
    </div>
  );
};

export default InterestFormComponent;
