import { useState } from "react";

import ExperienceKeySkillComponent from "./ExperienceKeySkillComponent";
import InputAtom from "./Atoms/InputAtom";

const ExperienceFormComponent = (props) => {
  // experience key skill data
  const [experienceKeySkillList, setExperienceKeySkillList] = useState([]);

  // date displayed in input calender (can't handle our MM/yyyy format)
  const [formStartDate, setFormStartDate] = useState("");
  const [formEndDate, setFormEndDate] = useState("");

  // experience data
  const [experienceData, setExperienceData] = useState({
    jobTitle: "",
    companyName: "",
    companyPlace: "",
    startDate: "",
    endDate: "",
    positionsFeatures: []
  });

  // error message
  const [errorMessage, setErrorMessage] = useState({
    jobTitle: "",
    companyName: "",
    companyPlace: "",
    startDate: "",
    endDate: "",
    positionsFeatures: ""
  });

  // convert date format to desired MM/yyyy
  const convertDate = (inputDate) => {
    const dateObject = new Date(inputDate);
    const month = dateObject.getMonth() +1;
    const year = dateObject.getFullYear();
    return `${month < 10 ? '0' : ''}${month}/${year}`;
  };

  // handle experience input changes
  const handleInputChange = (event) => {
    const { name, value } = event.target;
    setExperienceData({ ...experienceData, [name]: value });
    setErrorMessage({ ...errorMessage, [name]: "" });
  };

  // handle experience date input changes
  const handleDateInputChange = (event) => {
    const { name, value } = event.target;
    setExperienceData({ ...experienceData, [name]: convertDate(value) });
    setErrorMessage({ ...errorMessage, [name]: "" });
    if (name === 'startDate') {
      setFormStartDate(value);
    };
    if (name === 'endDate') {
      setFormEndDate(value);
    };
  };

  // add ExperienceKeySkill to Experience
  const addExperienceKeySkillToList = (newKeySkill) => {
    setExperienceKeySkillList([...experienceKeySkillList, newKeySkill]);
    setErrorMessage({ ...errorMessage, positionsFeatures: "" });
  };


  // upon add experience button click, current values will be added to experienceList in the CVFormComponent
  // and fields are cleared
  const sendExperienceData = (event) => {
    event.preventDefault();

    let tmpExperienceData = {
      ...experienceData,
      positionsFeatures: experienceKeySkillList
    };
    setExperienceData(tmpExperienceData);

    // set error message if corresponding field is empty
    setErrorMessage((prevErrorMessage) => ({
      ...prevErrorMessage,
      jobTitle: experienceData.jobTitle.trim() === "" ? "Provide a job title." : "",
      companyName: experienceData.companyName.trim() === "" ? "Provide a company name." : "",
      companyPlace: experienceData.companyPlace.trim() === "" ? "Provide a company place." : "",
      startDate: experienceData.startDate.trim() === "" ? "Provide a start date." : "",
      endDate: experienceData.endDate.trim() === "" ? "Provide an end date." : "",
      positionsFeatures: experienceData.positionsFeatures.length === 0 ? "Provide at least one key skill." : ""
    }));
    
    if (Object.values(errorMessage).every(value => value === "")) {
      console.log(errorMessage);
      props.callback(tmpExperienceData);
      setExperienceKeySkillList([]);
      setExperienceData((prevExperienceData) => ({
        ...prevExperienceData,
        jobTitle: "",
        companyName: "",
        companyPlace: "",
        startDate: "",
        endDate: "",
        positionsFeatures: [],
      }));
    };
  };

  // form document ------------------------------------------------------------------------------------
  return (
    <div>

      {/*_______________________________ Job Title _____________________________*/}
      <div id="job-title">
        <label>Job Title
          <InputAtom
            onChange={handleInputChange}
            type="text"
            name="jobTitle"
            value={experienceData.jobTitle}
            placeholder="e.g. Junior frontend engineer"
          />
        </label>
        {errorMessage.jobTitle && <p className="error-message">{errorMessage.jobTitle}</p>}
      </div>

      {/*______________________________ Company Name ___________________________*/}
      <div id="company-name">
        <label>Company Name
          <InputAtom
            onChange={handleInputChange}
            type="text"
            name="companyName"
            value={experienceData.companyName}
            placeholder="e.g. FDM Group"
          />
        </label>
        {errorMessage.companyName && <p className="error-message">{errorMessage.companyName}</p>}
      </div>

      {/*_____________________________ Company Place ___________________________*/}
      <div id="company-place">
        <label>Company Place
          <InputAtom
            onChange={handleInputChange}
            type="text"
            name="companyPlace"
            value={experienceData.companyPlace}
            placeholder="+++ DELETE THIS? +++ no in wireframe +++"
          />
        </label>
        {errorMessage.companyPlace && <p className="error-message">{errorMessage.companyPlace}</p>}
      </div>

      {/*_____________________________ Start Date ______________________________*/}
      <div id="start-date">
        <label>Start Date
          <InputAtom
            onChange={handleDateInputChange}
            type="date"
            name="startDate"
            value={formStartDate}
          />
        </label>
        {errorMessage.startDate && <p className="error-message">{errorMessage.startDate}</p>}
      </div>

      {/*______________________________ End Date _______________________________*/}
      <div id="end-date">
        <label>End Date
          <InputAtom
            onChange={handleDateInputChange}
            type="date"
            name="endDate"
            value={formEndDate}
          />
        </label>
        {errorMessage.endDate && <p className="error-message">{errorMessage.endDate}</p>}
      </div>

      {/*____________________________ Key Skills _______________________________*/}
      <div id="key-skills">
        <ul>
          {experienceKeySkillList.map((keySkill) => (
            <li key={keySkill.id}>{keySkill}</li>
          ))}
        </ul>
        <ExperienceKeySkillComponent callback={addExperienceKeySkillToList} />
        {errorMessage.positionsFeatures && <p className="error-message">{errorMessage.positionsFeatures}</p>}
      </div>

      {/*_____________________ Submit Experience _______________________________*/}
      <div>
        <button onClick={sendExperienceData}>add Experience</button>
      </div>

    </div>
  );
};

export default ExperienceFormComponent;
