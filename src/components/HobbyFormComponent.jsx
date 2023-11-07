import { useState } from "react";

const HobbyFormComponent = () => {
  const [hobby, setHobby] = useState("");

  return (
    <div>
    <form>
      <div className="input-container">
        <input
          type="text"
          id="hobby"
          name="hobby"
          value={hobby}
          placeholder="hobby"
          onChange={(event) => setHobby(event.target.value)}
        />
      </div>
    </form>
  </div>
  )
}

export default HobbyFormComponent;