import { useState } from "react";
import { useSelector, useDispatch } from "react-redux/";
import {
  setFirsName,
  setLastName,
  setLocation,
  setStream,
  setProfilePicture,
  selectFirstName,
  selectLastName,
  selectLocation,
  selectStream,
  selectProfilePicture,
} from "../../features/personalInfoSlice";

import FormInputMolecule from "../Molecules/FormInputMolecule";
import ProfilePictureUploader from "../Molecules/ProfilePictureUploader";
import ButtonAtom from "../Atoms/ButtonAtom";
import FormSelectMolecule from "../Molecules/FormSelectMolecule";
import LinkButtonAtom from "../Atoms/LinkButtonAtom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowLeftLong } from "@fortawesome/free-solid-svg-icons";
import { faArrowRightLong } from "@fortawesome/free-solid-svg-icons";
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { setStreamDependentSkills } from "../../features/streamSkillSlice";
import axios from "axios";

/**
 * CVPersonalInfoFormComponent
 *
 * The CVPersonalInfoFormComponent allows users to input and submit personal information.
 * Users can provide details such as first name, last name, location, stream, and a profile picture.
 * The component provides feedback on mandatory fields and handles the selection of location-dependent features.
 *
 * @component
 * @returns {JSX.Element} - React element
 *
 * @remarks
 * This component utilizes the following features:
 * - The {@link FormInputMolecule} and {@link FormSelectMolecule} components for form inputs.
 * - The {@link ProfilePictureUploader} component for uploading profile pictures.
 * - Utilizes Redux state management from the {@link personalInfoSlice} and {@link streamSkillSlice}.
 * - Integrates React Toastify for displaying informative messages to the user.
 * - Uses Axios for making HTTP requests to retrieve stream-specific details.
 *
 * @see {@link FormInputMolecule}
 * @see {@link FormSelectMolecule}
 * @see {@link ProfilePictureUploader}
 * @see {@link personalInfoSlice}
 * @see {@link streamSkillSlice}
 * @see {@link toast}
 * @see {@link axios}
 *
 * @example
 * // Example usage of CVPersonalInfoFormComponent
 * <CVPersonalInfoFormComponent />
 */
