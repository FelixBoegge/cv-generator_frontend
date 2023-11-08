import { useState } from "react";

const InterestFormComponent = (props) => {
  const [interest, setInterest] = useState("");

  // upon add interest button click, current values will be added to interestList in the CVFormComponent
  // and fields are cleared
  const passInterestData = () => {
    props.callback(interest);
    setInterest("");
  };

  return (
    <div className="input-container">
      <input
        type="text"
        id="interest"
        name="interest"
        value={interest}
        placeholder="interest"
        onChange={(event) => setInterest(event.target.value)}
      />
      <button onClick={passInterestData}>add Interest</button>
    </div>
  )
}

export default InterestFormComponent;