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
      <Link to="/summary" className="cv-link" onClick={handleClickSelectCV}>
        <span>
          {props.data.firstName} {props.data.lastName}_
          {props.data.stream.toLowerCase()}_{props.data.location.toLowerCase()}
        </span>
      </Link>
    </div>
  );
};

export default CVCard;
