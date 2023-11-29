import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { addExperience, selectExperience } from "../../features/experienceSlice";
import { incrementExperienceIdCounter, selectIdCounter } from "../../features/idCounterSlice";

import ExperienceKeySkillComponent from "./ExperienceKeySkillComponent";
import FormInputMolecule from "../Molecules/FormInputMolecule";
import ButtonAtom from "../Atoms/ButtonAtom";
import LinkButtonAtom from "../Atoms/LinkButtonAtom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowLeftLong } from '@fortawesome/free-solid-svg-icons';
import { faArrowRightLong } from '@fortawesome/free-solid-svg-icons';


const CVExperienceFormComponent = () => {

  // experience data
  const [experienceData, setExperienceData] = useState({
    jobTitle: "",
    companyName: "",
    companyPlace: "",
    startDate: "",
    endDate: "",
    positionsFeatures: []
  });

  // experience key skill data
  const [experienceKeySkillList, setExperienceKeySkillList] = useState([]);

  // date displayed in input calender (can't handle our MM/yyyy format)
  const [formStartDate, setFormStartDate] = useState("");
  const [formEndDate, setFormEndDate] = useState("");

  // error message
  const [errorMessage, setErrorMessage] = useState({
    jobTitle: "",
    companyName: "",
    companyPlace: "",
    startDate: "",
    endDate: ""
  });

  // error message when max limit is reached
  const [errorMaxExperiences, setErrorMaxExperiences] = useState("");
  const [errorMaxKeySkills, setErrorMaxKeySkills] = useState("");

  const dispatch = useDispatch();

  const numberEperiences = useSelector(selectExperience).length;
  const [experienceId, setExperienceId] = useState(useSelector(selectIdCounter).experienceIdCounter);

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
    setExperienceData({ ...experienceData, [name]: value });
    setErrorMessage({ ...errorMessage, [name]: "" });
  };

  // update date input changes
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
    if (experienceKeySkillList.length >= 3) {
      setErrorMaxKeySkills("You reached the max. number of key features for this experience.")
    } else {
      setExperienceKeySkillList([...experienceKeySkillList, newKeySkill]);
    };
  };


  // save data to store, set error messages, reset local variables
  const sendExperienceData = (event) => {
    event.preventDefault();

    if (numberEperiences >= 3) {
      setErrorMaxExperiences("You reached the max. number of experiences.");
    } else {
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

        setExperienceId(experienceId + 1);

        dispatch(addExperience({
          id: experienceId,
          jobTitle: experienceData.jobTitle,
          companyName: experienceData.companyName,
          companyPlace: experienceData.companyPlace,
          startDate: experienceData.startDate,
          endDate: experienceData.endDate,
          positionsFeatures: experienceKeySkillList
        }));

        dispatch(incrementExperienceIdCounter());
        setExperienceKeySkillList([]);
        setErrorMaxKeySkills("");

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
        value={experienceData.jobTitle}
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
        value={experienceData.companyName}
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
        value={experienceData.companyPlace}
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
        {errorMaxKeySkills && <p className="error-message">{errorMaxKeySkills}</p>}
      </div>

      {/*_____________________ Submit Experience __________________________________*/}
      <div className="row align-items-center text-center">
        <div className="col-auto ">
          <LinkButtonAtom
            textOnButton="Personal Info"
            iconLeft={<FontAwesomeIcon icon={faArrowLeftLong} />}
            address="/personal-info"
          />
        </div>

        <div className="col">
          <ButtonAtom textOnButton="Add experience" onClick={sendExperienceData} look="btn btn-primary btn-lg" />
        </div>
        {errorMaxExperiences && <p className="error-message">{errorMaxExperiences}</p>}

        <div className="col-auto">
          <LinkButtonAtom
            textOnButton="Education"
            iconRight={<FontAwesomeIcon icon={faArrowRightLong} />}
            address="/education"
          />
        </div>
      </div >
    </div >
  );
};

export default CVExperienceFormComponent;
