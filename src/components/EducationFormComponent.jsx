import { useState } from "react";

import EducationKeyModuleComponent from "./EducationKeyModuleComponent";

import FormInputMolecule from "./Molecules/FormInputMolecule";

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
  };

  // handle education date changes
  const handleDateInputChange = (event) => {
    const { name, value } = event.target;
    setEducationData({ ...educationData, [name]: convertDate(value) });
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
  };


  // form document
  return (
    <div>
      <FormInputMolecule id="degree" onChange={handleInputChange} type="text" name="degree" placeholder="Master of science" value={educationData.degree} label="Academic degree" />

      <FormInputMolecule id="studyTitle" onChange={handleInputChange} type="text" name="studyTitle" placeholder="Biotechnology" value={educationData.studyTitle} label="Study Title" />

      <FormInputMolecule id="universityName" onChange={handleInputChange} type="text" name="universityName" placeholder="University of Oxford" value={educationData.universityName} label="University Name" />

      <FormInputMolecule id="universityPlace" onChange={handleInputChange} type="text" name="universityPlace" placeholder="Oxford, UK" value={educationData.universityPlace} label="Place of study" />

      <FormInputMolecule id="thesisTitle" onChange={handleInputChange} type="text" name="thesisTitle" placeholder="Assessment of the impact of drought stress on the quality of onion seeds" value={educationData.thesisTitle} label="Thesis Title" />

      {/* PROBLEM: can't use type month -> doesn't work on firefox */}
      <FormInputMolecule id="startDate" onChange={handleInputChange} type="date" name="startDate" value={educationData.startDate} label="Start date" />

      {/* PROBLEM: can't use type month -> doesn't work on firefox */}
      <FormInputMolecule id="endDate" onChange={handleInputChange} type="date" name="endDate" value={educationData.endDate} label="End date" />

      <div id="key-modules">
        <ul>
          {educationKeyModuleList.map((keyModule) => (
            <li key={keyModule.id}>{keyModule}</li>
          ))}
        </ul>
        <EducationKeyModuleComponent callback={addEducationKeyModulelToList} />


      </div>

      <div>
        <button onClick={sendEducationData}>add Education</button>
      </div>

    </div>
  );
};

export default EducationFormComponent;
