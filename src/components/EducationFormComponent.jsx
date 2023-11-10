import { useState } from "react";

import EducationKeyModuleComponent from "./EducationKeyModuleComponent";

const EducationFormComponent = (props) => {
  // education key modules data
  const [educationKeyModuleList, setEducationKeyModuleList] = useState([]);

  // education data
  const [educationData, setEducationData] = useState({
    degree: "",
    studyTitle: "",
    universityName: "",
    universityPlace: "",
    thesisTitle: "",
    startDate: "",
    endDate: "",
    keyModules: [],
  });

  // handle education input changes
  const handleInputChange = (event) => {
    const {name, value} = event.target;
    setEducationData({ ...educationData, [name]: value});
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
      thesisTitle: "",
      startDate: "",
      endDate: "",
      keyModules: [],
    }));
  };

  // form document
  return (
    <div>
      <div className="input-container">
        <div id="degree">
          <label>Degree:</label>
          <input
            type="text"
            name="degree"
            value={educationData.degree}
            onChange={handleInputChange}/>
        </div>

        <div id="study-title">
          <label>Study Title:</label>
          <input
            type="text"
            name="studyTitle"
            value={educationData.studyTitle}
            onChange={handleInputChange}
          />
        </div>
    
        <div id="university-name">
          <label>University Name:</label>
          <input
            type="text"
            name="universityName"
            value={educationData.universityName}
            onChange={handleInputChange}
          />
        </div>

        <div id="university-place">
          <label>Place of study:</label>
          <input
            type="text"
            name="universityPlace"
            value={educationData.universityPlace}
            onChange={handleInputChange}
          />
        </div>

        <div id="thesis-title">
          <label>Thesis Title:</label>
          <input
            type="text"
            name="thesisTitle"
            value={educationData.thesisTitle}
            onChange={handleInputChange}
          />
        </div>

        <div id="start-date">
          <label>Start date:</label>
          <input
            type="month"
            name="startDate"
            value={educationData.startDate}
            onChange={handleInputChange}
          />
        </div>

        <div id="end-date">
          <label>End date:</label>
          <input
            type="month"
            name="endDate"
            value={educationData.endDate}
            onChange={handleInputChange}
          />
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
    </div>
  );
};

export default EducationFormComponent;
