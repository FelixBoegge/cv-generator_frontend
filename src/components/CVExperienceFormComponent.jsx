import { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import {
  setJobTitle, resetJobTitle,
  setCompanyName, resetCompanyName,
  setCompanyPlace, resetCompanyPlace,
  setStartDate, resetStartDate,
  setEndDate, resetEndDate,
  setPositionFeature, resetPositionFeature,
  selectJobTitle, selectCompanyName,
  selectCompanyPlace, selectStartDate,
  selectEndDate, selectPositionsFeatures } from "../features/experienceSlice";

import ExperienceKeySkillComponent from "./ExperienceKeySkillComponent";

import FormInputMolecule from "./Molecules/FormInputMolecule";
import ButtonAtom from "./Atoms/ButtonAtom";

const CVExperienceFormComponent = (props) => {

  // Redux ------------
  const jobTitle = useSelector(selectJobTitle);
  const companyName = useSelector(selectCompanyName);
  const companyPlace = useSelector(selectCompanyPlace);
  const startDate = useSelector(selectStartDate);
  const endDate = useSelector(selectEndDate);
  const positionsFeatures = useSelector(selectPositionsFeatures);

  const dispatch = useDispatch();
  // ------------------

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
    endDate: ""
  });

  // convert date format to desired MM/yyyy
  const convertDate = (inputDate) => {
    const dateObject = new Date(inputDate);
    const month = dateObject.getMonth() + 1;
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
  };


  // upon add experience button click, current values will be added to experienceList in the CVFormComponent
  // and fields are cleared
  const sendExperienceData = (event) => {
    event.preventDefault();

    // Redux
    dispatch(setJobTitle(experienceData.jobTitle));
    dispatch(setCompanyName(experienceData.companyName));
    dispatch(setCompanyPlace(experienceData.companyPlace));
    dispatch(setStartDate(experienceData.startDate));
    dispatch(setEndDate(experienceData.endDate));
    dispatch(setPositionFeature(experienceData.positionsFeatures));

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
    }));

    // pass experience data to cv template
    if (experienceData.jobTitle !== "" &&
      experienceData.companyName !== "" &&
      experienceData.companyPlace !== "" &&
      experienceData.startDate !== "" &&
      experienceData.endDate !== "") {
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
      setFormStartDate("");
      setFormEndDate("");
    };
  };

  // form document --------------------------------------------------------------------
  return (
    <div>
      {/*_______________________________ Job Title ________________________________*/}
      <FormInputMolecule
        id="jobTitle"
        onChange={handleInputChange}
        type="text"
        name="jobTitle"
        placeholder="Junior frontend engineer"
        value={jobTitle}
        label="Job title"
        errorMessage={errorMessage.jobTitle}
      />

      {/*____________________________ Company Name ________________________________*/}
      <FormInputMolecule
        id="companyName"
        onChange={handleInputChange}
        type="text"
        name="companyName"
        placeholder="FDM Group"
        value={companyName}
        label="Company name"
        errorMessage={errorMessage.companyName}
      />

      {/*____________________________ Company Place _______________________________*/}
      <FormInputMolecule
        id="companyPlace"
        onChange={handleInputChange}
        type="text"
        name="companyPlace"
        placeholder="Crackow, Poland"
        value={companyPlace}
        label="Company place"
        errorMessage={errorMessage.companyPlace}
      />

      {/*____________________________ Start Date __________________________________*/}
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

      {/*____________________________ End Date ____________________________________*/}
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

      {/*____________________________ Key Skills __________________________________*/}
      <div id="key-skills">
        <ul>
          {experienceKeySkillList.map((keySkill) => (
            <li key={keySkill.id}>{keySkill}</li>
          ))}
        </ul>
        <ExperienceKeySkillComponent callback={addExperienceKeySkillToList} />
        {errorMessage.positionsFeatures && <p className="error-message">{errorMessage.positionsFeatures}</p>}
      </div>

      {/*_____________________ Submit Experience __________________________________*/}
      <ButtonAtom textOnButton="Add expirience" onClick={sendExperienceData} look="btn btn-primary" />

    </div>
  );
};

export default CVExperienceFormComponent;
