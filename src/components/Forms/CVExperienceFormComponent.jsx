import { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { addExperience, selectExperience } from "../../features/experienceSlice";
import { incrementExperienceIdCounter, selectIdCounter } from "../../features/idCounterSlice";
import { setJobTitle, setCompanyName, setCompanyPlace, setStartDate, setEndDate, setPositionsFeatures, addPositionFeature, clearPositionsFeatures } from "../../features/experienceDraftSlice";

import ExperienceKeySkillComponent from "./ExperienceKeySkillComponent";
import FormInputMolecule from "../Molecules/FormInputMolecule";
import ButtonAtom from "../Atoms/ButtonAtom";
import LinkButtonAtom from "../Atoms/LinkButtonAtom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowLeftLong } from '@fortawesome/free-solid-svg-icons';
import { faArrowRightLong } from '@fortawesome/free-solid-svg-icons';
import { 
  selectDraftCompanyName,
  selectDraftCompanyPlace,
  selectDraftEndDate,
  selectDraftJobTitle,
  selectDraftPositionsFeatures,
  selectDraftStartDate
} from "../../features/experienceDraftSlice";
import DateRangePicker from "../Molecules/DateRangePicker";
import { error } from "jquery";
import { format, parseISO } from "date-fns";



const CVExperienceFormComponent = () => {

  const dispatch = useDispatch();
  //const experienceDraft = useSelector((state) => state.experienceDraft);

  // experience data
  const startDateDraft = useSelector(selectDraftStartDate);
  const endDateDraft = useSelector(selectDraftEndDate);
  const [experienceData, setExperienceData] = useState({
    jobTitle: useSelector(selectDraftJobTitle),
    companyName: useSelector(selectDraftCompanyName),
    companyPlace: useSelector(selectDraftCompanyPlace),
    startDate: startDateDraft ? startDateDraft : "",
    endDate: endDateDraft ? endDateDraft : "",
    positionsFeatures: useSelector(selectDraftPositionsFeatures)
  });

  // experience key skill data
  const [experienceKeySkillList, setExperienceKeySkillList] = useState([]);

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


  const numberEperiences = useSelector(selectExperience).length;
  const numberDraftPositionFeatures = useSelector(selectDraftPositionsFeatures).length;
  const [experienceId, setExperienceId] = useState(useSelector(selectIdCounter).experienceIdCounter);

  // convert date format to MM/yyyy
  const convertDateToMonthYear = (inputDate) => {
    const dateObject = new Date(inputDate);
    const month = dateObject.getMonth() + 1;
    const year = dateObject.getFullYear();
    return `${month < 10 ? '0' : ''}${month}/${year}`;
  };

  // convert date format to yyyy-MM
  const convertDateToYearMonth = (inputDate) => {
    const [month, year] = inputDate.split('/');
    const outputDate = `${year}-${month}`;
    return outputDate;
  };

  // date displayed in input calender (can't handle MM/yyyy format)
  const [formStartDate, setFormStartDate] = useState(convertDateToYearMonth(useSelector(selectDraftStartDate)));
  const [formEndDate, setFormEndDate] = useState(convertDateToYearMonth(useSelector(selectDraftEndDate)));

  /* useEffect(() => {
    setExperienceData(experienceDraft);
  }, [experienceDraft]); */

  // dispatches draft content to state
  useEffect(() => {
    return () => {
      dispatch(setJobTitle(experienceData.jobTitle));
      dispatch(setCompanyName(experienceData.companyName));
      dispatch(setCompanyPlace(experienceData.companyPlace));
      dispatch(setStartDate(experienceData.startDate));
      dispatch(setEndDate(experienceData.endDate));
      //dispatch(setPositionsFeatures(experienceData.positionsFeatures));
    };
  }, [experienceData, dispatch]);

  // update input changes
  const handleInputChange = (event) => {
    const { name, value } = event.target;
    setErrorMessage({ ...errorMessage, [name]: "" });
    setExperienceData({ ...experienceData, [name]: value });
    if (name === 'startDate') {
      //if (!experienceData.endDate || new Date(value) < new Date(experienceData.endDate)) {
        setExperienceData({ ...experienceData, [name]: convertDateToMonthYear(value) });
        setFormStartDate(value);
      //}
    } else if (name === 'endDate') {
      //if (!experienceData.startDate || new Date(value) > new Date(experienceData.startDate)) {
        setExperienceData({ ...experienceData, [name]: convertDateToMonthYear(value) });
        setFormEndDate(value);
      //}  
    } else {
      setExperienceData({ ...experienceData, [name]: value });
    };
  };

  /* const handleDateChange = ({ startDate, endDate }) => {
    setExperienceData({
      ...experienceData,
      startDate: startDate && format(parseISO(startDate), 'MM/yyyy'),
      endDate: endDate && format(parseISO(endDate), 'MM/yyyy')
    });
  };

  const handleStartDateChange = (date) => {
    const formattedDate = date ? date.toLocaleDateString('en-US', { month: '2-digit', year: 'numeric' }) : '';
    setExperienceData({
      ...experienceData,
      startDate: formattedDate
    });
  };

  const handleEndDateChange = (date) => {
    const formattedDate = date ? date.toLocaleDateString('en-US', { month: '2-digit', year: 'numeric' }) : '';
    setExperienceData({
      ...experienceData,
      endDate: formattedDate
    });
  }; */

  // add ExperienceKeySkill to Experience
  const addExperienceKeySkillToList = (newKeySkill) => {
    if (numberDraftPositionFeatures >= 3) {
      setErrorMaxKeySkills("You reached the max. number of key features for this experience.")
    } else {
      setExperienceKeySkillList([...experienceKeySkillList, newKeySkill]);
      console.log("keyskills after adding another: ", experienceKeySkillList);
      dispatch(addPositionFeature(newKeySkill));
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
        startDate: experienceData.startDate === "" ? "Provide a start date." : "",
        endDate: experienceData.endDate === "" ? "Provide an end date." : "",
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
        dispatch(clearPositionsFeatures());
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
        placeholder="job title"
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
        placeholder="company name"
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
        placeholder="company place"
        value={experienceData.companyPlace}
        label="Company place"
        errorMessage={errorMessage.companyPlace}
      />

      {/*____________________________ Start Date __________________________________*/}
      <FormInputMolecule
        id="startDate"
        onChange={handleInputChange}
        type="month"
        name="startDate"
        placeholder="yyyy-mm"
        value={formStartDate}
        label="Start date"
        errorMessage={errorMessage.startDate}
/*         max={experienceData.endDate || undefined}
 */      />

      {/*____________________________ End Date ____________________________________*/}
      <FormInputMolecule
        id="endDate"
        onChange={handleInputChange}
        type="month"
        name="endDate"
        placeholder="yyyy-mm"
        value={formEndDate}
        label="End date"
        errorMessage={errorMessage.endDate}
/*         min={experienceData.startDate || undefined}
 */      />

      {/* ______________________________________________________ */}
      {/* <DateRangePicker
        startDate={experienceData.startDate}
        endDate={experienceData.endDate}
        ontStartDateChange={handleStartDateChange}
        onEndDateChange={handleEndDateChange}
        errorMessageStartDate={errorMessage.startDate}
        errorMessageEndDate={errorMessage.endDate}
      /> */}

      {/*____________________________ Key Skills __________________________________*/}
      <div id="key-skills">
        <ul>
          {useSelector(selectDraftPositionsFeatures).map((keySkill) => (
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
