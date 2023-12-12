import { useDispatch, useSelector } from "react-redux";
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
  const dispatch = useDispatch();

  const streamSkills = {
    technical: [
      "Java",
      "HTML/CSS/JavaScript",
      "Junit",
      "Eclipse",
      "Maven",
      "Git",
      "MySQL",
      "UML",
    ],
    business: ["MySQL", "BPMN", "UML"],
  };

  const handleClickSelectCV = async () => {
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
    dispatch(
      setStreamDependentSkills(
        streamSkills[
          props.data.stream === "TECHNICAL" ? "technical" : "business"
        ]
      )
    );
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
