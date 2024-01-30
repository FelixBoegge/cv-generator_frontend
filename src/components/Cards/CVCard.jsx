import { useDispatch } from "react-redux";
import axios from "axios";
import { Link } from "react-router-dom";
import {
  setFirsName,
  setLastName,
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
 * @see {@link setFirsName}
 * @see {@link setLastName}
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

  const apiPathStreamSpecifics = "http://localhost:8088/api/v1/stream-specifics";
  const dispatch = useDispatch();

  const handleClickSelectCV = async () => {
    const streamKey = props.data.stream === 'TECHNICAL' ? "technical" : "business";
    axios
      .get(`${apiPathStreamSpecifics}/${streamKey}`)
      .then((response) => dispatch(setStreamDependentSkills(response.data.presetCompetences)))
      .catch((error) => console.error("Stream Specifics with " + streamKey + " could not be retrieved.", error));

    let imageUrl = "";

    if (props.data.profilePicture) {
      imageUrl = await props.handleGetProfilePicture(
        props.data.profilePicture.id
      );

      dispatch(setProfilePicture(imageUrl));
    }

    dispatch(setFirsName(props.data.firstName));
    dispatch(setLastName(props.data.lastName));
    dispatch(setLocation(props.data.location));
    dispatch(setStream(props.data.stream));
    dispatch(setProfilePicture(props.data.profilePicture));
    dispatch(setExperience(props.data.experience));
    dispatch(setEducation(props.data.education));
    dispatch(setSkill(props.data.competence));
    dispatch(setCertificate(props.data.certificate));
    dispatch(setLanguage(props.data.language));
    dispatch(setInterest(props.data.interest));
  };


  return (
    <div>
      <Link id={"savedCV" + props.data.id} to="/summary" className="cv-link" onClick={handleClickSelectCV}>
        <span>
          {props.data.firstName} {props.data.lastName}_
          {props.data.stream.toLowerCase()}_{props.data.location.toLowerCase()}
        </span>
      </Link>
    </div >
  );
};

export default CVCard;
