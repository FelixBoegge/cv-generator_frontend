import { useState } from "react";
import "../styles/style.css";

const CertificateFormComponent = (props) => {
  const [certificateName, setCertificateName] = useState("");
  const [error, setError] = useState("");

  // upon add certificate button click, current values will be added to certificateList in the CVFormComponent
  // and fields are cleared
  const passCertificateData = (event) => {
    event.preventDefault();
    
    if (certificateName.trim() === "") {
      setError("The certificate name must not be empty.");
    } else {
      setError(""); // Clear error if data is correct
      props.callback(certificateName);
      setCertificateName("");
    }
  };

  return (
    <div className="input-container">
      <input
        type="text"
        id="certificate"
        name="certificate"
        value={certificateName}
        placeholder="certificate"
        onChange={(event) => {
          setCertificateName(event.target.value);
          setError("");
        }}
      />
      {error && <p className="error-message">{error}</p>}
      {/* Display the error if it exists */}
      <button onClick={passCertificateData}>add Certificate</button>
    </div>
  );
};

export default CertificateFormComponent;
