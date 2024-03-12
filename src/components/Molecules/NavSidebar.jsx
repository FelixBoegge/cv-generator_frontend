import { Link, useNavigate } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { toast } from 'react-toastify';
import Cookies from 'js-cookie';

import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faSquareCheck } from '@fortawesome/free-solid-svg-icons';
import ButtonAtom from "../Atoms/ButtonAtom";
import "../../styles/NavSidebar.css";

import { selectLocation, selectStream, setLocation, setStream } from "../../features/personalInfoSlice";
import { selectExperience, setExperience } from "../../features/experienceSlice";
import { selectEducation, setEducation } from "../../features/educationSlice";
import { selectSkill, setSkill } from "../../features/skillSlice";
import { selectCertificate, setCertificate } from "../../features/certificateSlice";
import { selectLanguage, setLanguage } from "../../features/languageSlice";
import { selectInterest, setInterest } from "../../features/interestSlice";
import { clearExperienceDraft } from "../../features/experienceDraftSlice";
import { clearEducationDraft } from "../../features/educationDraftSlice";

import { resetInputRules, selectInputRules } from "../../features/inputRulesSlice";
import { setStreamDependentSkills } from "../../features/streamSkillSlice";

import { resetUserData } from '../../features/userSlice';
import { setIsLoggedIn } from '../../features/loggedInSlice';
import { setLoadedCvs } from '../../features/loadedCvsSlice';


/**
 * NavSidebar Component
 *
 * The NavSidebar is a sidebar navigation component is fixated on the left side of the screen and provides links to different sections of the user's profile.
 * It displays checkmarks next to completed sections based on the user's input and profile completeness criteria.
 *
 * @component
 * @returns {JSX.Element} - React element
 *
 * @remarks
 * The NavSidebar serves as a visual indicator of profile completeness, showing checkmarks for sections that meet the required criteria.
 * It retrieves information from the Redux store using selectors to determine the completeness of each profile section.
 * The sidebar includes links to Home, Personal Information, Experience, Education, Skills, and Summary sections.
 *
 * @see {@link Link}
 * @see {@link FontAwesomeIcon}
 * @see {@link personalInfoSlice}
 * @see {@link experienceSlice}
 * @see {@link educationSlice}
 * @see {@link skillSlice}
 * @see {@link certificateSlice}
 * @see {@link languageSlice}
 * @see {@link interestSlice}
 * @see {@link minMaxNumberInputSlice}
 */


