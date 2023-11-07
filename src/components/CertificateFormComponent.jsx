import { useState } from "react";

const CertificateFormComponent = () => {
  const [certificate, setCertificate] = useState("");

  return (
    <div>
    <form>
      <div className="input-container">
        <input
          type="text"
          id="certificate"
          name="certificate"
          value={certificate}
          placeholder="certificate"
          onChange={(event) => setCertificate(event.target.value)}
        />
      </div>
    </form>
  </div>
  )
}

export default CertificateFormComponent;