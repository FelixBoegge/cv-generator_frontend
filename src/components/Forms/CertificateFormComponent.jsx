import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { addCertificate, selectCertificate } from "../../features/certificateSlice";

import FormInputMolecule from "../Molecules/FormInputMolecule";
import { incrementCertificateIdCounter, selectIdCounter } from "../../features/idCounterSlice";

import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { selectMaxCertificate } from "../../features/minMaxNumberInputSlice";


const CertificateFormComponent = () => {

  const dispatch = useDispatch();

  const [certificateData, setCertificateData] = useState({ certificateName: "" });
  const [certificateId, setCertificateId] = useState(useSelector(selectIdCounter).certificateIdCounter);
  const [error, setError] = useState("");
  const [errorMaxCertificate, setErrorMaxCertificate] = useState("");
  const numberCertificates = useSelector(selectCertificate).length;
  const [isHintShown, setIsHintShown] = useState(false);
  const maxNumberCertificates = useSelector(selectMaxCertificate);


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
      setError("Provide a certificate to submit.");
    } else {
      setError("");
      if (numberCertificates >= maxNumberCertificates) {
        setErrorMaxCertificate(`You reached the max. number of Certificates (${maxNumberCertificates}).`);
      } else {
        setErrorMaxCertificate("");
        setCertificateId(certificateId + 1);
        dispatch(addCertificate({
          id: certificateId,
          certificateName: certificateData.certificateName
        }));

        dispatch(incrementCertificateIdCounter());

        toast.info("Added Certificate", {
          position: toast.POSITION.TOP_CENTER,
          autoClose: 2000,
          hideProgressBar: true,
          style: { background: 'lightgreen' }
        });

        setCertificateData({
          certificateName: ""
        });
      }
    };
  };


  return (
    <div>
      <div className="hint-info">
        <div className="green-box" onMouseEnter={() => setIsHintShown(true)}
          onMouseLeave={() => setIsHintShown(false)}>
          <span className="white-icon">?</span>
        </div>
      </div>
      {isHintShown && <div className="hint-message">
        <p>
          In the "Certificates" section, enter the name of the certificate you have. If you want to add more certificates press the "Add certifiacte" button.
          <hr />
          <i>
            If you do not have any certificates leave this section empty.
          </i>
        </p>
      </div>}
      <FormInputMolecule
        id="certificate"
        onChange={handleInputChange}
        type="text"
        name="certificateName"
        placeholder="next certificate"
        value={certificateData.certificateName}
        /* label="Add certificates" */
        errorMessage={error}
        useButton={true}
        textOnButton="add"
        onClickButton={sendCertificateData}
        lookButton="btn btn-success btn-black"
      />
      {errorMaxCertificate && <p className="error-message">{errorMaxCertificate}</p>}
      {/* <ButtonAtom textOnButton="Add certificate" onClick={passCertificateData} look="btn btn-primary" /> */}
    </div>
  );
};

export default CertificateFormComponent;
