import { useState } from "react";

const HobbyFormComponent = (props) => {
  const [hobby, setHobby] = useState("");

  // upon add hobby button click, current values will be added to hobbyList in the CVFormComponent
  // and fields are cleared
  const sendHobbyData = () => {
    props.callback(hobby);
    setHobby("");
  };

  return (
    <div className="input-container">
      <input
        type="text"
        id="hobby"
        name="hobby"
        value={hobby}
        placeholder="hobby"
        onChange={(event) => setHobby(event.target.value)}
      />
      <button onClick={sendHobbyData}>add Hobby</button>
    </div>
  )
}

export default HobbyFormComponent;