const CVPersonalInfoFormComponent = () => {

  const apiPathStreamSpecifics = "http://localhost:8088/api/v1/stream-specifics";
  const dispatch = useDispatch();

  // error message
  const [errorMessage, setErrorMessage] = useState({
    firstName: "",
    lastName: "",
    location: "",
    stream: "",
    profilePicture: null,
  });

  // personal data
  const [personalInfoData, setPersonalInfoData] = useState({
    firstName: useSelector(selectFirstName),
    lastName: useSelector(selectLastName),
    location: useSelector(selectLocation),
    stream: useSelector(selectStream),
    profilePicture: useSelector(selectProfilePicture),
  });


  // update input changes
  const handleInputChange = (event) => {
    const { name, value, type } = event.target;
    setPersonalInfoData({ ...personalInfoData, [name]: value });
    setErrorMessage({ ...errorMessage, [name]: "" });

    if (type === "file" && name === "profilePicture") {
      const file = event.target.files[0];
      const reader = new FileReader();
      reader.onload = async () => {
        const base64Data = reader.result.split(",")[1];
        setPersonalInfoData({ ...personalInfoData, [name]: base64Data });
        dispatch(setProfilePicture(base64Data));
      };

      reader.readAsDataURL(file);
    };

    // set stream dependent competences when stream gets selected
    if (name === "stream") {
      const streamKey = value === 'TECHNICAL' ? "technical" : "business";
      axios
        .get(`${apiPathStreamSpecifics}/${streamKey}`)
        .then((response) => dispatch(setStreamDependentSkills(response.data.presetCompetences)))
        .catch((error) => console.error("Stream Specifics with " + streamKey + " could not be retrieved.", error));
    };
  };


  // clear form
  const handleClearForm = (event) => {
    event.preventDefault();

    toast.info("Cleared Form", {
      position: toast.POSITION.TOP_CENTER,
      autoClose: 2000,
      hideProgressBar: true,
      style: { background: '#ff9980' }
    });

    // clear local draft object
    setPersonalInfoData((prevPersonalInfoData) => ({
      ...prevPersonalInfoData,
      firstName: "",
      lastName: "",
      location: "",
      stream: "",
      profilePicture: null
    }));
  };


  // save data to store, set error messages, reset local variables
  const sendPersonalData = (event) => {
    event.preventDefault();

    // set error message if corresponding field is empty
    setErrorMessage((prevErrorMessage) => ({
      ...prevErrorMessage,
      firstName:
        personalInfoData.firstName.trim() === "" ? "Enter first name." : "",
      lastName:
        personalInfoData.lastName.trim() === "" ? "Enter last name." : "",
      location:
        personalInfoData.location.trim() === "" ? "Select location." : "",
      stream: personalInfoData.stream.trim() === "" ? "Select stream." : "",
      profilePicture:
        (personalInfoData.profilePicture === null && personalInfoData.location.trim() === "GERMANY") ? "Add profile picture." : "",
    }));

    const isPictureMandatory = personalInfoData.location === "GERMANY" ? true : false;

    // pass personal data to store
    if (
      personalInfoData.firstName !== "" &&
      personalInfoData.lastName !== "" &&
      personalInfoData.location !== "" &&
      personalInfoData.stream !== "" &&
      ((personalInfoData.profilePicture !== null && isPictureMandatory) || (!isPictureMandatory))
    ) {
      dispatch(setFirsName(personalInfoData.firstName));
      dispatch(setLastName(personalInfoData.lastName));
      dispatch(setLocation(personalInfoData.location));
      dispatch(setStream(personalInfoData.stream));
      dispatch(setProfilePicture(personalInfoData.profilePicture));

      toast.info("Added Personal Information", {
        position: toast.POSITION.TOP_CENTER,
        autoClose: 2000,
        hideProgressBar: true,
        style: { background: 'lightgreen' }
      });
    };

  };

  // form document
  return (
    <div>
      {/* Location */}
      <FormSelectMolecule
        id="location"
        name="location"
        value={personalInfoData.location}
        onChange={(e) => {
          handleInputChange(e);
          /* handleShowhide(e); */
        }}
        label="Location"
        options={["Germany", "International", "Poland"]}
        errorMessage={errorMessage.location}
      />

      {/* Stream */}
      <FormSelectMolecule
        id="stream"
        name="stream"
        value={personalInfoData.stream}
        onChange={handleInputChange}
        label="Stream"
        options={["Technical", "Business"]}
        errorMessage={errorMessage.stream}
      />

      {/* First Name */}
      <FormInputMolecule
        id="firstName"
        onChange={handleInputChange}
        type="text"
        name="firstName"
        placeholder="first name"
        value={personalInfoData.firstName}
        label="First Name"
        errorMessage={errorMessage.firstName}
        showCharCount={true}
      />

      {/* Last Name */}
      <FormInputMolecule
        id="lastName"
        onChange={handleInputChange}
        type="text"
        name="lastName"
        placeholder="last name"
        value={personalInfoData.lastName}
        label="Last Name"
        errorMessage={errorMessage.lastName}
        showCharCount={true}
      />

      {/* Profile Picture */}
      <ProfilePictureUploader
        onProfilePictureChange={handleInputChange}
        errorMessage={errorMessage.profilePicture}
      />


      {/*________________________ Submit Personal data __________________________________*/}
      <div className="row align-items-center text-center">
        <div className="col-auto ">
          <LinkButtonAtom
            textOnButton="Homepage"
            iconLeft={<FontAwesomeIcon icon={faArrowLeftLong} />}
            address="/"
            id="backHomepageButton"
          />
        </div>

        <div className="col">
          <ButtonAtom textOnButton="clear form" onClick={handleClearForm} look="btn btn-danger" id="personalDataClearButton"
          />

        </div>

        <div className="col">
          <ButtonAtom
            textOnButton="Save"
            onClick={sendPersonalData}
            look="btn btn-primary"
            id="personalDataSaveButton"
          />
        </div>

        <div className="col-auto">
          <LinkButtonAtom
            textOnButton="Experience"
            iconRight={<FontAwesomeIcon icon={faArrowRightLong} />}
            address="/experience"
            id="forwardExperienceButton"
          />
        </div>
      </div>
    </div>
  );
};

export default CVPersonalInfoFormComponent;
