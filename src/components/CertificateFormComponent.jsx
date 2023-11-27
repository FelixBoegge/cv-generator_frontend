import { useState } from "react";
import { useDispatch } from "react-redux";
import { addCertificate } from "../features/certificateSlide";

import "../styles/style.css";

import FormInputMolecule from "./Molecules/FormInputMolecule";

const CertificateFormComponent = (props) => {
  const [certificateData, setCertificateData] = useState({
    certificateName: ""
  });
  const [error, setError] = useState("");

  const dispatch = useDispatch();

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

      dispatch(addCertificate({certificateName: certificateData.certificateName}));
      
      setCertificateData({
        certificateName: ""
      });
    }
  };

  return (
    <div>
      <FormInputMolecule
        id="certificate"
        onChange={handleInputChange}
        type="text"
        name="certificateName"
        placeholder="Protection of buildings from moisture, biological corrosion and fire"
        value={certificateData.certificateName}
        label="Add certificates"
        errorMessage={error}
        useButton={true}
        textOnButton="Add certificate"
        onClickButton={passCertificateData}
        lookButton="btn btn-success"
      />
      {/* <ButtonAtom textOnButton="Add certificate" onClick={passCertificateData} look="btn btn-primary" /> */}
    </div>
  );
};

export default CertificateFormComponent;
