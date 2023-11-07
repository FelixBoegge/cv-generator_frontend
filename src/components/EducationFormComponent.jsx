import { useState } from "react";
import { useNavigate } from "react-router-dom";

const EducationFormComponent = ({ educationId, onEducationFormChange }) => {

  const [educationData, setEducationData] = useState({
    degree: "",
    studyTitle: "",
    universityName: "",
    universityPlace: "",
    thesisTitle: "",
    startDate: "",
    endDate: "",
    keyModules: "",
  });

  const handleInputChange = (event) => {
    const {name, value} = event.target;
    setEducationData({ ...educationData, [name]: value});
    onEducationFormChange(educationId, educationData);
  };

  //const handleInputChange = (event) => {
  //  const { name, value } = event.target;
  //  setEducationData({ ...educationData, [name]: value });
  //};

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

        <div id="moduls">
          <label>Key modules:</label>
          <input
            type="text"
            name="modules"
            value={educationData.keyModules}
            onChange={handleInputChange}
          />
        </div>

      </div>
    </div>
  );
};

export default EducationFormComponent;
