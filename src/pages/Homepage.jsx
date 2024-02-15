import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import axios from "axios";

import "../styles/Webpage.css";
import CVCard from "../components/Cards/CVCard";
import ButtonAtom from "../components/Atoms/ButtonAtom";

import {
  setFirsName,
  setLastName,
  setLocation,
  setProfilePicture,
  setStream,
} from "../features/personalInfoSlice";
import { setExperience } from "../features/experienceSlice";
import { setEducation } from "../features/educationSlice";
import { setSkill } from "../features/skillSlice";
import { setCertificate } from "../features/certificateSlice";
import { setLanguage } from "../features/languageSlice";
import { setInterest } from "../features/interestSlice";
import { clearExperienceDraft } from "../features/experienceDraftSlice";
import { clearEducationDraft } from "../features/educationDraftSlice";
import { setStreamDependentSkills } from "../features/streamSkillSlice";
import { selectAuthToken } from "../features/authSlice";

/**
 * Homepage
 *
 * The Homepage serves as the entry point of the FDM CV Generator application.
 * It displays a welcome message, allows users to create a new CV, and lists existing CVs.
 * CVs are fetched from the server, and each CV is displayed using the CVCard component.
 *
 * @component
 * @returns {JSX.Element} - React element
 *
 * @remarks
 * The Homepage provides the following functionality:
 * - Displays a welcome message and a "Create new CV" button.
 * - Retrieves existing CVs from the server and displays them using the CVCard component.
 * - Clicking "Create new CV" clears the form and navigates to the personal information input page.
 *
 * @see {@link CVCard}
 * @see {@link ButtonAtom}
 */

const Homepage = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const apiPathGetCVs = "http://localhost:8088/api/v1/cv-template/your-cvs";

  const [yourCVs, setYourCVs] = useState([]);
  const accessTokenStore = useSelector(selectAuthToken);
  const [accessToken, setAccessToken] = useState(useSelector(selectAuthToken));

  useEffect(() => {
    setAccessToken(accessTokenStore);
  }, [accessToken, accessTokenStore]);


  useEffect(() => {
    axios.get("http://localhost:8088/api/v1/cv-template", {
      headers: {
        'Content-Type': 'application/json'
      },
    })
      .then((response) => setYourCVs(response.data))
      .catch((error) => console.error("CVs could not be retrieved.", error));
    /* if (accessToken === "" || accessToken === null) {
      navigate("/login");
      console.log("redirected to login page");
    } else {
      axios.get(apiPathGetCVs, {
        headers: {
          'Authorization': `Bearer ${accessToken}`,
          'Content-Type': 'application/json'
        },
      })
      .then((response) => setYourCVs(response.data))
      .catch((error) => console.error("CVs could not be retrieved.", error));
    }; */
      
  }, [accessToken, accessTokenStore, navigate]);

  const ClickNewCV = (event) => {
    event.preventDefault();

    // clear form
    dispatch(clearExperienceDraft());
    dispatch(clearEducationDraft());
    dispatch(setStreamDependentSkills([]));
    dispatch(setFirsName(""));
    dispatch(setLastName(""));
    dispatch(setLocation(""));
    dispatch(setStream(""));
    dispatch(setProfilePicture(null));
    dispatch(setExperience([]));
    dispatch(setEducation([]));
    dispatch(setSkill([]));
    dispatch(setCertificate([]));
    dispatch(setLanguage([]));
    dispatch(setInterest([]));

    navigate("/personal-info");
  };

  return (
    <div id="body">
      <div className="homepage-title">Welcome to the FDM CV Generator</div>

      <div className="col-auto start-btn">
        <ButtonAtom
          textOnButton="Create new CV"
          look="btn btn-primary btn-lg"
          onClick={ClickNewCV}
          id="newCVButton"
        />
      </div>

      <div className="all-cvs-container">
        {yourCVs.map((CV) => (
          <div className="single-cv-container" key={CV.id}>
            <CVCard
              data={CV}
            />
          </div>
        ))}
      </div>
    </div>
  );
};

export default Homepage;
