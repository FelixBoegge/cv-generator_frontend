import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { addEducation, selectEducation } from "../../features/educationSlice";
import { incrementEducationIdCounter, selectIdCounter } from "../../features/idCounterSlice";

import EducationKeyModuleComponent from "./EducationKeyModuleComponent";

import FormInputMolecule from "../Molecules/FormInputMolecule";
import ButtonAtom from "../Atoms/ButtonAtom";
import LinkButtonAtom from "../Atoms/LinkButtonAtom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowLeftLong } from '@fortawesome/free-solid-svg-icons';
import { faArrowRightLong } from '@fortawesome/free-solid-svg-icons';

const CVEducationFormComponent = () => {

  // education data
  const [educationData, setEducationData] = useState({
    degree: "",
    studyTitle: "",
    universityName: "",
    universityPlace: "",
    startDate: "",
    endDate: "",
    thesisTitle: "",
    keyModules: []
  });

  // education key modules data
  const [educationKeyModuleList, setEducationKeyModuleList] = useState([]);

  // date displayed in input calender (can't handle our MM/yyyy format)
  const [formStartDate, setFormStartDate] = useState("");
  const [formEndDate, setFormEndDate] = useState("");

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

  const dispatch = useDispatch();

  const numberEducations = useSelector(selectEducation).length;
  const [educationId, setEducationId] = useState(useSelector(selectIdCounter).educationIdCounter);

  // convert date format to desired MM/yyyy
  const convertDate = (inputDate) => {
    const dateObject = new Date(inputDate);
    const month = dateObject.getMonth() + 1;
    const year = dateObject.getFullYear();
    return `${month < 10 ? '0' : ''}${month}/${year}`;
  };

  // update input changes
  const handleInputChange = (event) => {
    const { name, value } = event.target;
    setEducationData({ ...educationData, [name]: value });
    setErrorMessage({ ...errorMessage, [name]: "" });
  };

  // update date input changes
  const handleDateInputChange = (event) => {
    const { name, value } = event.target;
    setEducationData({ ...educationData, [name]: convertDate(value) });
    setErrorMessage({ ...errorMessage, [name]: "" });
    if (name === 'startDate') {
      setFormStartDate(value);
    };
    if (name === 'endDate') {
      setFormEndDate(value);
    };
  };

  // add EducationKeyModule to Education
  const addEducationKeyModulelToList = (newKeyModule) => {
    if (educationKeyModuleList.length >= 3) {
      setErrorMaxKeyModules("You reached the max. number of key features for this education.");
    } else {
      setEducationKeyModuleList([...educationKeyModuleList, newKeyModule]);
    };
  };

  // save data to store, set error messages, reset local variables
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
        startDate: educationData.startDate.trim() === "" ? "Provide a start date." : "",
        endDate: educationData.endDate.trim() === "" ? "Provide an end date." : "",
        thesisTitle: educationData.thesisTitle.trim() === "" ? "Provid a thesis title." : "",
      }));

      // pass experience data to cv template
      if (educationData.degree !== "" &&
        educationData.studyTitle !== "" &&
        educationData.universityName !== "" &&
        educationData.universityPlace !== "" &&
        educationData.startDate !== "" &&
        educationData.endDate !== "" &&
        educationData.thesisTitle !== "") {

        setEducationId(educationId + 1);

        dispatch(addEducation({
          id: educationId,
          degree: educationData.degree,
          studyTitle: educationData.studyTitle,
          universityName: educationData.universityName,
          universityPlace: educationData.universityPlace,
          startDate: educationData.startDate,
          endDate: educationData.endDate,
          thesisTitle: educationData.thesisTitle,
          keyModules: educationKeyModuleList
        }));

        dispatch(incrementEducationIdCounter());
        setEducationKeyModuleList([]);
        setErrorMaxKeyModules("");

        setEducationData((prevEducationData) => ({
          ...prevEducationData,
          degree: "",
          studyTitle: "",
          universityName: "",
          universityPlace: "",
          startDate: "",
          endDate: "",
          thesisTitle: "",
          keyModules: []
        }));
        setFormStartDate("");
        setFormEndDate("");
      };
    };
  };




  // form document ----------------------------------------------------------------------
  return (
    <div>
      {/*_____________________________________ Degree ________________________________*/}
      <FormInputMolecule
        id="degree"
        onChange={handleInputChange}
        type="text"
        name="degree"
        placeholder="Master of science"
        value={educationData.degree}
        label="Academic degree"
        errorMessage={errorMessage.degree}
      />

      {/*__________________________________ Study Title ______________________________*/}
      <FormInputMolecule
        id="studyTitle"
        onChange={handleInputChange}
        type="text"
        name="studyTitle"
        placeholder="Biotechnology"
        value={educationData.studyTitle}
        label="Study Title"
        errorMessage={errorMessage.studyTitle}
      />

      {/*_______________________________ University Name _____________________________*/}
      <FormInputMolecule
        id="universityName"
        onChange={handleInputChange}
        type="text"
        name="universityName"
        placeholder="University of Oxford"
        value={educationData.universityName}
        label="University Name"
        errorMessage={errorMessage.universityName}
      />

      {/*_____________________________ University Place ______________________________*/}
      <FormInputMolecule
        id="universityPlace"
        onChange={handleInputChange}
        type="text"
        name="universityPlace"
        placeholder="Oxford, UK"
        value={educationData.universityPlace}
        label="Place of study"
        errorMessage={errorMessage.universityPlace}
      />

      {/*______________________________ Thesis Title _________________________________*/}
      <FormInputMolecule
        id="thesisTitle"
        onChange={handleInputChange}
        type="text"
        name="thesisTitle"
        placeholder="Assessment of the impact of drought stress on the quality of onion seeds"
        value={educationData.thesisTitle}
        label="Thesis Title"
        errorMessage={errorMessage.thesisTitle}
      />

      {/*_______________________________ Start Date __________________________________*/}
      <FormInputMolecule
        id="startDate"
        onChange={handleDateInputChange}
        type="month"
        name="startDate"
        placeholder="yyyy-mm"
        value={formStartDate}
        label="Start date"
        errorMessage={errorMessage.startDate}
      />

      {/*_______________________________ End Date ____________________________________*/}
      <FormInputMolecule
        id="endDate"
        onChange={handleDateInputChange}
        type="month"
        name="endDate"
        placeholder="yyyy-mm"
        value={formEndDate}
        label="End date"
        errorMessage={errorMessage.endDate}
      />

      {/*____________________________ Key Modules ____________________________________*/}
      <div id="key-modules">
        <ul>
          {educationKeyModuleList.map((keyModule) => (
            <li key={keyModule.id}>{keyModule}</li>
          ))}
        </ul>
        <EducationKeyModuleComponent callback={addEducationKeyModulelToList} />
        {errorMessage.keyModules && <p className="error-message">{errorMessage.keyModules}</p>}
        {errorMaxKeyModules && <p className="error-message">{errorMaxKeyModules}</p>}

      </div>

      {/*________________________ Submit Experience __________________________________*/}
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
          {errorMaxEducations && <p className="error-message">{errorMaxEducations}</p>}
        </div>

        <div className="col-auto">
          <LinkButtonAtom
            textOnButton="Skills"
            iconRight={<FontAwesomeIcon icon={faArrowRightLong} />}
            address="/skills"
          />
        </div>
      </div>
    </div >
  );
};

export default CVEducationFormComponent;
