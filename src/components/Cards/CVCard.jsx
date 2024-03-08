import { useDispatch } from "react-redux";
import axios from "axios";
import { Link } from "react-router-dom";
import {
  setLocation,
  setProfilePicture,
  setStream,
} from "../../features/personalInfoSlice";
import { setExperience } from "../../features/experienceSlice";
import { setEducation } from "../../features/educationSlice";
import { setSkill } from "../../features/skillSlice";
import { setCertificate } from "../../features/certificateSlice";
import { setLanguage } from "../../features/languageSlice";
import { setInterest } from "../../features/interestSlice";
import { setStreamDependentSkills } from "../../features/streamSkillSlice";
import Cookies from "js-cookie";
import { setInputRules } from "../../features/inputRulesSlice";

/**
 * CVCard Component
 *
 * The CVCard component represents a card that displays a link to view a specific CV. Clicking the link triggers
 * the retrieval of details related to the selected CV from the server and updates the Redux store with the fetched data.
 *
 * @component
 * @param {Object} props - The properties of the component.
 * @param {Object} props.data - The data associated with the CV card, including personal information, experiences, education, skills, certificates, languages, and interests.
 * @param {Function} props.handleGetProfilePicture - A function to retrieve the profile picture for the CV.
 * @returns {JSX.Element} - React element
 *
 * @remarks
 * The CVCard component is used in the context of displaying a card for a specific CV. It provides a link to navigate to the summary page,
 * where the detailed information of the selected CV is presented. Upon clicking the link, the component triggers the retrieval of stream-specific
 * skills from the server and updates the Redux store with the fetched data. It also updates the Redux store with the personal information,
 * experiences, education, skills, certificates, languages, and interests associated with the selected CV.
 *
 * @see {@link setStreamDependentSkills}
 * @see {@link setLocation}
 * @see {@link setStream}
 * @see {@link setProfilePicture}
 * @see {@link setExperience}
 * @see {@link setEducation}
 * @see {@link setSkill}
 * @see {@link setCertificate}
 * @see {@link setLanguage}
 * @see {@link setInterest}
 *
 */


const CVCard = (props) => {

  const apiPathStream = "http://localhost:8088/api/v1/stream";
  const apiPathLocation = "http://localhost:8088/api/v1/location";
  const dispatch = useDispatch();


  // Function to capitalize the first letter of a string
  const capitalizeFirstLetter = (str) => {
    return str ? str.charAt(0).toUpperCase() + str.slice(1) : ''; // Check if str is defined before using charAt
  };

  const handleClickSelectCV = async () => {
    axios
      .get(`${apiPathStream}/${props.data.stream}`, {
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${Cookies.get('jwt')}`
        }
      })
      .then((response) => {
        dispatch(setStreamDependentSkills(response.data.presetCompetences))
      })
      .catch((error) => {
        console.error("Preset competences of " + props.data.stream + " could not be retrieved.", error)
      });

    axios
      .get(`${apiPathLocation}/${props.data.location}`, {
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${Cookies.get('jwt')}`
        }
      })
      .then((response) => {
        dispatch(setInputRules(response.data))
      })
      .catch((error) => {
        console.error("Input rules of '" + props.data.location + "' could not be retrieved", error)
      });


    dispatch(setLocation(props.data.location));
    dispatch(setStream(props.data.stream));
    dispatch(setExperience(props.data.experiences));
    dispatch(setEducation(props.data.educations));
    dispatch(setSkill(props.data.competences));
    dispatch(setCertificate(props.data.certificates));
    dispatch(setLanguage(props.data.languages));
    dispatch(setInterest(props.data.interests));
  };

  return (
    <div>
      <Link id={"savedCV" + props.data.id} to="/summary" className="cv-link" onClick={handleClickSelectCV}>
        <span>
          {capitalizeFirstLetter(props.data.location)}_{capitalizeFirstLetter(props.data.stream)}
        </span>
      </Link>
    </div >
  );
};

export default CVCard;
