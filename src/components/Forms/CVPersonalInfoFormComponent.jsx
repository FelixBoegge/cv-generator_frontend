import { useEffect, useState } from "react";
import { useSelector, useDispatch } from "react-redux/";
import {
  setLocation,
  setStream,
  setProfilePicture,
  selectLocation,
  selectStream,
  selectProfilePicture,
} from "../../features/personalInfoSlice";

import {
  setMaxCertificate, setMaxCompetence, setMaxEducation, setMaxExperience, setMaxInterest,
  setMaxKeyModule, setMaxLanguage, setMaxPositionFeature, setMinCertificate, setMinCompetence,
  setMinEducation, setMinExperience, setMinInterest, setMinKeyModule, setMinLanguage, setMinPositionFeature, setPictureMandatoriness
} from "../../features/minMaxNumberInputSlice";

import { selectPictureMandatoriness } from "../../features/minMaxNumberInputSlice";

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

  const locationPath = "http://localhost:8088/api/v1/location";
  const streamPath = "http://localhost:8088/api/v1/stream";

  const dispatch = useDispatch();

  // options for location and stream from database
  const [locationOptions, setLocationOptions] = useState([]);
  const [streamOptions, setStreamOptions] = useState([]);

  // error message
  const [errorMessage, setErrorMessage] = useState({
    location: "",
    stream: ""
  });

  // personal data
  const [locationDraft, setLocationDraft] = useState(useSelector(selectLocation));
  const [streamDraft, setStreamDraft] = useState(useSelector(selectStream));


  useEffect(() => {
    axios.get(locationPath, {
      headers: {
        'Content-Type': 'application/json'
      },
    })
      .then((response) => setLocationOptions(response.data))   
      .catch((error) => console.error("Possible locations could not be retrieved.", error));
  }, []);

  useEffect(() => {
    axios.get(streamPath, {
      headers: {
        'Content-Type': 'application/json'
      },
    })
      .then((response) => setStreamOptions(response.data))
      .catch((error) => console.error("Possible streams could not be retrieved.", error));
  }, []);

  useEffect(() => {
    dispatch(setLocation(locationDraft));
    dispatch(setStream(streamDraft));
  }, [locationDraft, streamDraft]);


  // update input changes
  const handleInputChange = (event) => {
    const { name, value } = event.target;
    setErrorMessage({ ...errorMessage, [name]: "" });


    /* if (type === "file" && name === "profilePicture") {
      const file = event.target.files[0];
      const reader = new FileReader();
      reader.onload = async () => {
        const base64Data = reader.result.split(",")[1];
        setPersonalInfoData({ ...personalInfoData, [name]: base64Data });
        dispatch(setProfilePicture(base64Data));
      };

      reader.readAsDataURL(file);
    }; */

    // set rules for inputs when location gets selected
    if (name === "location") {
      setLocationDraft(value.toLowerCase());
      const setOfRulesLocation = locationOptions.find((option) => option.locationName === value.toLowerCase());

      dispatch(setMinExperience(setOfRulesLocation.minExperience));
      dispatch(setMaxExperience(setOfRulesLocation.maxExperience));
      dispatch(setMinEducation(setOfRulesLocation.minEducation));
      dispatch(setMaxEducation(setOfRulesLocation.maxEducation));
      dispatch(setMinPositionFeature(setOfRulesLocation.minPositionFeature));
      dispatch(setMaxPositionFeature(setOfRulesLocation.maxPositionFeature));
      dispatch(setMinKeyModule(setOfRulesLocation.minKeyModule));
      dispatch(setMaxKeyModule(setOfRulesLocation.maxKeyModule));
      dispatch(setMinCompetence(setOfRulesLocation.minCompetence));
      dispatch(setMaxCompetence(setOfRulesLocation.maxCompetence));
      dispatch(setMinCertificate(setOfRulesLocation.minCertificate));
      dispatch(setMaxCertificate(setOfRulesLocation.maxCertificate));
      dispatch(setMinLanguage(setOfRulesLocation.minLanguage));
      dispatch(setMaxLanguage(setOfRulesLocation.maxLanguage));
      dispatch(setMinInterest(setOfRulesLocation.minInterest));
      dispatch(setMaxInterest(setOfRulesLocation.maxInterest));
      dispatch(setPictureMandatoriness(setOfRulesLocation.pictureMandatory));
    }

    // set stream dependent competences when stream gets selected
    if (name === "stream") {
      setStreamDraft(value.toLowerCase());
      const streamDependentCompetences = streamOptions.find((option) => option.streamName === value.toLowerCase());

      dispatch(setStreamDependentSkills(streamDependentCompetences.presetCompetences));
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
    setLocationDraft("");
    setStreamDraft("");
  };


  // save data to store, set error messages, reset local variables
  const sendPersonalData = (event) => {
    event.preventDefault();

    // set error message if corresponding field is empty
    setErrorMessage((prevErrorMessage) => ({
      ...prevErrorMessage,
      location: locationDraft.trim() === "" ? "Select location." : "",
      stream: streamDraft.trim() === "" ? "Select stream." : ""
    }));

    // pass personal data to store
    if (locationDraft !== "" && streamDraft !== "") {
      dispatch(setLocation(locationDraft));
      dispatch(setStream(streamDraft));

      toast.info("Added Personal Information", {
        position: toast.POSITION.TOP_CENTER,
        autoClose: 2000,
        hideProgressBar: true,
        style: { background: 'lightgreen' }
      });
    };

  };

// Function to capitalize the first letter of a string
const capitalizeFirstLetter = (str) => {
  return str ? str.charAt(0).toUpperCase() + str.slice(1) : ''; // Check if str is defined before using charAt
};

  // form document
  return (
    <div>
      {/* Location */}
      <FormSelectMolecule
        id="location"
        name="location"
        value={locationDraft}
        onChange={handleInputChange}
        label="Location"
        //options={locationOptions.map((location) => location.locationName.charAt(0).toUpperCase() + location.locationName.slice(1))}
        options={locationOptions.map((location) => capitalizeFirstLetter(location.locationName))}  
        errorMessage={errorMessage.location}
      />

      {/* Stream */}
      <FormSelectMolecule
        id="stream"
        name="stream"
        value={streamDraft}
        onChange={handleInputChange}
        label="Stream"
        //options={streamOptions.map((stream) => stream.streamName.charAt(0).toUpperCase() + stream.streamName.slice(1))}
        options={streamOptions.map((stream) => capitalizeFirstLetter(stream.streamName))}
        errorMessage={errorMessage.stream}
      />

      {/* Profile Picture */}
      {/* <ProfilePictureUploader
        onProfilePictureChange={handleInputChange}
        errorMessage={errorMessage.profilePicture}
      /> */}


      {/*________________________ Submit Personal data __________________________________*/}
      <div className="container d-grid gap-2 d-lg-flex  justify-content-lg-center">
        <LinkButtonAtom
          textOnButton="Homepage"
          iconLeft={<FontAwesomeIcon icon={faArrowLeftLong} />}
          address="/"
          id="backHomepageButton"
        />

        <ButtonAtom
          textOnButton="clear form"
          onClick={handleClearForm}
          look="btn btn-danger col-lg-3"
          id="personalDataClearButton"
        />

        <ButtonAtom
          textOnButton="Save"
          onClick={sendPersonalData}
          look="btn btn-primary col-lg-3"
          id="personalDataSaveButton"
        />

        <LinkButtonAtom
          textOnButton="Experience"
          iconRight={<FontAwesomeIcon icon={faArrowRightLong} />}
          address="/experience"
          id="forwardExperienceButton"
        />

      </div>
    </div>
  );
};

export default CVPersonalInfoFormComponent;
