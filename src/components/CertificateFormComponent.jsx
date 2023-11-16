import { useState } from "react";
import "../styles/style.css";

import InputAtom from "./Atoms/InputAtom";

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
    <div>
      <label>Add certificates
        <InputAtom
          onChange={handleInputChange}
          type="text"
          name="certificateName"
          value={certificateData.certificateName}
          placeholder="Protection of buildings from moisture, biological corrosion and fire"
          id="certificate"
        />
      </label>

      <button onClick={passCertificateData}>add Certificate</button>

      {error && <p className="error-message">{error}</p>}
    </div>
  );
};

export default CertificateFormComponent;
