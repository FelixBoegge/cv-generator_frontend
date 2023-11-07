import { useState } from "react";

const InterestFormComponent = () => {
  const [interest, setInterest] = useState("");

  return (
    <div>
    <form>
      <div className="input-container">
        <input
          type="text"
          id="interest"
          name="interest"
          value={interest}
          placeholder="interest"
          onChange={(event) => setInterest(event.target.value)}
        />
      </div>
    </form>
  </div>
  )
}

export default InterestFormComponent;