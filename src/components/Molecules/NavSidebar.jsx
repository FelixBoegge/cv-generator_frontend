import { Link } from "react-router-dom";
import { useSelector } from "react-redux";
import "../../styles/NavSidebar.css";

import { selectFirstName, selectLastName, selectLocation, selectStream, selectProfilePicture } from "../../features/personalInfoSlice";
import { selectExperience } from "../../features/experienceSlice";
import { selectEducation } from "../../features/educationSlice";
import { selectSkill } from "../../features/skillSlice";
import { selectCertificate } from "../../features/certificateSlice";
import { selectLanguage } from "../../features/languageSlice";
import { selectInterest } from "../../features/interestSlice";

import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faSquareCheck } from '@fortawesome/free-solid-svg-icons';
import { selectMinCertificate, selectMinCompetence, selectMinEducation, selectMinExperience, selectMinInterest, selectMinLanguage } from "../../features/minMaxNumberInputSlice";



const NavSidebar = () => {

  const location = useSelector(selectLocation);
  const profilePicture = useSelector(selectProfilePicture);

  const hasFirstName = useSelector(selectFirstName).length > 0;
  const hasLastName = useSelector(selectLastName).length > 0;
  const hasLocation = useSelector(selectLocation).length > 0;
  const hasStream = useSelector(selectStream).length > 0;
  const hasProfilePicture = (location.toLowerCase() === 'germany') ? (profilePicture !== null) : true;
  const hasExperiences = useSelector(selectExperience).length >= useSelector(selectMinExperience);
  const hasEducations = useSelector(selectEducation).length >= useSelector(selectMinEducation);
  const hasSkills = useSelector(selectSkill).length >= useSelector(selectMinCompetence);
  const hasCertificates = useSelector(selectCertificate).length >= useSelector(selectMinCertificate);
  const hasLanguages = useSelector(selectLanguage).length >= useSelector(selectMinLanguage);
  const hasInterests = useSelector(selectInterest).length >= useSelector(selectMinInterest);

  return (
    <div id="navsidebar-container">

      <Link to="/" className="link">
        <div className="d-flex w-100 align-items-center justify-content-between">
          Home
        </div>
      </Link>

      <Link to="/personal-info" className="link">
        <div className="d-flex w-100 align-items-center justify-content-between">
          Personal Information
          <FontAwesomeIcon
            icon={faSquareCheck}
            style={{ color: hasFirstName && hasLastName && hasLocation && hasStream && hasProfilePicture ? 'green' : '' }}
          />
        </div>
      </Link>

      <Link to="/experience" className="link">
        <div className="d-flex w-100 align-items-center justify-content-between">
          Experience
          <FontAwesomeIcon
            icon={faSquareCheck}
            style={{ color: hasExperiences ? 'green' : '' }}
          />
        </div>
      </Link>

      <Link to="/education" className="link">
        <div className="d-flex w-100 align-items-center justify-content-between">
          Education
          <FontAwesomeIcon
            icon={faSquareCheck}
            style={{ color: hasEducations ? 'green' : '' }}
          />
        </div>
      </Link>

      <Link to="/skills" className="link">
        <div className="d-flex w-100 align-items-center justify-content-between">
          Skills
          <FontAwesomeIcon
            icon={faSquareCheck}
            style={{ color: hasSkills && hasCertificates && hasLanguages && hasInterests ? 'green' : '' }}
          />
        </div>
      </Link>

      <Link to="/summary" className="link">
        <div className="d-flex w-100 align-items-center justify-content-between">
          Summary
          <FontAwesomeIcon
            icon={faSquareCheck}
            style={{ color:
              hasFirstName &&
              hasLastName &&
              hasLocation &&
              hasStream &&
              hasProfilePicture &&
              hasExperiences &&
              hasEducations&&
              hasSkills &&
              hasCertificates &&
              hasLanguages &&
              hasInterests ? 'green' : '' }}
          />
        </div>
      </Link>

    </div>
  )
}

export default NavSidebar;