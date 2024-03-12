import { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { addExperience, selectExperience } from "../../features/experienceSlice";
import { incrementExperienceIdCounter, selectIdCounter } from "../../features/idCounterSlice";
import {
  setJobTitle, setCompanyName, setCompanyPlace,
  setStartDate, setEndDate,
  addPositionFeature, clearPositionFeatures,
  selectDraftCompanyName, selectDraftCompanyPlace,
  selectDraftEndDate, selectDraftJobTitle,
  selectDraftPositionFeatures, selectDraftStartDate, selectDraftIsOngoing, toogleIsOngoing, resetIsOngoing, deletePositionFeature
} from "../../features/experienceDraftSlice";

/**
 * CVExperienceFormComponent
 *
 * The CVExperienceFormComponent features a form for capturing work experience details, including job title, company name, company place, start and end dates, and key skills.
 *
 * @component
 * @returns {JSX.Element} - React element
 *
 * @remarks
 * This component allows users to input details about their work experience.
 * - Users can add key skills related to the experience using the {@link ExperienceKeySkillComponent}.
 * - Upon successful submission, the experience details are added to the CV template, and users are directed to the "Education" page.
 *
 * @usedIn {@link FormInputMolecule}
 * @usedIn {@link StartEndDatePicker}
 * @usedIn {@link DraftKeyFeatureCardComponent}
 * @usedIn {@link ExperienceKeySkillComponent}
 * @usedIn {@link LinkButtonAtom}
 * @usedIn {@link ButtonAtom}
 */

import ExperienceKeySkillComponent from "./ExperienceKeySkillComponent";
import FormInputMolecule from "../Molecules/FormInputMolecule";
import ButtonAtom from "../Atoms/ButtonAtom";
import LinkButtonAtom from "../Atoms/LinkButtonAtom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowLeftLong } from '@fortawesome/free-solid-svg-icons';
import { faArrowRightLong } from '@fortawesome/free-solid-svg-icons';
import StartEndDatePicker from "../Molecules/StartEndDatePicker";
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import DraftKeyFeatureCardComponent from "../Cards/DraftKeyFeatureCardComponent";
import { selectInputRules } from "../../features/inputRulesSlice";

/**
 * CVExperienceFormComponent
 *
 * The CVExperienceFormComponent allows users to input and submit experience information.
 * Users can add experiences, and the component provides feedback on the max limit of experiences.
 *
 * @component
 * @returns {JSX.Element} - React element
 *
 * @remarks
 * This component utilizes the following features:
 * - The {@link FormInputMolecule} component for individual form input fields.
 * - Utilizes Redux state management from the {@link experienceSlice} and {@link idCounterSlice}.
 * - Integrates React Toastify for displaying informative messages to the user.
 *
 * @see {@link FormInputMolecule}
 * @see {@link experienceSlice}
 * @see {@link idCounterSlice}
 * @see {@link toast}
 *
 * @example
 * // Example usage of CVExperienceFormComponent
 * <CVExperienceFormComponent />
 */
const CVExperienceFormComponent = () => {

  const dispatch = useDispatch();

  const [startEndDatePickerKey, setStartEndDatePickerKey] = useState(0);

  const draftJobTitle = useSelector(selectDraftJobTitle);
  const draftCompanyName = useSelector(selectDraftCompanyName);
  const draftCompanyPlace = useSelector(selectDraftCompanyPlace);
  const draftStartDate = useSelector(selectDraftStartDate);
  const draftEndDate = useSelector(selectDraftEndDate);
  const draftIsOngoing = useSelector(selectDraftIsOngoing);
  const draftPositionFeatures = useSelector(selectDraftPositionFeatures);


  useEffect(() => {
    setExperienceData({
      jobTitle: draftJobTitle,
      companyName: draftCompanyName,
      companyPlace: draftCompanyPlace,
      startDate: convertStringToDate(draftStartDate),
      endDate: convertStringToDate(draftEndDate),
      isOngoing: draftIsOngoing,
      positionFeatures: draftPositionFeatures
    });

    setStartEndDatePickerKey((prevKey) => prevKey + 1);
  }, [draftJobTitle, draftCompanyName, draftCompanyPlace, draftStartDate, draftEndDate, draftIsOngoing, draftPositionFeatures]);

  // convert Date-Object to String (MM/yyyy)
  const convertDateToString = (inputDate) => {
    const DateObject = new Date(inputDate);
    const month = DateObject.getMonth() + 1;
    const year = DateObject.getFullYear();
    return `${month < 10 ? '0' : ''}${month}/${year}`;
  };

  // convert String (MM/yyyy) to Date-Object
  const convertStringToDate = (inputString) => {
    if (inputString === "" || typeof inputString !== 'string') {
      return null;
    };
    const [month, year] = inputString.split('/');
    const convertedDate = new Date(parseInt(year, 10), parseInt(month, 10) - 1);
    return convertedDate;
  };


  // error message
  const [errorMessage, setErrorMessage] = useState({
    jobTitle: "",
    companyName: "",
    companyPlace: "",
    startDate: "",
    endDate: "",
    positionFeatures: ""
  });

  // error message when max limit is reached
  const [errorMaxExperiences, setErrorMaxExperiences] = useState("");
  const [errorMaxKeySkills, setErrorMaxKeySkills] = useState("");

  // experience data
  const [experienceData, setExperienceData] = useState({
    jobTitle: useSelector(selectDraftJobTitle),
    companyName: useSelector(selectDraftCompanyName),
    companyPlace: useSelector(selectDraftCompanyPlace),
    startDate: convertStringToDate(useSelector(selectDraftStartDate)),
    endDate: convertStringToDate(useSelector(selectDraftEndDate)),
    isOngoing: useSelector(selectDraftIsOngoing),
    positionFeatures: useSelector(selectDraftPositionFeatures)
  });

  const experiences = useSelector(selectExperience);
  const numberEperiences = experiences ? experiences.length : 0;
  const numberDraftPositionFeatures = draftPositionFeatures ? draftPositionFeatures.length : 0;
  const [experienceId, setExperienceId] = useState(useSelector(selectIdCounter).experienceIdCounter);
  const maxNumberExperiences = useSelector(selectInputRules).maxExperience;
  const minNumberPositionFeatures = useSelector(selectInputRules).minPositionFeature;
  const maxNumberPositionFeatures = useSelector(selectInputRules).maxPositionFeature;


  // handle input changes _________________________________________________________________________
  // text input changes
  const handleInputChange = (event) => {
    const { name, value } = event.target;
    setErrorMessage({ ...errorMessage, [name]: "" });
    setExperienceData({ ...experienceData, [name]: value });
    if (name === "jobTitle") {
      dispatch(setJobTitle(value));
    };
    if (name === "companyName") {
      dispatch(setCompanyName(value));
    };
    if (name === "companyPlace") {
      dispatch(setCompanyPlace(value));
    };
  };

  // date input changes
  const handleStartDateChange = (date) => {
    setErrorMessage({ ...errorMessage, startDate: "" });
    setExperienceData({ ...experienceData, startDate: date });
    dispatch(setStartDate(convertDateToString(date)));
  };

  const handleEndDateChange = (date) => {
    setErrorMessage({ ...errorMessage, endDate: "" });
    setExperienceData({ ...experienceData, endDate: date });
    dispatch(setEndDate(convertDateToString(date)));
  };

  const handleOngoingChange = () => {
    setErrorMessage({ ...errorMessage, endDate: "" });
    dispatch(toogleIsOngoing());
    setExperienceData({ ...experienceData, isOngoing: !experienceData.isOngoing });
  };


  // add key feature
  const handleAddKeyFeature = (newKeySkill) => {
    if (numberDraftPositionFeatures >= maxNumberPositionFeatures) {
      setErrorMaxKeySkills(`You reached the max. number of position features for this experience (${maxNumberPositionFeatures}).`);
    } else {
      setExperienceData(prevState => ({
        ...prevState,
        positionFeatures: [...prevState.positionFeatures, newKeySkill]
      }));
      dispatch(addPositionFeature(newKeySkill));
    };
  };

  // delete key feature
  const handleDeleteKeyFeature = (id) => {
    dispatch(deletePositionFeature(id));
    setExperienceData(prevState => ({
      ...prevState,
      positionFeatures: [prevState.positionFeatures.filter((item) => item.id !== id)]
    }));
    setErrorMaxKeySkills("");
  };

  // clear form
  const handleClearForm = (event) => {
    event.preventDefault();

    toast.success("Cleared Form", {
      position: toast.POSITION.TOP_CENTER,
      autoClose: 3000,
      hideProgressBar: true,
      style: { background: 'grey', color: 'white' }
    });

    // clear store draft object
    dispatch(setJobTitle(""));
    dispatch(setCompanyName(""));
    dispatch(setCompanyPlace(""));
    dispatch(setStartDate(""));
    dispatch(setEndDate(""));
    dispatch(resetIsOngoing());
    dispatch(clearPositionFeatures());

    // clear local draft object
    setExperienceData((prevExperienceData) => ({
      ...prevExperienceData,
      jobTitle: "",
      companyName: "",
      companyPlace: "",
      startDate: null,
      endDate: null,
      isOngoing: false,
      positionFeatures: []
    }));
  };


  // save data to store, set error messages, reset local variables ________________________________
  const sendExperienceData = (event) => {
    event.preventDefault();

    if (numberEperiences >= maxNumberExperiences) {
      setErrorMaxExperiences(`You reached the max. number of experiences (${maxNumberExperiences}).`);
    } else {

      // set error message if corresponding field is empty
      setErrorMessage((prevErrorMessage) => ({
        ...prevErrorMessage,
        jobTitle: experienceData.jobTitle.trim() === "" ? "Provide a job title." : "",
        companyName: experienceData.companyName.trim() === "" ? "Provide a company name." : "",
        companyPlace: experienceData.companyPlace.trim() === "" ? "Provide a company place." : "",
        startDate: experienceData.startDate === null ? "Provide a start date." : "",
        endDate: (experienceData.endDate === null && !experienceData.isOngoing) ? "Provide an end date." : "",
        positionFeatures: experienceData.positionFeatures.length < minNumberPositionFeatures ? `Provide at least ${minNumberPositionFeatures} position feature.` : ""
      }));

      // pass experience data to cv template
      if (experienceData.jobTitle !== "" &&
        experienceData.companyName !== "" &&
        experienceData.companyPlace !== "" &&
        experienceData.startDate !== null &&
        (experienceData.endDate !== null || experienceData.isOngoing) &&
        experienceData.positionFeatures.length > 0) {

        setExperienceId(experienceId + 1);

        dispatch(addExperience({
          id: experienceId,
          jobTitle: experienceData.jobTitle,
          companyName: experienceData.companyName,
          companyPlace: experienceData.companyPlace,
          startDate: convertDateToString(experienceData.startDate),
          endDate: experienceData.isOngoing ? "ongoing" : convertDateToString(experienceData.endDate),
          positionFeatures: experienceData.positionFeatures.map((item) => item.feature)
        }));

        dispatch(incrementExperienceIdCounter());

        toast.success("Added Experience", {
          position: toast.POSITION.TOP_CENTER,
          autoClose: 3000,
          hideProgressBar: true,
          style: { background: 'grey', color: 'white' }
        });

        // clear store draft object
        dispatch(setJobTitle(""));
        dispatch(setCompanyName(""));
        dispatch(setCompanyPlace(""));
        dispatch(setStartDate(""));
        dispatch(setEndDate(""));
        dispatch(resetIsOngoing());
        dispatch(clearPositionFeatures());

        // clear local draft object
        setExperienceData((prevExperienceData) => ({
          ...prevExperienceData,
          jobTitle: "",
          companyName: "",
          companyPlace: "",
          startDate: null,
          endDate: null,
          isOngoing: false,
          positionFeatures: []
        }));
        setErrorMaxKeySkills("");
      };
    };
  };


  // form document ________________________________________________________________________________
  return (
    <div>
      {/*_____________________________________ Job Title _______________________________________*/}
      <FormInputMolecule
        id="jobTitle"
        onChange={handleInputChange}
        type="text"
        name="jobTitle"
        placeholder="job title"
        value={useSelector(selectDraftJobTitle)}
        label="Job title"
        errorMessage={errorMessage.jobTitle}
        showCharCount={true}
      />

      {/*___________________________________ Company Name ______________________________________*/}
      <FormInputMolecule
        id="companyName"
        onChange={handleInputChange}
        type="text"
        name="companyName"
        placeholder="company name"
        value={useSelector(selectDraftCompanyName)}
        label="Company name"
        errorMessage={errorMessage.companyName}
        showCharCount={true}
      />

      {/*___________________________________ Company Place _____________________________________*/}
      <FormInputMolecule
        id="companyPlace"
        onChange={handleInputChange}
        type="text"
        name="companyPlace"
        placeholder="company place"
        value={useSelector(selectDraftCompanyPlace)}
        label="Company place"
        errorMessage={errorMessage.companyPlace}
        showCharCount={true}
      />

      {/* ____________________________ Start-/ End- Date Picker _______________________________ */}
      <StartEndDatePicker
        key={startEndDatePickerKey}
        selectedStartDate={convertStringToDate(useSelector(selectDraftStartDate))}
        selectedEndDate={convertStringToDate(useSelector(selectDraftEndDate))}
        callbackStartDateChange={handleStartDateChange}
        callbackEndDateChange={handleEndDateChange}
        callbackOngoingChange={handleOngoingChange}
        isOngoing={useSelector(selectDraftIsOngoing)}
        errorMessageStartDate={errorMessage.startDate}
        errorMessageEndDate={errorMessage.endDate}
      />

      {/*__________________________________ Key Skills _________________________________________*/}
      <div id="key-skills">
        <ul>
          {draftPositionFeatures ? draftPositionFeatures.map((keySkill) => (
            <li key={keySkill.id}>
              <DraftKeyFeatureCardComponent
                elementType="KeyPositionFeature"
                keyFeature={keySkill.feature}
                id={keySkill.id}
                deleteKeyFeature={handleDeleteKeyFeature}
              />
            </li>
          )) : ""}
        </ul>
        <ExperienceKeySkillComponent callback={handleAddKeyFeature} />
        {errorMessage.positionFeatures && <p className="error-message">{errorMessage.positionFeatures}</p>}
        {errorMaxKeySkills && <p className="error-message">{errorMaxKeySkills}</p>}
      </div>

      {/*_______________ Back-button | Clear Form | Submit | Next-button _______________________*/}
      {errorMaxExperiences && <p className="error-message">{errorMaxExperiences}</p>}

      <div className="container d-grid gap-2 d-lg-flex  justify-content-lg-center">
        <LinkButtonAtom
          textOnButton="Personal Info"
          iconLeft={<FontAwesomeIcon icon={faArrowLeftLong} />}
          address="/personal-info"
          id="backPersonalInfoButton"
        />

        <ButtonAtom
          textOnButton="clear form"
          onClick={handleClearForm}
          look="btn btn-danger col-lg-3"
          id="experienceClearButton"
        />

        <ButtonAtom
          textOnButton="Add experience"
          onClick={sendExperienceData}
          look="btn btn-primary col-lg-3"
          id="experienceSaveButton"
        />

        <LinkButtonAtom
          textOnButton="Education"
          iconRight={<FontAwesomeIcon icon={faArrowRightLong} />}
          address="/education"
          id="forwardEducationButton"
        />
      </div>
    </div>
  );
};

export default CVExperienceFormComponent;
