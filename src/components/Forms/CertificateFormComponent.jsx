import { useState } from "react";
import { useDispatch } from "react-redux";
import { addCertificate } from "../../features/certificateSlice";

import FormInputMolecule from "../Molecules/FormInputMolecule";

import "../../styles/style.css";


const CertificateFormComponent = () => {

  const [certificateData, setCertificateData] = useState({
    certificateName: ""
  });

  const [error, setError] = useState("");

  const dispatch = useDispatch();

  // update input changes
  const handleInputChange = (event) => {
    const { name, value } = event.target;
    setCertificateData({ [name]: value });
    setError("");
  };

  // save data to store, set error messages, reset local variables
  const sendCertificateData = (event) => {
    event.preventDefault();

    if (certificateData.certificateName.trim() === "") {
      setError("The certificate name must not be empty.");
    } else {
      setError(""); // Clear error if data is correct

      dispatch(addCertificate({
        certificateName: certificateData.certificateName
      }));
      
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
        onClickButton={sendCertificateData}
        lookButton="btn btn-success"
      />
      {/* <ButtonAtom textOnButton="Add certificate" onClick={passCertificateData} look="btn btn-primary" /> */}
    </div>
  );
};

export default CertificateFormComponent;
