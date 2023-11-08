import { useState } from "react";

const CertificateFormComponent = (props) => {
  const [certificate, setCertificate] = useState("");

  // upon add certificate button click, current values will be added to certificateList in the CVFormComponent
  // and fields are cleared
  const passCertificateData = () => {
    props.callback(certificate);
    setCertificate("");
  };

  return (
    <div className="input-container">
      <input
        type="text"
        id="certificate"
        name="certificate"
        value={certificate}
        placeholder="certificate"
        onChange={(event) => setCertificate(event.target.value)}
      />
      <button onClick={passCertificateData}>add Certificate</button>
    </div>
  )
}

export default CertificateFormComponent;