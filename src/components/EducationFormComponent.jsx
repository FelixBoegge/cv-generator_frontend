import { useState } from "react";

import EducationKeyModuleComponent from "./EducationKeyModuleComponent";

import InputAtom from "./Atoms/InputAtom";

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
    const month = dateObject.getMonth() +1;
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
      <div id="degree">
        <label>Academic Degree</label>
        <InputAtom onChange={handleInputChange} type="text" name="degree" value={educationData.degree} placeholder="e.g. Master of science" />
      </div>

      <div id="study-title">
        <label>Study Title</label>
        <InputAtom onChange={handleInputChange} type="text" name="studyTitle" value={educationData.studyTitle} placeholder="e.g. Biotechnology" />
      </div>

      <div id="university-name">
        <label>University Name</label>
        <InputAtom onChange={handleInputChange} type="text" name="universityName" value={educationData.universityName} placeholder="e.g. Oxford University" />
      </div>

      <div id="university-place">
        <label>Place of Study</label>
        {/* NO IN WIREFRAME - delete? */}
        <InputAtom onChange={handleInputChange} type="text" name="universityPlace" value={educationData.universityPlace} placeholder="+++ DELETE THIS? +++ no in wireframe +++" />
      </div>

      <div id="thesis-title">
        <label>Thesis Title</label>
        <InputAtom onChange={handleInputChange} type="text" name="thesisTitle" value={educationData.thesisTitle} placeholder="???" />
      </div>

      <div id="start-date">
        <label>Start Date</label>
        {/* PROBLEM: can't use type month -> doesn't work on firefox */}
        <InputAtom onChange={handleDateInputChange} type="date" name="startDate" value={formStartDate} />
      </div>

      <div id="end-date">
        <label>End Date</label>
        {/* PROBLEM: can't use type month -> doesn't work on firefox */}
        <InputAtom onChange={handleDateInputChange} type="date" name="endDate" value={formEndDate} />
      </div>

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
