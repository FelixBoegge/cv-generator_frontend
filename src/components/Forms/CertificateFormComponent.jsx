import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { addCertificate, selectCertificate } from "../../features/certificateSlice";

import FormInputMolecule from "../Molecules/FormInputMolecule";
import { incrementCertificateIdCounter, selectIdCounter } from "../../features/idCounterSlice";

import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { selectMaxCertificate } from "../../features/minMaxNumberInputSlice";

/**
 * CertificateFormComponent
 *
 * The CertificateFormComponent allows users to input and submit certificate information.
 * Users can add certificates, and the component provides feedback on the max limit of certificates.
 *
 * @component
 * @returns {JSX.Element} - React element
 *
 * @remarks
 * This component utilizes the following features:
 * - The {@link FormInputMolecule} component for individual form input fields.
 * - Utilizes Redux state management from the {@link certificateSlice} and {@link idCounterSlice}.
 * - Integrates React Toastify for displaying informative messages to the user.
 *
 * @see {@link FormInputMolecule}
 * @see {@link certificateSlice}
 * @see {@link idCounterSlice}
 * @see {@link toast}
 *
 * @example
 * // Example usage of CertificateFormComponent
 * <CertificateFormComponent />
 */
const CertificateFormComponent = () => {

  const dispatch = useDispatch();

  const [certificateData, setCertificateData] = useState({ certificateName: "" });
  const [certificateId, setCertificateId] = useState(useSelector(selectIdCounter).certificateIdCounter);
  const [error, setError] = useState("");
  const [errorMaxCertificate, setErrorMaxCertificate] = useState("");
  const numberCertificates = useSelector(selectCertificate).length;
  const maxNumberCertificates = useSelector(selectMaxCertificate);


 /**
   * Handles input change events and updates the certificate data.
   *
   * @param {object} event - The input change event.
   * @param {string} event.target.name - The name of the input field.
   * @param {string} event.target.value - The value entered in the input field.
   * @returns {void}
   */
  const handleInputChange = (event) => {
    const { name, value } = event.target;
    setCertificateData({ [name]: value });
    setError("");
  };


   /**
   * Sends certificate data to the store, sets error messages, and resets local variables.
   *
   * @param {object} event - The form submission event.
   * @returns {void}
   */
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
