import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { addCertificate } from "../../features/certificateSlice";

import FormInputMolecule from "../Molecules/FormInputMolecule";
import { incrementCertificateIdCounter, selectIdCounter } from "../../features/idCounterSlice";


const CertificateFormComponent = () => {

  const [certificateData, setCertificateData] = useState({ certificateName: "" });
  const [certificateId, setCertificateId] = useState(useSelector(selectIdCounter).certificateIdCounter);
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

      setCertificateId(certificateId + 1);

      dispatch(addCertificate({
        id: certificateId,
        certificateName: certificateData.certificateName
      }));


      dispatch(incrementCertificateIdCounter());
      setCertificateData({
        certificateName: ""
      });
    }
  };

  const [isHintShown, setIsHintShown] = useState(false);

  return (
    <div>
      <div className="hint-info">
        <div className="green-box" onClick={() => setIsHintShown(!isHintShown)}>
          <span className="white-icon">!</span>
          {isHintShown && <dialog open>
            In the "Certificates" section, enter the name of the certificate you have. If you want to add more certificates press the "Add certifiacte" button.
            <hr />
            <i>
              If you do not have any certificates leave this section empty.
            </i>
          </dialog>}
        </div>
      </div>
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
