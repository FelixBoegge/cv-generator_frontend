import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { addEducation, selectEducation } from "../../features/educationSlice";
import { incrementEducationIdCounter, selectIdCounter } from "../../features/idCounterSlice";
import {
  setDegree, setStudyTitle, setUniversityName, setUniversityPlace,
  setThesisTitle, setStartDate, setEndDate,
  setKeyModules, addKeyModule, clearKeyModules,
  selectDraftDegree, selectDraftStudyTitle,
  selectDraftUniversityName, selectDraftUniversityPlace,
  selectDraftThesisTitle, selectDraftStartDate,
  selectDraftEndDate, selectDraftKeyModules
} from "../../features/educationDraftSlice";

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


const CVEducationFormComponent = () => {

  const dispatch = useDispatch();


  // convert Date-Object to String (MM/yyyy)
  const convertDateToString = (inputDate) => {
    const DateObject = new Date(inputDate);
    const month = DateObject.getMonth() + 1;
    const year = DateObject.getFullYear();
    return `${month < 10 ? '0' : ''}${month}/${year}`;
  };

  // convert String (MM/yyyy) to Date-Object
  const convertStringToDate = (inputString) => {
    if (inputString === "") {
      return null;
    };
    const [month, year] = inputString.split('/');
    const convertedDate = new Date(parseInt(year, 10), parseInt(month, 10) -1);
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
    thesisTitle: ""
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
    thesisTitle: useSelector(selectDraftThesisTitle),
    keyModules: useSelector(selectDraftKeyModules)
  });

  // education key modules data
  const [educationKeyModuleList, setEducationKeyModuleList] = useState([]);

  const numberEducations = useSelector(selectEducation).length;
  const numberDraftKeyModules = useSelector(selectDraftKeyModules).length;
  const [educationId, setEducationId] = useState(useSelector(selectIdCounter).educationIdCounter);


  // handle input changes _________________________________________________________________________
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

  const handleStartDateChange = (date) => {
    setErrorMessage({ ...errorMessage, startDate: "" });
    setEducationData({ ...educationData, startDate: date });
    dispatch(setStartDate(convertDateToString(date))); 
  };

  const handleEndDateChange = (date) => {
    setErrorMessage({ ...errorMessage, endDate: "" });
    setEducationData({ ...educationData, endDate: date });
    dispatch(setEndDate(convertDateToString(date)));
  };


  // add EducationKeyModule to Education __________________________________________________________
  const addEducationKeyModulelToList = (newKeyModule) => {
    if (numberDraftKeyModules >= 3) {
      setErrorMaxKeyModules("You reached the max. number of key features for this education.");
    } else {
      setEducationKeyModuleList([...educationKeyModuleList, newKeyModule]);
      dispatch(addKeyModule(newKeyModule));
    };
  };


  // save data to store, set error messages, reset local variables ________________________________
  const sendEducationData = (event) => {
    event.preventDefault();

    if (numberEducations >= 3) {
      setErrorMaxEducations("You reached the max. number of educations.");
    } else {
      let tmpEducationData = {
        ...educationData,
        keyModules: educationKeyModuleList
      };
      setEducationData(tmpEducationData);

      // set error message if corresponding field is empty
      setErrorMessage((prevErrorMessage) => ({
        ...prevErrorMessage,
        degree: educationData.degree.trim() === "" ? "Provide an academic degree." : "",
        studyTitle: educationData.studyTitle.trim() === "" ? "Provide a study title." : "",
        universityName: educationData.universityName.trim() === "" ? "Provide a university name." : "",
        universityPlace: educationData.universityPlace.trim() === "" ? "Provide a university place." : "",
        startDate: educationData.startDate === null ? "Provide a start date." : "",
        endDate: educationData.endDate === null ? "Provide an end date." : "",
        thesisTitle: educationData.thesisTitle.trim() === "" ? "Provid a thesis title." : "",
      }));

      // pass experience data to cv template
      if (educationData.degree !== "" &&
        educationData.studyTitle !== "" &&
        educationData.universityName !== "" &&
        educationData.universityPlace !== "" &&
        educationData.startDate !== null &&
        educationData.endDate !== null &&
        educationData.thesisTitle !== "") {

        setEducationId(educationId + 1);

        dispatch(addEducation({
          id: educationId,
          degree: educationData.degree,
          studyTitle: educationData.studyTitle,
          universityName: educationData.universityName,
          universityPlace: educationData.universityPlace,
          startDate: convertDateToString(educationData.startDate),
          endDate: convertDateToString(educationData.endDate),
          thesisTitle: educationData.thesisTitle,
          keyModules: educationKeyModuleList
          //keyModules: educationData.keyModules
        }));

        dispatch(incrementEducationIdCounter());
        
        toast.info("Added Education", {
          position: toast.POSITION.TOP_CENTER,
          autoClose: 2000,
          hideProgressBar: true,
          style: { background: 'lightgreen' }
        });

        // clear store draft object
        dispatch(setDegree(""));
        dispatch(setStudyTitle(""));
        dispatch(setUniversityName(""));
        dispatch(setUniversityPlace(""));
        dispatch(setStudyTitle(""));
        dispatch(setStartDate(""));
        dispatch(setEndDate(""));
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
          keyModules: []
        }));
        setEducationKeyModuleList([]);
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
        value={educationData.degree}
        label="Degree"
        errorMessage={errorMessage.degree}
      />

      {/*______________________________________ Study Title ____________________________________*/}
      <FormInputMolecule
        id="studyTitle"
        onChange={handleInputChange}
        type="text"
        name="studyTitle"
        placeholder="study title"
        value={educationData.studyTitle}
        label="Study title"
        errorMessage={errorMessage.studyTitle}
      />

      {/*___________________________________ University Name ___________________________________*/}
      <FormInputMolecule
        id="universityName"
        onChange={handleInputChange}
        type="text"
        name="universityName"
        placeholder="university name"
        value={educationData.universityName}
        label="University name"
        errorMessage={errorMessage.universityName}
      />

      {/*___________________________________ University Place __________________________________*/}
      <FormInputMolecule
        id="universityPlace"
        onChange={handleInputChange}
        type="text"
        name="universityPlace"
        placeholder="university place"
        value={educationData.universityPlace}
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
        value={educationData.thesisTitle}
        label="Thesis title"
        errorMessage={errorMessage.thesisTitle}
      />

      {/* ____________________________ Start-/ End- Date Picker _______________________________ */}
      <StartEndDatePicker
        prevStartDate={convertStringToDate(useSelector(selectDraftStartDate))}
        prevEndDate={convertStringToDate(useSelector(selectDraftEndDate))}
        /* prevStartDate={educationData.startDate ? educationData.startDate : new Date()}
        prevEndDate={educationData.endDate ? educationData.endDate : new Date()} */
        callbackStartDateChange={handleStartDateChange}
        callbackEndDateChange={handleEndDateChange}
        errorMessageStartDate={errorMessage.startDate}
        errorMessageEndDate={errorMessage.endDate}
      />


      {/*____________________________________ Key Modules ______________________________________*/}
      <div id="key-modules">
        <ul>
          {useSelector(selectDraftKeyModules).map((keyModule) => (
            <li key={keyModule.id}>{keyModule}</li>
          ))}
        </ul>
        <EducationKeyModuleComponent callback={addEducationKeyModulelToList} />
        {errorMessage.keyModules && <p className="error-message">{errorMessage.keyModules}</p>}
        {errorMaxKeyModules && <p className="error-message">{errorMaxKeyModules}</p>}
      </div>

      {/*______________________ Back-button | Submit | Next-button _____________________________*/}
      {errorMaxEducations && <p className="error-message">{errorMaxEducations}</p>}

      <div className="row align-items-center text-center">
        <div className="col-auto ">
          <LinkButtonAtom
            textOnButton="Experience"
            iconLeft={<FontAwesomeIcon icon={faArrowLeftLong} />}
            address="/experience"
          />
        </div>

        <div className="col">
          <ButtonAtom textOnButton="Add education" onClick={sendEducationData} look="btn btn-primary btn-lg" />
        </div>

        <div className="col-auto">
          <LinkButtonAtom
            textOnButton="Skills"
            iconRight={<FontAwesomeIcon icon={faArrowRightLong} />}
            address="/skills"
          />
        </div>
      </div>
    </div>
  );
};

export default CVEducationFormComponent;
