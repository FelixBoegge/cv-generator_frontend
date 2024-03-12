import { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { addEducation, selectEducation } from "../../features/educationSlice";
import { incrementEducationIdCounter, selectIdCounter } from "../../features/idCounterSlice";
import {
  setDegree, setStudyTitle, setUniversityName, setUniversityPlace,
  setThesisTitle, setStartDate, setEndDate,
  addKeyModule, clearKeyModules,
  selectDraftDegree, selectDraftStudyTitle,
  selectDraftUniversityName, selectDraftUniversityPlace,
  selectDraftThesisTitle, selectDraftStartDate,
  selectDraftEndDate, selectDraftKeyModules, selectDraftIsOngoing, toogleIsOngoing, resetIsOngoing, deleteKeyModule
} from "../../features/educationDraftSlice";

/**
 * CVEducationFormComponent
 *
 * The CVEducationFormComponent allows users to input and submit education information.
 * It includes various form inputs for academic degree, study title, university details, thesis title,
 * start and end dates, and key modules.
 * Users can navigate between different sections of the CV using back, clear, and next buttons.
 *
 * @component
 * @returns {JSX.Element} - React element
 *
 * @remarks
 * This component utilizes several subcomponents and features:
 * - The {@link FormInputMolecule} component for individual form input fields.
 * - The {@link EducationKeyModuleComponent} component for managing key modules.
 * - The {@link StartEndDatePicker} component for selecting start and end dates.
 * - The {@link ButtonAtom} and {@link LinkButtonAtom} components for various button actions.
 * - Utilizes Redux state management for handling and storing education-related data.
 * - Integrates React Toastify for displaying informative messages to the user.
 * - The education data is validated, and error messages are displayed for missing or invalid information.
 *
 * @see {@link FormInputMolecule}
 * @see {@link EducationKeyModuleComponent}
 * @see {@link StartEndDatePicker}
 * @see {@link ButtonAtom}
 * @see {@link LinkButtonAtom}
 */

import EducationKeyModuleComponent from "./EducationKeyModuleComponent";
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


const CVEducationFormComponent = () => {

  const dispatch = useDispatch();

  const [startEndDatePickerKey, setStartEndDatePickerKey] = useState(0);

  const draftDegree = useSelector(selectDraftDegree);
  const draftStudyTitle = useSelector(selectDraftStudyTitle);
  const draftUniversityName = useSelector(selectDraftUniversityName);
  const draftUniversityPlace = useSelector(selectDraftUniversityPlace);
  const draftThesisTitle = useSelector(selectDraftThesisTitle);
  const draftStartDate = useSelector(selectDraftStartDate);
  const draftEndDate = useSelector(selectDraftEndDate);
  const draftIsOngoing = useSelector(selectDraftIsOngoing);
  const draftKeyModules = useSelector(selectDraftKeyModules);

  useEffect(() => {
    setEducationData({
      degree: draftDegree,
      studyTitle: draftStudyTitle,
      universityName: draftUniversityName,
      universityPlace: draftUniversityPlace,
      startDate: convertStringToDate(draftStartDate),
      endDate: convertStringToDate(draftEndDate),
      isOngoing: draftIsOngoing,
      thesisTitle: draftThesisTitle,
      keyModules: draftKeyModules
    });

    setStartEndDatePickerKey((prevKey) => prevKey + 1);
  }, [draftDegree, draftStudyTitle, draftUniversityName, draftUniversityPlace, draftStartDate, draftEndDate, draftIsOngoing, draftThesisTitle, draftKeyModules]);

  /**
  * Converts Date-Object to String (MM/yyyy).
  *
  * @param {Date} inputDate - The input Date object.
  * @returns {string} - The formatted date string (MM/yyyy).
  */
  const convertDateToString = (inputDate) => {
    const DateObject = new Date(inputDate);
    const month = DateObject.getMonth() + 1;
    const year = DateObject.getFullYear();
    return `${month < 10 ? '0' : ''}${month}/${year}`;
  };

  /**
  * Converts String (MM/yyyy) to Date-Object.
  *
  * @param {string} inputString - The input date string (MM/yyyy).
  * @returns {Date|null} - The converted Date object or null if the input is empty.
  */
  const convertStringToDate = (inputString) => {
    if (inputString === "") {
      return null;
    };
    const [month, year] = inputString.split('/');
    const convertedDate = new Date(parseInt(year, 10), parseInt(month, 10) - 1);
    return convertedDate;
  };


  // error message
  const [errorMessage, setErrorMessage] = useState({
    degree: "",
    studyTitle: "",
    universityName: "",
    universityPlace: "",
    startDate: "",
    endDate: "",
    thesisTitle: "",
    keyModules: ""
  });

  // error message when max limit is reached
  const [errorMaxEducations, setErrorMaxEducations] = useState("");
  const [errorMaxKeyModules, setErrorMaxKeyModules] = useState("");


  // education data
  const [educationData, setEducationData] = useState({
    degree: useSelector(selectDraftDegree),
    studyTitle: useSelector(selectDraftStudyTitle),
    universityName: useSelector(selectDraftUniversityName),
    universityPlace: useSelector(selectDraftUniversityPlace),
    startDate: convertStringToDate(useSelector(selectDraftStartDate)),
    endDate: convertStringToDate(useSelector(selectDraftEndDate)),
    isOngoing: useSelector(selectDraftIsOngoing),
    thesisTitle: useSelector(selectDraftThesisTitle),
    keyModules: useSelector(selectDraftKeyModules)
  });

  const educations = useSelector(selectEducation);
  const numberEducations = educations ? educations.length : 0;
  const numberDraftKeyModules = draftKeyModules ? draftKeyModules.length : 0;
  const [educationId, setEducationId] = useState(useSelector(selectIdCounter).educationIdCounter);
  const maxNumberEducations = useSelector(selectInputRules).maxEducation;
  const minNumberKeyModules = useSelector(selectInputRules).minKeyModule;
  const maxNumberKeyModules = useSelector(selectInputRules).maxKeyModule;

  /**
   * Handles input changes for text inputs (degree, study title, university name, etc.).
   *
   * @param {object} event - The input change event.
   * @param {string} event.target.name - The name of the input field.
   * @param {string} event.target.value - The value entered in the input field.
   * @returns {void}
   */
  const handleInputChange = (event) => {
    const { name, value } = event.target;
    setErrorMessage({ ...errorMessage, [name]: "" });
    setEducationData({ ...educationData, [name]: value });
    if (name === "degree") {
      dispatch(setDegree(value));
    };
    if (name === "studyTitle") {
      dispatch(setStudyTitle(value));
    };
    if (name === "universityName") {
      dispatch(setUniversityName(value));
    };
    if (name === "universityPlace") {
      dispatch(setUniversityPlace(value));
    };
    if (name === "thesisTitle") {
      dispatch(setThesisTitle(value));
    };
  };

  /**
   * Handles start date change in the StartEndDatePicker component.
   *
   * @param {Date} date - The selected start date.
   * @returns {void}
   */
  const handleStartDateChange = (date) => {
    setErrorMessage({ ...errorMessage, startDate: "" });
    setEducationData({ ...educationData, startDate: date });
    dispatch(setStartDate(convertDateToString(date)));
  };

  /**
   * Handles end date change in the StartEndDatePicker component.
   *
   * @param {Date} date - The selected end date.
   * @returns {void}
   */
  const handleEndDateChange = (date) => {
    setErrorMessage({ ...errorMessage, endDate: "" });
    setEducationData({ ...educationData, endDate: date });
    dispatch(setEndDate(convertDateToString(date)));
  };

  /**
   * Handles the change in the "Ongoing" checkbox in the StartEndDatePicker component.
   *
   * @returns {void}
   */
  const handleOngoingChange = () => {
    setErrorMessage({ ...errorMessage, endDate: "" });
    dispatch(toogleIsOngoing());
    setEducationData({ ...educationData, isOngoing: !educationData.isOngoing });
  };


  /**
   * Handles the addition of a key module.
   *
   * @param {object} newKeyModule - The new key module to be added.
   * @returns {void}
   */
  const handleAddKeyModule = (newKeyModule) => {
    if (numberDraftKeyModules >= maxNumberKeyModules) {
      setErrorMaxKeyModules(`You reached the max. number of key modules for this education (${maxNumberKeyModules}).`);
    } else {
      setEducationData(prevState => ({
        ...prevState,
        keyModules: [...prevState.keyModules, newKeyModule]
      }));
      dispatch(addKeyModule(newKeyModule));
    };
  };

  /**
   * Handles the deletion of a key module.
   *
   * @param {number} id - The ID of the key module to be deleted.
   * @returns {void}
   */
  const handleDeleteKeyModule = (id) => {
    dispatch(deleteKeyModule(id));
    setEducationData(prevState => ({
      ...prevState,
      keyModules: [prevState.keyModules.filter((item) => item.id !== id)]
    }));
    setErrorMaxKeyModules("");
  };

  /**
  * Clears the form by resetting Redux store and local state.
  *
  * @param {object} event - The form submission event.
  * @returns {void}
  */
  const handleClearForm = (event) => {
    event.preventDefault();

    toast.success("Cleared Form", {
      position: toast.POSITION.TOP_CENTER,
      autoClose: 3000,
      hideProgressBar: true,
      style: { background: 'grey', color: 'white' }
    });

    // clear store draft object
    dispatch(setDegree(""));
    dispatch(setStudyTitle(""));
    dispatch(setUniversityName(""));
    dispatch(setUniversityPlace(""));
    dispatch(setThesisTitle(""));
    dispatch(setStartDate(""));
    dispatch(setEndDate(""));
    dispatch(resetIsOngoing());
    dispatch(clearKeyModules());

    // clear local draft object
    setEducationData((prevEducationData) => ({
      ...prevEducationData,
      degree: "",
      studyTitle: "",
      universityName: "",
      universityPlace: "",
      startDate: null,
      endDate: null,
      thesisTitle: "",
      isOngoing: false,
      keyModules: []
    }));
  };


  /**
   * Saves education data to the store, sets error messages, and resets local variables.
   *
   * @param {object} event - The form submission event.
   * @returns {void}
   */
  const sendEducationData = (event) => {
    event.preventDefault();

    if (numberEducations >= maxNumberEducations) {
      setErrorMaxEducations(`You reached the max. number of educations (${maxNumberEducations}).`);
    } else {

      // set error message if corresponding field is empty
      setErrorMessage((prevErrorMessage) => ({
        ...prevErrorMessage,
        degree: educationData.degree.trim() === "" ? "Provide an academic degree." : "",
        studyTitle: educationData.studyTitle.trim() === "" ? "Provide a study title." : "",
        universityName: educationData.universityName.trim() === "" ? "Provide a university name." : "",
        universityPlace: educationData.universityPlace.trim() === "" ? "Provide a university place." : "",
        startDate: educationData.startDate === null ? "Provide a start date." : "",
        endDate: (educationData.endDate === null && !educationData.isOngoing) ? "Provide an end date." : "",
        thesisTitle: educationData.thesisTitle.trim() === "" ? "Provid a thesis title." : "",
        keyModules: educationData.keyModules.length < minNumberKeyModules ? `Provide at least ${minNumberKeyModules} key module.` : ""
      }));

      // pass experience data to cv template
      if (educationData.degree !== "" &&
        educationData.studyTitle !== "" &&
        educationData.universityName !== "" &&
        educationData.universityPlace !== "" &&
        educationData.startDate !== null &&
        (educationData.endDate !== null || educationData.isOngoing) &&
        educationData.thesisTitle !== "" &&
        educationData.keyModules.length > 0) {

        setEducationId(educationId + 1);

        dispatch(addEducation({
          id: educationId,
          degree: educationData.degree,
          studyTitle: educationData.studyTitle,
          universityName: educationData.universityName,
          universityPlace: educationData.universityPlace,
          startDate: convertDateToString(educationData.startDate),
          endDate: educationData.isOngoing ? "ongoing" : convertDateToString(educationData.endDate),
          thesisTitle: educationData.thesisTitle,
          keyModules: educationData.keyModules.map((item) => item.feature)
        }));

        dispatch(incrementEducationIdCounter());

        toast.success("Added Education", {
          position: toast.POSITION.TOP_CENTER,
          autoClose: 3000,
          hideProgressBar: true,
          style: { background: 'grey', color: 'white' }
        });

        // clear store draft object
        dispatch(setDegree(""));
        dispatch(setStudyTitle(""));
        dispatch(setUniversityName(""));
        dispatch(setUniversityPlace(""));
        dispatch(setThesisTitle(""));
        dispatch(setStartDate(""));
        dispatch(setEndDate(""));
        dispatch(resetIsOngoing());
        dispatch(clearKeyModules());

        // clear local draft object
        setEducationData((prevEducationData) => ({
          ...prevEducationData,
          degree: "",
          studyTitle: "",
          universityName: "",
          universityPlace: "",
          startDate: null,
          endDate: null,
          isOngoing: false,
          thesisTitle: "",
          keyModules: []
        }));
        setErrorMaxKeyModules("");
      };
    };
  };


  // form document ________________________________________________________________________________
  return (
    <div>
      {/*_________________________________________ Degree ______________________________________*/}
      <FormInputMolecule
        id="degree"
        onChange={handleInputChange}
        type="text"
        name="degree"
        placeholder="degree"
        value={useSelector(selectDraftDegree)}
        label="Degree"
        errorMessage={errorMessage.degree}
        showCharCount={true}
      />

      {/*______________________________________ Study Title ____________________________________*/}
      <FormInputMolecule
        id="studyTitle"
        onChange={handleInputChange}
        type="text"
        name="studyTitle"
        placeholder="study title"
        value={useSelector(selectDraftStudyTitle)}
        label="Study title"
        errorMessage={errorMessage.studyTitle}
        showCharCount={true}
      />

      {/*___________________________________ University Name ___________________________________*/}
      <FormInputMolecule
        id="universityName"
        onChange={handleInputChange}
        type="text"
        name="universityName"
        placeholder="university name"
        value={useSelector(selectDraftUniversityName)}
        label="University name"
        errorMessage={errorMessage.universityName}
        showCharCount={true}
      />

      {/*___________________________________ University Place __________________________________*/}
      <FormInputMolecule
        id="universityPlace"
        onChange={handleInputChange}
        type="text"
        name="universityPlace"
        placeholder="university place"
        value={useSelector(selectDraftUniversityPlace)}
        label="University place"
        errorMessage={errorMessage.universityPlace}
      />

      {/*____________________________________ Thesis Title _____________________________________*/}
      <FormInputMolecule
        id="thesisTitle"
        onChange={handleInputChange}
        type="text"
        name="thesisTitle"
        placeholder="thesis title"
        value={useSelector(selectDraftThesisTitle)}
        label="Thesis title"
        errorMessage={errorMessage.thesisTitle}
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

      {/*____________________________________ Key Modules ______________________________________*/}
      <div id="key-modules">
        <ul>
          {draftKeyModules ? draftKeyModules.map((keyModule) => (
            <li key={keyModule.id}>
              <DraftKeyFeatureCardComponent
                elementType="KeyModule"
                keyFeature={keyModule.feature}
                id={keyModule.id}
                deleteKeyFeature={handleDeleteKeyModule}
              />
            </li>
          )) : ""}
        </ul>
        <EducationKeyModuleComponent callback={handleAddKeyModule} />
        {errorMessage.keyModules && <p className="error-message">{errorMessage.keyModules}</p>}
        {errorMaxKeyModules && <p className="error-message">{errorMaxKeyModules}</p>}
      </div>

      {/*_______________ Back-button | Clear Form | Submit | Next-button _______________________*/}
      {errorMaxEducations && <p className="error-message">{errorMaxEducations}</p>}

      <div className="container d-grid gap-2 d-lg-flex  justify-content-lg-center">
        <LinkButtonAtom
          textOnButton="Experience"
          iconLeft={<FontAwesomeIcon icon={faArrowLeftLong} />}
          address="/experience"
          id="backExperienceButton"
        />

        <ButtonAtom textOnButton="clear form" onClick={handleClearForm} look="btn btn-danger col-lg-3" id="educationClearButton" />

        <ButtonAtom textOnButton="Add education" onClick={sendEducationData} look="btn btn-primary col-lg-3" id="educationSaveButton" />

        <LinkButtonAtom
          textOnButton="Skills"
          iconRight={<FontAwesomeIcon icon={faArrowRightLong} />}
          address="/skills"
          id="forwardSkillsButton"
        />
      </div>
    </div>
  );
};

export default CVEducationFormComponent;