const NavSidebar = (props) => {

  const hasLocation = useSelector(selectLocation).length > 0;
  const hasStream = useSelector(selectStream).length > 0;
  const hasExperiences = useSelector(selectExperience).length >= useSelector(selectInputRules).minExperience;
  const hasEducations = useSelector(selectEducation).length >= useSelector(selectInputRules).minEducation;
  const hasSkills = useSelector(selectSkill).length >= useSelector(selectInputRules).minCompetence;
  const hasCertificates = useSelector(selectCertificate).length >= useSelector(selectInputRules).minCertificate;
  const hasLanguages = useSelector(selectLanguage).length >= useSelector(selectInputRules).minLanguage;
  const hasInterests = useSelector(selectInterest).length >= useSelector(selectInputRules).minInterest;

  const dispatch = useDispatch();
  const navigate = useNavigate();
  const isLoggedIn = useSelector((state) => state.loggedIn);

  const handleLogout = () => {

    // Dispatch logout action to clear authentication state
    dispatch(resetUserData());
    dispatch(setLoadedCvs([]));
    dispatch(setIsLoggedIn(false));

    dispatch(clearExperienceDraft());
    dispatch(clearEducationDraft());

    dispatch(setLocation(""));
    dispatch(setStream(""));
    dispatch(setExperience([]));
    dispatch(setEducation([]));
    dispatch(setSkill([]));
    dispatch(setCertificate([]));
    dispatch(setLanguage([]));
    dispatch(setInterest([]));

    dispatch(resetInputRules());
    dispatch(setStreamDependentSkills([]));

    Cookies.remove('jwt');

    toast.success("Successfully logged out", {
      position: toast.POSITION.TOP_CENTER,
      autoClose: 3000,
      hideProgressBar: true,
      style: { background: 'grey', color: 'white' }
    });

    navigate("/");
  };


  return (
    <nav>
      {/* <div className="d-flex flex-column flex-shrink-0 p-3 text-bg-dark" style={{width: "20%"}}>
        <Link id="navsidebarUserpage" to="/user-page" className="d-flex align-items-center mb-3 mb-md-0 me-md-auto text-white text-decoration-none">
          <svg className="bi pe-none me-2" width="40" height="32">
            <use xlinkHref="#bootstrap"></use>
          </svg>
          <span className="fs-4">{props.username}</span>
        </Link>
        <hr/>
        <ul className="nav nav-pills flex-column mb-auto">

          <li className="nav-item">
            <Link id="navsidebarHomepage" to="/" className="link">
              <div classNameName="d-flex w-100 align-items-center justify-content-between">
                Home
              </div>
            </Link>
          </li>

          <li>
            <Link id="navsidebarPersonalInfo" to="/personal-info" className="link">
              <div classNameName="d-flex w-100 align-items-center justify-content-between">
                Personal Information
                <FontAwesomeIcon
                  icon={faSquareCheck}
                  style={{ color: hasLocation && hasStream ? 'green' : '' }}
                />
              </div>
            </Link>
          </li>

          <li>
            <Link id="navsidebarExperience" to="/experience" className="link">
              <div classNameName="d-flex w-100 align-items-center justify-content-between">
                Experience
                <FontAwesomeIcon
                  icon={faSquareCheck}
                  style={{ color: hasExperiences ? 'green' : '' }}
                />
              </div>
          </Link>
          </li>

          <li>
            <Link id="navsidebarEducation" to="/education" className="link">
              <div classNameName="d-flex w-100 align-items-center justify-content-between">
                Education
                <FontAwesomeIcon
                  icon={faSquareCheck}
                  style={{ color: hasEducations ? 'green' : '' }}
                />
              </div>
            </Link>
          </li>

          <li>
            <Link id="navsidebarSkills" to="/skills" className="link">
              <div classNameName="d-flex w-100 align-items-center justify-content-between">
                Skills
                <FontAwesomeIcon
                  icon={faSquareCheck}
                  style={{ color: hasSkills && hasCertificates && hasLanguages && hasInterests ? 'green' : '' }}
                />
              </div>
          </Link>
          </li>

          <li>
            <Link id="navsidebarSummary" to="/summary" className="link">
              <div classNameName="d-flex w-100 align-items-center justify-content-between">
                Summary
                <FontAwesomeIcon
                  icon={faSquareCheck}
                  style={{
                    color:
                        hasLocation &&
                        hasStream &&
                        hasExperiences &&
                        hasEducations &&
                        hasSkills &&
                        hasCertificates &&
                        hasLanguages &&
                        hasInterests ? 'green' : ''
                  }}
                />
              </div>
            </Link>
          </li>
        </ul>
        <div className="dropdown">
          <a href="#" className="d-flex align-items-center text-white text-decoration-none dropdown-toggle" data-bs-toggle="dropdown" aria-expanded="false">
            <img src="https://github.com/mdo.png" alt="" width="32" height="32" className="rounded-circle me-2"/>
            <strong>mdo</strong>
          </a>
          <ul className="dropdown-menu dropdown-menu-dark text-small shadow">
            <li><a className="dropdown-item" href="#">New project...</a></li>
            <li><a className="dropdown-item" href="#">Settings</a></li>
            <li><a className="dropdown-item" href="#">Profile</a></li>
            <li><hr className="dropdown-divider"/></li>
            <li><a className="dropdown-item" href="#">Sign out</a></li>
          </ul>
        </div> */}

      <div className="d-flex flex-column">
        <div id="navsidebar-container">
          <Link id="navsidebarUserpage" to="/profile-page" className="d-flex align-items-center mb-3 mb-md-0 me-md-auto text-white text-decoration-none">
            {/* <svg className="bi pe-none me-2" width="40" height="32">
              <use xlinkHref="#bootstrap"></use>
            </svg> */}
            <span className="fs-3" style={{width: "100%", padding: "0 10px"}}>{props.username}</span>
          </Link>
          <hr style={{color: "gray", width: "80%", marginLeft: "auto", marginRight: "auto"}}/>

          {/* Elements to show in Sidebar vor CONSULTANTS */}
          { props.role === "consultant" &&
          <div>
            <Link id="navsidebarHomepage" to="/" className="link">
              <div className="d-flex w-100 align-items-center justify-content-between">
                Home
              </div>
            </Link>

            <Link id="navsidebarPersonalInfo" to="/personal-info" className="link">
              <div className="d-flex w-100 align-items-center justify-content-between">
                Personal Information
                <FontAwesomeIcon
                  icon={faSquareCheck}
                  style={{ color: hasLocation && hasStream ? 'green' : '' }}
                />
              </div>
            </Link>

            <Link id="navsidebarExperience" to="/experience" className="link">
              <div className="d-flex w-100 align-items-center justify-content-between">
                Experience
                <FontAwesomeIcon
                  icon={faSquareCheck}
                  style={{ color: hasExperiences ? 'green' : '' }}
                />
              </div>
            </Link>

            <Link id="navsidebarEducation" to="/education" className="link">
              <div className="d-flex w-100 align-items-center justify-content-between">
                Education
                <FontAwesomeIcon
                  icon={faSquareCheck}
                  style={{ color: hasEducations ? 'green' : '' }}
                />
              </div>
            </Link>

            <Link id="navsidebarSkills" to="/skills" className="link">
              <div className="d-flex w-100 align-items-center justify-content-between">
                Skills
                <FontAwesomeIcon
                  icon={faSquareCheck}
                  style={{ color: hasSkills && hasCertificates && hasLanguages && hasInterests ? 'green' : '' }}
                />
              </div>
            </Link>

            <Link id="navsidebarSummary" to="/summary" className="link">
              <div className="d-flex w-100 align-items-center justify-content-between">
                Summary
                <FontAwesomeIcon
                  icon={faSquareCheck}
                  style={{
                    color:
                        hasLocation &&
                        hasStream &&
                        hasExperiences &&
                        hasEducations &&
                        hasSkills &&
                        hasCertificates &&
                        hasLanguages &&
                        hasInterests ? 'green' : ''
                  }}
                />
              </div>
            </Link>
          </div>}

          {/* Elements to show in Sidebar vor ADMINS */}
          {props.role === "admin" &&
          <div>
            <Link id="navsidebarHomepage" to="/" className="link">
              <div classNameName="d-flex w-100 align-items-center justify-content-between">
                Home
              </div>
            </Link>
          </div>}

          {/* Logout button */}
          <div style={{position: "absolute", bottom: "0", width: "100%", marginBottom: "10px", textAlign: "center"}}>
            <hr style={{color: "gray", width: "80%", marginLeft: "auto", marginRight: "auto"}}/>
            <ButtonAtom
              look="btn btn-danger mt-auto"
              onClick={handleLogout}
              textOnButton="Logout"
            >
              {/* <div className="d-flex w-100 align-items-center justify-content-between">
                <span style={{ color: "black" }}>Logout</span>
              </div> */}
            </ButtonAtom>
          </div>


        </div>
      </div>
    </nav>
  )
}

export default NavSidebar;