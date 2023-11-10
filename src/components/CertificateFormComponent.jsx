import { useState } from "react";
import "../styles/style.css";

const CertificateFormComponent = (props) => {
  const [certificateData, setCertificateData] = useState({
    certificateName: ""
  });
  const [error, setError] = useState("");

  // handle certificate input changes
  const handleInputChange = (event) => {
    const { name, value } = event.target;
    setCertificateData({ [name]: value });
    setError("");
  };

  // upon add certificate button click, current values will be added to certificateList in the CVFormComponent
  // and fields are cleared
  const passCertificateData = (event) => {
    event.preventDefault();
    
    if (certificateData.certificateName.trim() === "") {
      setError("The certificate name must not be empty.");
    } else {
      setError(""); // Clear error if data is correct
      props.callback(certificateData);
      setCertificateData({
        certificateName: ""
      });
    }
  };

  return (
    <div className="input-container">
      <input
        type="text"
        id="certificate"
        name="certificateName"
        value={certificateData.certificateName}
        placeholder="certificate"
        onChange={handleInputChange}
      />
      {error && <p className="error-message">{error}</p>}
      {/* Display the error if it exists */}
      <button onClick={passCertificateData}>add Certificate</button>
    </div>
  );
};

export default CertificateFormComponent;
