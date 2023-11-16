import { useState } from "react";

import EducationKeyModuleComponent from "./EducationKeyModuleComponent";

import FormInputMolecule from "./Molecules/FormInputMolecule";
import ButtonAtom from "./Atoms/ButtonAtom";

const EducationFormComponent = (props) => {
  // education key modules data
  const [educationKeyModuleList, setEducationKeyModuleList] = useState([]);

  // date displayed in input calender (can't handle our MM/yyyy format)
  const [formStartDate, setFormStartDate] = useState("");
  const [formEndDate, setFormEndDate] = useState("");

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

  // error message
  const [errorMessage, setErrorMessage] = useState({
    degree: "",
    studyTitle: "",
    universityName: "",
    universityPlace: "",
    startDate: "",
    endDate: "",
    thesisTitle: "",
    //keyModules: ""
  });

  // convert date format to desired MM/yyyy
  const convertDate = (inputDate) => {
    const dateObject = new Date(inputDate);
    const month = dateObject.getMonth() + 1;
    const year = dateObject.getFullYear();
    return `${month < 10 ? '0' : ''}${month}/${year}`;
  };

  // handle education input changes
  const handleInputChange = (event) => {
    const { name, value } = event.target;
    setEducationData({ ...educationData, [name]: value });
    setErrorMessage({ ...errorMessage, [name]: "" });
  };

  // handle education date changes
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
    setEducationKeyModuleList([...educationKeyModuleList, newKeyModule]);
    //setErrorMessage({ ...errorMessage, keyModules: "" });
  };

  // upon add education button click, current values will be added to educationList in the CVFormComponent
  // and fields are cleared
  const sendEducationData = (event) => {
    event.preventDefault();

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
      //keyModules: educationData.keyModules.length === 0 ? "Provide at least one key module." : ""
    }));

    // pass experience data to cv template
    //if (Object.values(errorMessage).every(value => value === "")) {
    if (educationData.degree !== "" &&
      educationData.studyTitle !== "" &&
      educationData.universityName !== "" &&
      educationData.universityPlace !== "" &&
      educationData.startDate !== "" &&
      educationData.endDate !== "" &&
      educationData.thesisTitle !== "") {
      props.callback(tmpEducationData);
      setEducationKeyModuleList([]);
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
      </div>

      {/*________________________ Submit Experience __________________________________*/}
      <ButtonAtom textOnButton="Add education" onClick={sendEducationData} look="btn btn-primary" />

    </div>
  );
};

export default EducationFormComponent;
